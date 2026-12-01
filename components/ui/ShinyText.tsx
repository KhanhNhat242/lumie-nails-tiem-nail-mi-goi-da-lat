'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * Chữ có dải sáng lướt qua — port TypeScript từ React Bits "ShinyText" (JS + CSS), rút gọn cho Lumie:
 * - Màu nhận cả `var(--token)` (R5: chỉ dùng token trong globals.css, không hex trong component).
 * - Bỏ `glow` (dùng blur — R14 cấm đốm blur trang trí).
 * - CSS `.shiny-text` nằm trong app/globals.css (R8).
 * - Tắt khi prefers-reduced-motion; tạm dừng khi ra khỏi màn hình (IntersectionObserver).
 * Ngoại lệ R14 (lặp vô hạn) — chỉ cho đoạn dẫn Hero, theo yêu cầu dev 01/12/2026.
 */

type Easing = 'smooth' | 'linear' | 'snappy'
type Trigger = 'loop' | 'hover' | 'view'
type Rgba = [number, number, number, number]

const EASINGS: Record<Easing, (t: number) => number> = {
  linear: (t) => t,
  smooth: (t) => 0.5 - Math.cos(Math.PI * t) / 2,
  snappy: (t) => (t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2),
}
const FALLOFF = [0, 0.2, 0.4, 0.6, 0.8, 1]

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

let paint: CanvasRenderingContext2D | null = null

/** `var(--x)` → giá trị token đọc từ :root; màu khác giữ nguyên */
const resolveVar = (value: string) => {
  const m = value.match(/^var\((--[\w-]+)\)$/)
  return m ? getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() : value
}

const parseColor = (value: string): Rgba | null => {
  if (typeof document === 'undefined') return null
  if (!paint) paint = document.createElement('canvas').getContext('2d')
  if (!paint) return null
  paint.fillStyle = '#000000'
  paint.fillStyle = resolveVar(value)
  const resolved = String(paint.fillStyle)
  if (resolved.startsWith('#')) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(resolved.slice(i, i + 2), 16))
    return [r, g, b, 1]
  }
  const parts = resolved.match(/[\d.]+/g)
  if (!parts || parts.length < 3) return null
  return [Number(parts[0]), Number(parts[1]), Number(parts[2]), parts.length > 3 ? Number(parts[3]) : 1]
}

const blend = (from: Rgba, to: Rgba, amount: number) => {
  const channel = (a: number, b: number) =>
    Math.round(Math.pow(Math.pow(a / 255, 2.2) * (1 - amount) + Math.pow(b / 255, 2.2) * amount, 1 / 2.2) * 255)
  const alpha = from[3] * (1 - amount) + to[3] * amount
  if (alpha <= 0) return 'rgba(0, 0, 0, 0)'
  const weigh = (a: number, b: number) => (a * from[3] * (1 - amount) + b * to[3] * amount) / alpha
  const same = from[3] === to[3]
  const r = same ? channel(from[0], to[0]) : Math.round(weigh(from[0], to[0]))
  const g = same ? channel(from[1], to[1]) : Math.round(weigh(from[1], to[1]))
  const b = same ? channel(from[2], to[2]) : Math.round(weigh(from[2], to[2]))
  return `rgba(${r}, ${g}, ${b}, ${Math.round(alpha * 1000) / 1000})`
}

type Props = {
  children: ReactNode
  /** Màu chữ gốc — token, vd. `var(--muted)` */
  color?: string
  /** Màu dải sáng — token, vd. `var(--ink)` */
  shineColor?: string
  /** Giây cho một lượt lướt */
  speed?: number
  /** Giây nghỉ giữa các lượt */
  delay?: number
  angle?: number
  /** Bề rộng dải sáng, % chiều rộng chữ */
  shineWidth?: number
  softness?: number
  bands?: number
  direction?: 'left' | 'right'
  easing?: Easing
  trigger?: Trigger
  yoyo?: boolean
  pauseOnHover?: boolean
  disabled?: boolean
  className?: string
  style?: CSSProperties
}

type Settings = {
  color: string
  shineColor: string
  speed: number
  delay: number
  angle: number
  shineWidth: number
  softness: number
  bands: number
  sign: 1 | -1
  ease: (t: number) => number
  trigger: Trigger
  yoyo: boolean
  pauseOnHover: boolean
  disabled: boolean
}

export default function ShinyText({
  children,
  color = 'var(--muted)',
  shineColor = 'var(--ink)',
  speed = 2,
  delay = 0,
  angle = 120,
  shineWidth = 40,
  softness = 0.8,
  bands = 1,
  direction = 'left',
  easing = 'smooth',
  trigger = 'loop',
  yoyo = false,
  pauseOnHover = false,
  disabled = false,
  className = '',
  style,
}: Props) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const settingsRef = useRef<Settings | null>(null)
  const syncRef = useRef<(() => void) | null>(null)

  // Cập nhật cấu hình sau mỗi lần render (không ghi ref trong lúc render — quy tắc React 19)
  useEffect(() => {
    settingsRef.current = {
      color,
      shineColor,
      speed: Math.max(0.1, speed),
      delay: Math.max(0, delay),
      angle,
      shineWidth: clamp(shineWidth, 2, 200),
      softness: clamp(softness, 0, 1),
      bands: clamp(Math.round(bands), 1, 3),
      sign: direction === 'right' ? 1 : -1,
      ease: EASINGS[easing] ?? EASINGS.smooth,
      trigger,
      yoyo,
      pauseOnHover,
      disabled,
    }
    syncRef.current?.()
  })

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const cfg = () => settingsRef.current as Settings

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = {
      pos: null as number | null,
      phase: 'idle' as 'idle' | 'sweep' | 'wait',
      from: 0,
      to: 0,
      start: 0,
      duration: 1,
      resume: 0,
      flip: false,
      inside: false,
      visible: true,
      seen: false,
      colors: '',
    }
    let base: Rgba | null = null
    let shine: Rgba | null = null
    let raf = 0
    let timer = 0
    let last = 0
    let alive = true

    const extent = () => {
      const s = cfg()
      return s.shineWidth / 2 + (s.bands - 1) * s.shineWidth * 1.3 + 2
    }
    const entry = () => (cfg().sign > 0 ? -extent() : 100 + extent())
    const exit = () => (cfg().sign > 0 ? 100 + extent() : -extent())

    const gradient = (pos: number, fill: Rgba, light: Rgba) => {
      const s = cfg()
      const half = s.shineWidth / 2
      const core = half * (1 - s.softness)
      const fade = half - core
      const stops: [number, number][] = []
      for (let band = 0; band < s.bands; band++) {
        const center = pos - s.sign * band * s.shineWidth * 1.3
        const strength = 1 - band * 0.28
        for (const side of [-1, 1]) {
          for (const f of FALLOFF) {
            stops.push([center + side * (core + fade * (1 - f)), f * f * (3 - 2 * f) * strength])
          }
        }
      }
      stops.sort((a, b) => a[0] - b[0])
      const list = stops.map(([at, amount]) => `${blend(fill, light, amount)} ${at.toFixed(2)}%`)
      return `linear-gradient(${s.angle}deg, ${blend(fill, light, 0)} 0%, ${list.join(', ')}, ${blend(fill, light, 0)} 100%)`
    }

    const flat = () => {
      const c = cfg().color
      root.style.backgroundImage = `linear-gradient(${c}, ${c})`
    }

    const draw = () => {
      const s = cfg()
      const key = `${s.color}|${s.shineColor}`
      if (key !== state.colors) {
        state.colors = key
        base = parseColor(s.color)
        shine = parseColor(s.shineColor)
      }
      if (!base || !shine || state.pos === null || s.disabled) return flat()
      root.style.backgroundImage = gradient(state.pos, base, shine)
    }

    const sweep = (from: number, to: number, now: number) => {
      const span = Math.abs(exit() - entry()) || 1
      state.phase = 'sweep'
      state.from = from
      state.to = to
      state.start = now
      state.duration = cfg().speed * 1000 * Math.max(0.15, Math.abs(to - from) / span)
    }

    const wake = () => {
      if (raf || !alive) return
      window.clearTimeout(timer)
      timer = 0
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }

    const tick = (now: number) => {
      raf = 0
      if (!alive) return
      const s = cfg()
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
      last = now
      if (s.disabled) {
        state.pos = null
        state.phase = 'idle'
        draw()
        return
      }
      if (state.phase === 'sweep') {
        if (s.pauseOnHover && state.inside) {
          state.start += dt * 1000
          raf = requestAnimationFrame(tick)
          return
        }
        const t = clamp((now - state.start) / state.duration, 0, 1)
        state.pos = state.from + (state.to - state.from) * s.ease(t)
        draw()
        if (t < 1) {
          raf = requestAnimationFrame(tick)
          return
        }
        if (s.trigger !== 'loop' || reduce) {
          state.phase = 'idle'
          state.pos = null
          draw()
          return
        }
        state.phase = 'wait'
        state.resume = now + s.delay * 1000
      }
      if (state.phase === 'wait') {
        if (!state.visible) return
        if (now < state.resume) {
          window.clearTimeout(timer)
          timer = window.setTimeout(wake, state.resume - now)
          return
        }
        if (s.yoyo) {
          state.flip = !state.flip
          sweep(state.flip ? exit() : entry(), state.flip ? entry() : exit(), now)
        } else {
          sweep(entry(), exit(), now)
        }
        raf = requestAnimationFrame(tick)
        return
      }
      if (state.phase === 'idle' && s.trigger === 'loop' && !reduce && state.visible) {
        state.flip = false
        sweep(entry(), exit(), now)
        raf = requestAnimationFrame(tick)
      }
    }

    const onEnter = () => {
      const s = cfg()
      state.inside = true
      if (s.disabled) return
      if (s.trigger === 'hover' && state.phase === 'idle' && !reduce) sweep(entry(), exit(), performance.now())
      wake()
    }
    const onLeave = () => {
      state.inside = false
      wake()
    }

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.some((item) => item.isIntersecting)
      state.visible = visible
      const s = cfg()
      if (!visible) return
      if (s.trigger === 'view' && !state.seen && !reduce && !s.disabled) {
        state.seen = true
        sweep(entry(), exit(), performance.now())
      }
      wake()
    })
    observer.observe(root)
    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointerleave', onLeave)

    syncRef.current = () => {
      const s = cfg()
      if (s.disabled) {
        state.pos = null
        state.phase = 'idle'
      } else if (s.trigger !== 'loop' && state.phase === 'wait') {
        state.phase = 'idle'
        state.pos = null
      }
      draw()
      wake()
    }
    draw()
    wake()

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      observer.disconnect()
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
      syncRef.current = null
    }
  }, [])

  return (
    <span
      ref={rootRef}
      className={`shiny-text${className ? ` ${className}` : ''}`}
      style={{ backgroundImage: `linear-gradient(${color}, ${color})`, ...style }}
    >
      {children}
    </span>
  )
}
