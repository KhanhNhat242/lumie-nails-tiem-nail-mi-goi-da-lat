'use client'

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * Thẻ "kim loại phản chiếu" bọc quanh ảnh — port TypeScript rút gọn từ React Bits "ReflectiveCard".
 *
 * Khác bản gốc (bản gốc là thẻ ID kim loại phản chiếu video/webcam):
 * - Nội dung (ảnh) nằm DƯỚI; shader kim loại vẽ thành lớp phủ `mix-blend-mode: screen` phía trên →
 *   nền tối của lớp phủ trong suốt, chỉ dải sáng / vệt loá theo con trỏ / viền vát hiện trên ảnh.
 * - Bỏ webcam, video, pass capture + blur, badge/tên/ID và @hugeicons (không cần).
 * - Màu/bóng theo token Lumie (R5); tắt nghiêng + intro khi prefers-reduced-motion; không có WebGL2 → chỉ ảnh.
 * Ngoại lệ R14 (nghiêng khi hover trên ảnh không bấm được) — chỉ ảnh minh hoạ Bảng giá, theo yêu cầu dev 01/12/2026.
 */

const VIEW_DISTANCE = 900
const OVERSCAN = 1.2
const INTRO_MS = 1400

const VERTEX = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`

/* Shader mặt kim loại của bản gốc (giữ nguyên thuật toán; không có ảnh môi trường → uCapture = 0) */
const PLATE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uEnv;
uniform vec2 uEnvSize;
uniform vec2 uSize;
uniform float uRadius;
uniform float uScale;
uniform mat3 uRotate;
uniform float uCapture;
uniform float uBlur;
uniform float uRough;
uniform float uMetal;
uniform vec3 uTint;
uniform float uGray;
uniform float uWarp;
uniform float uWarpScale;
uniform float uShine;
uniform float uBevel;
uniform float uGlare;
uniform vec2 uPointer;
uniform float uTheme;
uniform float uHaze;

const float VIEW = ${VIEW_DISTANCE.toFixed(1)};
const float OVERSCAN = ${OVERSCAN.toFixed(2)};
const float CONTENT = 46.0;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

vec3 gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = hash2(i);
  vec2 gb = hash2(i + vec2(1.0, 0.0));
  vec2 gc = hash2(i + vec2(0.0, 1.0));
  vec2 gd = hash2(i + vec2(1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  vec2 slope = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) + du * (u.yx * k + vec2(vb, vc) - va);
  return vec3(value, slope);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float erf(float x) {
  float x2 = x * x;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + 0.147 * x2) / (1.0 + 0.147 * x2)));
}

float band(float x, float halfWidth, float sigma) {
  float s = 1.4142136 * max(sigma, 0.0001);
  return 0.5 * (erf((x + halfWidth) / s) - erf((x - halfWidth) / s));
}

float strip(vec2 q, vec2 center, vec2 dir, float halfWidth, vec2 sigma) {
  vec2 normal = vec2(-dir.y, dir.x);
  return band(dot(q - center, normal), halfWidth, length(sigma * normal));
}

const vec2 SWEEP = vec2(0.5, 0.86);
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float softbox(vec2 q, vec2 sigma) {
  float key = strip(q, vec2(-0.1, -0.16), normalize(SWEEP), 0.022, sigma + 0.018);
  float top = band(q.y + 0.6, 0.12, sigma.y + 0.05);
  float side = band(q.x - 0.46, 0.05, sigma.x + 0.05);
  return key + top * 0.8 + side * 0.35;
}

float room(vec2 q, vec2 sigma) {
  float fall = smoothstep(-0.55, 0.5, q.y);
  float flag = strip(q, vec2(0.24, -0.02), normalize(SWEEP), 0.09, sigma + 0.08);
  return mix(0.85, 0.12, fall) * (1.0 - 0.6 * flag);
}

vec4 sampleEnv(vec2 uv) {
  return texture(uEnv, uv);
}

vec3 toLinear(vec3 c) {
  return pow(max(c, 0.0), vec3(2.2));
}

void main() {
  vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uSize;
  vec2 halfSize = uSize * 0.5;
  float r = min(uRadius, min(halfSize.x, halfSize.y));
  vec2 corner = abs(p) - halfSize + r;
  vec2 side = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  float d;
  vec2 outward;
  if (corner.x > 0.0 && corner.y > 0.0) {
    d = length(corner) - r;
    outward = normalize(corner) * side;
  } else if (corner.x > corner.y) {
    d = corner.x - r;
    outward = vec2(side.x, 0.0);
  } else {
    d = corner.y - r;
    outward = vec2(0.0, side.y);
  }
  float coverage = clamp(0.5 - d * uScale, 0.0, 1.0);

  float chamferWidth = min(uBevel, max(r, 1.0));
  float chamfer = chamferWidth > 0.01 ? 1.0 - smoothstep(0.0, chamferWidth, -d) : 0.0;
  vec2 slope = outward * chamfer;

  vec2 wp = p / (220.0 * uWarpScale);
  vec3 w1 = gradientNoise(wp);
  vec3 w2 = gradientNoise(wp * 2.07 + 13.7);
  vec2 ripple = (w1.yz + w2.yz * 0.5) * uWarp;
  slope += ripple * 0.008;

  float grain = valueNoise(vec2(p.x * 0.008, p.y * 0.55)) * 0.45 + valueNoise(vec2(p.x * 0.019 + 3.7, p.y * 0.23)) * 0.35 + valueNoise(vec2(p.x * 0.004 + 9.2, p.y * 0.09)) * 0.2;
  float brush = uRough * uRough;
  slope.y += (grain - 0.5) * brush * 0.004;

  vec3 normal = uRotate * normalize(vec3(slope, 1.0));
  vec3 position = uRotate * vec3(p, 0.0);
  vec3 view = normalize(position - vec3(0.0, 0.0, VIEW));
  vec3 bounce = reflect(view, normal);
  vec2 q = bounce.xy / max(bounce.z, 0.2);

  vec2 footprint = fwidth(q);
  vec2 sigma = sqrt(vec2(uBlur / VIEW) * vec2(uBlur / VIEW) + footprint * footprint * 0.5);
  sigma += vec2(0.004, 0.05) * uRough;

  vec2 shift = clamp((q - p / VIEW) * CONTENT + ripple * 10.0, -uSize, uSize);
  vec2 cp = (p + shift) / (uSize * OVERSCAN);
  vec4 reflected = uCapture > 0.0 ? sampleEnv(vec2(0.5 + cp.x, 0.5 - cp.y)) : vec4(0.0, 0.0, 0.0, 1.0);
  vec3 captured = toLinear(reflected.rgb) * (0.5 / max(pow(reflected.a, 2.2), 0.02));
  captured = mix(vec3(dot(captured, LUMA)), captured, 1.0 - uGray);
  captured = pow(max(captured * 1.2, 0.0), vec3(mix(2.0, 1.5, uTheme)));

  vec3 scene = mix(vec3(room(q, sigma)), captured, uCapture * (1.0 - chamfer) * mix(1.0, 0.6, uTheme));
  scene *= 1.0 + (grain - 0.5) * brush * 0.3;

  vec2 toPointer = (uPointer - p) / (120.0 + uBlur * 4.0);
  vec2 spread = toPointer * vec2(1.0, 1.0 / (1.0 + 2.5 * uRough));
  float reach = dot(spread, spread);
  float glint = max(1.0 + 3.0 * dot(slope, toPointer), 0.0);
  float glare = (exp(-reach * 1.6) + exp(-reach * 0.35) * 0.15) * glint * uGlare * (1.0 + 0.8 * (grain - 0.5) * brush);
  float highlight = (softbox(q, sigma) * uShine + glare) * mix(0.4, 1.0, uMetal);

  // Lumie: lớp phủ chỉ giữ phần bắt sáng — nền tối = 0 và tắt ánh phản chiếu căn phòng (uHaze = 0) để ảnh không bị mờ sương
  vec3 dark = uTint * (scene * 0.05 * uMetal * uHaze + highlight * 0.36);
  vec3 light = uTint * (vec3(0.83, 0.83, 0.85) * (1.0 - 0.45 * uMetal * (1.0 - clamp(scene, 0.0, 1.0))) + highlight * 0.35);
  vec3 color = mix(dark, light, uTheme);
  color = min(color, 0.7) + 0.3 * (1.0 - exp(-max(color - 0.7, 0.0) / 0.3));
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  color = clamp(color, 0.0, 1.0);
  fragColor = vec4(color * coverage, coverage);
}`

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

type Uniforms = Record<string, WebGLUniformLocation | null>

type PlateSettings = {
  radius: number
  blurStrength: number
  roughness: number
  metalness: number
  tint: [number, number, number]
  warp: number
  warpScale: number
  shine: number
  bevel: number
}

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

const link = (gl: WebGL2RenderingContext, fragmentSource: string) => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
  const program = vertex && fragment ? gl.createProgram() : null
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex)
    if (fragment) gl.deleteShader(fragment)
    return null
  }
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.bindAttribLocation(program, 0, 'aPosition')
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  const uniforms: Uniforms = {}
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number
  for (let index = 0; index < count; index++) {
    const info = gl.getActiveUniform(program, index)
    if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name)
  }
  return { program, uniforms }
}

/** Chỉ còn pass vẽ mặt kim loại (bản gốc có thêm capture + blur cho video/webcam) */
const createRenderer = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'default',
  })
  if (!gl) return null
  const plate = link(gl, PLATE)
  if (!plate) return null

  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.disable(gl.BLEND)
  gl.disable(gl.DEPTH_TEST)

  // Texture môi trường 1×1 (không dùng tới vì uCapture = 0, nhưng sampler cần có texture hợp lệ)
  const env = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, env)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]))

  const rotation = new Float32Array(9)

  const render = (o: {
    width: number
    height: number
    rotateX: number
    rotateY: number
    glare: number
    pointerX: number
    pointerY: number
    s: PlateSettings
  }) => {
    const cx = Math.cos(o.rotateX)
    const sx = Math.sin(o.rotateX)
    const cy = Math.cos(o.rotateY)
    const sy = Math.sin(o.rotateY)
    rotation.set([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy])

    const u = plate.uniforms
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(plate.program)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, env)
    gl.uniform1i(u.uEnv, 0)
    gl.uniform2f(u.uEnvSize, 1, 1)
    gl.uniform2f(u.uSize, o.width, o.height)
    gl.uniform1f(u.uRadius, o.s.radius)
    gl.uniform1f(u.uScale, canvas.width / Math.max(1, o.width))
    gl.uniformMatrix3fv(u.uRotate, false, rotation)
    gl.uniform1f(u.uCapture, 0)
    gl.uniform1f(u.uBlur, o.s.blurStrength)
    gl.uniform1f(u.uRough, o.s.roughness)
    gl.uniform1f(u.uMetal, o.s.metalness)
    gl.uniform3fv(u.uTint, o.s.tint)
    gl.uniform1f(u.uGray, 1)
    gl.uniform1f(u.uWarp, o.s.warp)
    gl.uniform1f(u.uWarpScale, o.s.warpScale)
    gl.uniform1f(u.uShine, o.s.shine)
    gl.uniform1f(u.uBevel, o.s.bevel)
    gl.uniform1f(u.uGlare, o.glare)
    gl.uniform2f(u.uPointer, o.pointerX, o.pointerY)
    gl.uniform1f(u.uTheme, 0)
    gl.uniform1f(u.uHaze, 0)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const dispose = () => {
    if (gl.isContextLost()) return
    gl.deleteTexture(env)
    gl.deleteBuffer(buffer)
    gl.deleteVertexArray(vao)
    gl.deleteProgram(plate.program)
  }

  return { render, dispose }
}

type Props = {
  children: ReactNode
  /** Bo góc (px) — khớp rounded-2xl = 16 */
  radius?: number
  /** Độ sáng dải sáng lướt khi nghiêng */
  shine?: number
  /** Độ mạnh vệt loá theo con trỏ, 0–1 */
  glare?: number
  /** Độ rộng viền vát bắt sáng (px) */
  bevel?: number
  roughness?: number
  warp?: number
  /** Góc nghiêng lớn nhất (độ) */
  tiltStrength?: number
  /** Hiện dần + dải sáng lướt qua một lần khi xuất hiện */
  intro?: boolean
  className?: string
  style?: CSSProperties
}

export default function ReflectiveCard({
  children,
  radius = 16,
  shine = 1,
  glare = 0.6,
  bevel = 3,
  roughness = 0.3,
  warp = 0.6,
  tiltStrength = 10,
  intro = true,
  className = '',
  style,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const settingsRef = useRef<PlateSettings & { tiltStrength: number; intro: boolean }>({
    radius,
    blurStrength: 6,
    roughness,
    metalness: 1,
    tint: [1, 1, 1],
    warp,
    warpScale: 1,
    shine,
    bevel,
    tiltStrength,
    intro,
  })

  // Cập nhật cấu hình sau render (không ghi ref trong lúc render — quy tắc React 19)
  useEffect(() => {
    settingsRef.current = {
      ...settingsRef.current,
      radius: Math.max(0, radius),
      roughness: clamp(roughness, 0, 1),
      warp: clamp(warp, 0, 2),
      shine: clamp(shine, 0, 3),
      bevel: clamp(bevel, 0, 16),
      tiltStrength: clamp(tiltStrength, 0, 30),
      intro,
    }
  })

  // Trạng thái đầu của intro (trước khi vẽ) để không chớp
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !intro) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.style.setProperty('--rc-presence', '0')
    root.style.setProperty('--rc-lift', '14px')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const body = bodyRef.current
    const canvas = canvasRef.current
    if (!root || !body || !canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = createRenderer(canvas)
    const x = { p: 0, v: 0, target: 0 }
    const y = { p: 0, v: 0, target: 0 }
    const light = { p: 0, target: 0 }
    const pointer = { x: 0, y: 0 }
    const size = { width: body.offsetWidth, height: body.offsetHeight, scale: 1 }
    let presence = 1
    let presenceStart = 0
    let slowUntil = 0
    let touchId: number | null = null
    let raf = 0
    let last = 0
    let visible = true
    let resizePending = false

    const write = () => {
      const s = settingsRef.current
      const angle = reduced ? 0 : s.tiltStrength
      root.style.setProperty('--rc-rotate-x', `${(y.p * angle).toFixed(3)}deg`)
      root.style.setProperty('--rc-rotate-y', `${(-x.p * angle).toFixed(3)}deg`)
      const eased = 1 - Math.pow(1 - presence, 3)
      root.style.setProperty('--rc-presence', eased.toFixed(4))
      root.style.setProperty('--rc-lift', `${((1 - eased) * 14).toFixed(2)}px`)
    }

    const applyResize = () => {
      size.width = body.offsetWidth
      size.height = body.offsetHeight
      size.scale = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(size.width * size.scale))
      const h = Math.max(1, Math.round(size.height * size.scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }

    const frame = (now: number) => {
      raf = 0
      if (resizePending) {
        resizePending = false
        applyResize()
      }
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      const slow = now < slowUntil
      const stiffness = slow ? 24 : 120
      const damping = slow ? 9 : 16
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)))
      const h = dt / steps
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h
          axis.p += axis.v * h
        }
      }
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau))
      if (presence < 1) presence = clamp((now - presenceStart) / 650, 0, 1)

      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002 ||
        presence < 1
      if (!moving) {
        x.p = x.target
        y.p = y.target
        x.v = 0
        y.v = 0
        light.p = light.target
      }
      write()

      if (renderer) {
        const s = settingsRef.current
        const angle = (reduced ? 0 : s.tiltStrength) * (Math.PI / 180)
        renderer.render({
          width: size.width,
          height: size.height,
          rotateX: y.p * angle,
          rotateY: -x.p * angle,
          glare: glare * light.p,
          pointerX: pointer.x,
          pointerY: pointer.y,
          s,
        })
      }

      if (moving && visible) raf = requestAnimationFrame(frame)
    }

    const wake = () => {
      if (raf || !visible) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1)
      y.target = clamp(ny, -1, 1)
      light.target = on ? 1 : 0
      slowUntil = 0
      wake()
    }

    const aimAt = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
      pointer.x = nx * size.width * 0.5
      pointer.y = ny * size.height * 0.5
      aim(nx, ny)
    }
    const release = () => aim(0, 0, false)

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') aimAt(e)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || e.pointerId === touchId) aimAt(e)
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') release()
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      touchId = e.pointerId
      aimAt(e)
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== touchId) return
      touchId = null
      release()
    }

    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointerdown', onDown)
    root.addEventListener('pointerup', onUp)
    root.addEventListener('pointercancel', onUp)

    const resizeObserver = new ResizeObserver(() => {
      resizePending = true
      wake()
    })
    resizeObserver.observe(body)
    resizePending = true

    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting)
      wake()
    })
    intersection.observe(root)

    if (settingsRef.current.intro && !reduced) {
      x.p = 0.62
      y.p = -0.55
      light.p = 1
      pointer.x = 0.62 * size.width * 0.5
      pointer.y = -0.55 * size.height * 0.5
      presence = 0
      presenceStart = performance.now()
      slowUntil = performance.now() + INTRO_MS
    }
    write()
    wake()

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersection.disconnect()
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointercancel', onUp)
      renderer?.dispose()
    }
  }, [glare])

  return (
    <div
      ref={rootRef}
      className={`relative h-full w-full touch-pan-y [perspective:900px] ${className}`}
      style={style}
    >
      <div
        ref={bodyRef}
        className="relative isolate h-full w-full overflow-hidden bg-paper shadow-soft-lg will-change-transform"
        style={{
          borderRadius: radius,
          transform:
            'translate3d(0, var(--rc-lift, 0px), 0) rotateX(var(--rc-rotate-x, 0deg)) rotateY(var(--rc-rotate-y, 0deg))',
          opacity: 'var(--rc-presence, 1)',
        }}
      >
        {children}
        {/* Lớp kim loại: chỉ phần sáng hiện lên ảnh (screen) */}
        <canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 block h-full w-full mix-blend-screen"
        />
        {/* Viền mảnh bắt sáng */}
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-paper/20 ring-inset" />
      </div>
    </div>
  )
}
