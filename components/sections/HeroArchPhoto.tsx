'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef } from 'react'

/** Độ phóng sẵn để mép ảnh không lộ khi dịch, và biên độ dịch tối đa (% kích thước ảnh) */
const SCALE = 1.08
const SHIFT = 3

/**
 * Ảnh bên trong khung vòm Hero: trôi nhẹ theo con trỏ khi chuột nằm trong section Hero.
 * Chỉ ảnh di chuyển — khung (thẻ cha có overflow-hidden + bo vòm) đứng yên.
 * Tắt trên màn cảm ứng và khi prefers-reduced-motion (R5).
 */
export default function HeroArchPhoto({ src, alt }: { src: StaticImageData; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = ref.current
    const section = layer?.closest('section')
    if (!layer || !section) return
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reduced) return

    let frame = 0
    const move = (x: number, y: number) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        layer.style.transform = `translate3d(${x * SHIFT}%, ${y * SHIFT}%, 0) scale(${SCALE})`
      })
    }
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect()
      // -1 … 1 tính từ tâm Hero; ảnh dịch ngược hướng con trỏ → cảm giác chiều sâu
      const x = ((e.clientX - r.left) / r.width) * 2 - 1
      const y = ((e.clientY - r.top) / r.height) * 2 - 1
      move(-x, -y)
    }
    const onLeave = () => move(0, 0)

    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerleave', onLeave)
    return () => {
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{ transform: `scale(${SCALE})` }}
      className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload
        placeholder="blur"
        sizes="(min-width: 1024px) 30vw, 50vw"
        className="object-cover object-[50%_35%]"
      />
    </div>
  )
}
