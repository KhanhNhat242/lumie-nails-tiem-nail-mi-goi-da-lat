'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { services } from '@/data/services'
import { galleryImage } from '@/data/gallery'
import { nw } from '@/lib/typography'
import PrefillButton from '@/components/ui/PrefillButton'
import { ArrowRightIcon } from '@/components/ui/Icons'
import { LashIllustration, WashIllustration } from '@/components/ui/Deco'

const N = services.length
/** Góc giữa 2 mục liền nhau trên quỹ đạo (radian) */
const STEP = 0.5
/** Quãng cuộn cho mỗi mục, tính theo chiều cao màn hình */
const SCROLL_PER_ITEM_SVH = 60

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/**
 * Carousel "circular split roll" cho 5 nhóm dịch vụ (chỉ desktop > 1025px, không reduced motion —
 * ẩn/hiện bằng CSS ở Services.tsx). Khung được ghim bằng `position: sticky`; khi cuộn,
 * tên nhóm (trái) và thẻ dịch vụ (phải) xoay theo hai quỹ đạo tròn đối xứng.
 * Mục ở vị trí focus to nhất, rõ nhất, nằm trên cùng; mục xa nhỏ và mờ dần.
 * JS thuần (không GSAP — CLAUDE.md R5): transform gán trực tiếp trong requestAnimationFrame.
 */
export default function ServicesRoll() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const titleRefs = useRef<(HTMLLIElement | null)[]>([])
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const wrap = wrapRef.current
    const stage = stageRef.current
    if (!wrap || !stage) return

    let frame = 0
    let last = -1

    const update = () => {
      frame = 0
      // Đang ẩn (màn nhỏ / reduced motion) → không tính
      if (wrap.offsetParent === null) return

      const total = wrap.offsetHeight - window.innerHeight
      const progress = clamp(-wrap.getBoundingClientRect().top / total, 0, 1)
      const p = progress * (N - 1)
      const h = stage.clientHeight
      const rTitle = h * 0.6
      const rCard = h * 0.72

      for (let i = 0; i < N; i++) {
        const d = i - p
        const a = d * STEP
        const k = Math.min(Math.abs(d), 3)
        const z = String(100 - Math.round(k * 10))

        const title = titleRefs.current[i]
        if (title) {
          // Tâm quỹ đạo nằm ngoài mép trái → tên xa tâm lùi sang trái
          const x = rTitle * (Math.cos(a) - 1)
          const y = rTitle * Math.sin(a)
          title.style.transform = `translate3d(${x}px, calc(${y}px - 50%), 0) scale(${Math.max(0.5, 1 - 0.45 * k)})`
          title.style.opacity = String(Math.max(0, 1 - 0.55 * k))
          title.style.zIndex = z
        }

        const card = cardRefs.current[i]
        if (card) {
          // Quỹ đạo đối xứng: tâm nằm ngoài mép phải → thẻ xa tâm lùi sang phải
          const x = rCard * (1 - Math.cos(a))
          const y = rCard * Math.sin(a)
          card.style.transform = `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0) scale(${Math.max(0.6, 1 - 0.25 * k)})`
          card.style.opacity = String(Math.max(0, 1 - 0.45 * k))
          card.style.zIndex = z
        }
      }

      const idx = Math.round(p)
      if (idx !== last) {
        last = idx
        setActive(idx)
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  /** Bấm tên nhóm → cuộn tới đúng vị trí của mục đó */
  const goTo = (i: number) => {
    const wrap = wrapRef.current
    if (!wrap) return
    const total = wrap.offsetHeight - window.innerHeight
    const top = wrap.getBoundingClientRect().top + window.scrollY + (total * i) / (N - 1)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div
      ref={wrapRef}
      style={{ height: `calc(100svh + ${(N - 1) * SCROLL_PER_ITEM_SVH}svh)` }}
      className="relative"
    >
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <div className="container-lumie grid h-full grid-cols-12 gap-10 pt-20 pb-6">
          {/* ---------- Trái: tên nhóm trên quỹ đạo ---------- */}
          <div className="relative col-span-5">
            <ol aria-label="Các nhóm dịch vụ" className="absolute inset-0">
              {services.map((s, i) => (
                <li
                  key={s.id}
                  ref={(el) => {
                    titleRefs.current[i] = el
                  }}
                  className="absolute top-1/2 left-[12%] origin-left will-change-transform"
                >
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={active === i ? 'true' : undefined}
                    className={`rounded-xl py-1 text-left font-serif text-[3.25rem] leading-[1.1] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 active:scale-[0.98] xl:text-[3.75rem] ${
                      active === i ? 'text-ink' : 'text-ink/60 hover:text-ink'
                    }`}
                  >
                    {s.name.replace(/ /g, ' ')}
                  </button>
                </li>
              ))}
            </ol>

            <p aria-live="polite" className="sr-only">
              {`Đang xem: ${services[active].name}`}
            </p>
          </div>

          {/* ---------- Phải: thẻ dịch vụ trên quỹ đạo ---------- */}
          <div className="relative col-span-7">
            {services.map((s, i) => {
              const image = s.imageId ? galleryImage(s.imageId) : null
              const isActive = active === i
              return (
                <article
                  key={s.id}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  inert={!isActive}
                  aria-hidden={!isActive}
                  className="absolute top-1/2 left-1/2 flex h-[min(36rem,calc(100svh-8rem))] w-[min(27rem,100%)] flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-soft-lg will-change-transform"
                >
                  <div className="relative min-h-0 flex-1 overflow-hidden bg-cream">
                    {image ? (
                      <Image
                        src={image.image}
                        alt={`${s.name} – mẫu ${image.title.toLowerCase()}`}
                        fill
                        placeholder="blur"
                        sizes="27rem"
                        className="object-cover"
                      />
                    ) : (
                      // TODO: ảnh thật từ khách — minh hoạ nét vẽ tạm cho Mi / Gội
                      <div className="absolute inset-0 grid place-items-center">
                        {s.id === 'mi' ? (
                          <LashIllustration className="h-[70%] max-w-[58%] text-ink" />
                        ) : (
                          <WashIllustration className="h-[70%] max-w-[58%] text-ink" />
                        )}
                      </div>
                    )}
                  </div>

                  <div className="shrink-0 p-6">
                    <h3 className="font-serif text-[1.6rem] leading-tight text-ink">{s.name}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{nw(s.description)}</p>
                    <ul className="mt-3.5 flex flex-wrap gap-1.5">
                      {s.techniques.map((t) => (
                        <li key={t} className="rounded-full border border-line bg-cream px-2.5 py-1 text-xs text-ink/85">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <PrefillButton
                      services={[s.id]}
                      ariaLabel={`Chọn dịch vụ ${s.name} và đặt lịch`}
                      className="mt-3 inline-flex h-11 items-center gap-2 rounded-full text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-rose hover:underline active:scale-[0.98]"
                    >
                      Chọn dịch vụ
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper">
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </span>
                    </PrefillButton>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
