'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import banner from '@/public/images/hero-banner.jpg'

/** Góc nghiêng gốc của "mặt bàn" ảnh — nhẹ hơn bản tham khảo để vẫn nhìn rõ mẫu nail */
const BASE_X = 34
const BASE_Z = -12

/**
 * "Mặt bàn" ảnh banner nghiêng 3D, có parallax theo chuột (chỉ desktop có chuột,
 * tắt khi prefers-reduced-motion). Hiện ra bằng hệ data-reveal sẵn có ở thẻ cha.
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const layersRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reduced) return

    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // -1 … 1 tính từ tâm màn hình
        const x = (window.innerWidth / 2 - e.clientX) / (window.innerWidth / 2)
        const y = (window.innerHeight / 2 - e.clientY) / (window.innerHeight / 2)
        canvas.style.transform = `rotateX(${BASE_X + y * 5}deg) rotateZ(${BASE_Z + x * 4}deg)`
        layersRef.current.forEach((layer, i) => {
          if (!layer) return
          const depth = (i + 1) * 0.9
          const shift = (i + 1) * 0.35
          layer.style.transform = `translateZ(${depth}rem) translate(${x * shift}rem, ${y * shift}rem)`
        })
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="flex h-full w-full items-center justify-center [perspective:110rem]">
      <div
        ref={canvasRef}
        style={{ transform: `rotateX(${BASE_X}deg) rotateZ(${BASE_Z}deg)` }}
        className="relative aspect-[5/2] w-full [transform-style:preserve-3d] transition-transform duration-300 ease-out"
      >
        {/* Đường đồng mức (vòng tròn mảnh) — nét đen rất nhạt, nằm dưới ảnh */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-[45%] [background-image:repeating-radial-gradient(circle_at_50%_50%,transparent_0,transparent_2.4rem,color-mix(in_oklab,var(--color-ink)_9%,transparent)_2.45rem,transparent_2.55rem)] [transform:translateZ(-1rem)]"
        />

        {/* Lớp 1: ảnh banner */}
        <div
          ref={(el) => {
            layersRef.current[0] = el
          }}
          className="absolute inset-0 overflow-hidden rounded-2xl bg-ink shadow-soft-lg transition-transform duration-300 ease-out"
        >
          <Image
            src={banner}
            alt="Bộ móng tay đính nơ bạc và cherry đỏ đặt trên khay gương hình trái tim, xung quanh là ruy băng hồng, ngọc trai và đá đính"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 62vw, 92vw"
            className="object-cover"
          />
        </div>

        {/* Lớp 2: khung viền mảnh nổi phía trên ảnh — tạo chiều sâu khi parallax */}
        <div
          aria-hidden
          ref={(el) => {
            layersRef.current[1] = el
          }}
          className="pointer-events-none absolute inset-[4%] rounded-xl border border-paper/35 transition-transform duration-300 ease-out"
        />
      </div>
    </div>
  )
}
