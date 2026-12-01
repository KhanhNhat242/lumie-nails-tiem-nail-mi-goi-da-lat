'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { GALLERY_TAGS, gallery, type GalleryItem, type GalleryTag } from '@/data/gallery'
import { requestBooking } from '@/lib/booking'
import { nw } from '@/lib/typography'
import { buttonClass } from '@/components/ui/Button'
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExpandIcon } from '@/components/ui/Icons'

type Filter = 'all' | GalleryTag

/** "Tất cả": mỗi lần hiện 1 cụm ghép ảnh (= COLLAGE_SIZE ảnh) */
const PAGE = 7

/** Độ trễ tối đa khi xoè ảnh — kiểu nhiều ảnh (Vẽ/Nặn ~16) không phải chờ quá lâu */
const FAN_MAX_DELAY_STEPS = 10

const tagLabel = (id: GalleryTag) => GALLERY_TAGS.find((t) => t.id === id)?.label ?? id

export default function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>('all')
  const [visible, setVisible] = useState(PAGE)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = useMemo(
    () => (filter === 'all' ? gallery : gallery.filter((g) => g.tags.includes(filter))),
    [filter],
  )
  const shown = items.slice(0, visible)
  // Mọi kiểu nail hiển thị dạng "xoè quạt"; chỉ "Tất cả" dùng lưới có phân trang
  const isFan = filter !== 'all'
  const current = openIndex !== null ? items[openIndex] : null

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: gallery.length }
    GALLERY_TAGS.forEach((t) => (c[t.id] = gallery.filter((g) => g.tags.includes(t.id)).length))
    return c
  }, [])

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  )

  // Bàn phím + khoá cuộn nền khi mở lightbox
  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [openIndex, close, step])

  const chooseFilter = (f: Filter) => {
    setFilter(f)
    setVisible(PAGE)
  }

  const bookThis = () => {
    if (!current) return
    close()
    // Chờ đóng lightbox (mở khoá cuộn) rồi mới cuộn tới form
    window.setTimeout(() => requestBooking({ services: ['trang-tri'], design: current.title }), 60)
  }

  return (
    <>
      {/* Dải chip lọc — cuộn ngang trên mobile, căn giữa trên desktop */}
      <div className="-mx-4 mb-7 sm:-mx-6 lg:mx-0 lg:mb-10" data-reveal="up">
        <div
          role="toolbar"
          aria-label="Lọc mẫu nail theo kiểu"
          className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-4 py-1.5 [justify-content:safe_center] sm:px-6 lg:flex-wrap lg:overflow-visible lg:px-0"
        >
          {([{ id: 'all', label: 'Tất cả' }, ...GALLERY_TAGS] as { id: Filter; label: string }[]).map((t) => {
            const active = filter === t.id
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => chooseFilter(t.id)}
                className={`inline-flex h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-sm whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 active:scale-95 ${
                  active
                    ? 'border-blush bg-blush font-medium text-ink'
                    : 'border-line-strong/60 bg-paper text-ink/75 hover:border-ink hover:text-ink'
                }`}
              >
                {t.label}
                <span className={`text-xs tabular-nums ${active ? 'text-ink/75' : 'text-muted'}`}>
                  {counts[t.id]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {!isFan ? (
        // "Tất cả": các cụm ghép ảnh so le, có phân trang
        <div className="flex flex-col gap-8 lg:gap-12">
          {Array.from({ length: Math.ceil(shown.length / COLLAGE_SIZE) }, (_, c) => (
            <Collage
              key={c}
              items={shown.slice(c * COLLAGE_SIZE, (c + 1) * COLLAGE_SIZE)}
              offset={c * COLLAGE_SIZE}
              onOpen={setOpenIndex}
            />
          ))}
        </div>
      ) : (
        // Từng kiểu nail: ảnh xoè ra từ một chồng, hiện tất cả ảnh của kiểu đó
        <PhotoFan key={filter} items={items} onOpen={setOpenIndex} />
      )}

      {!isFan && visible < items.length ? (
        <div className="mt-8 flex justify-center lg:mt-12">
          <button type="button" onClick={() => setVisible((v) => v + PAGE)} className={buttonClass('outline', 'lg')}>
            Xem thêm mẫu
            <span className="text-xs text-current/60">({items.length - visible})</span>
          </button>
        </div>
      ) : null}

      {/* ---------- Lightbox ---------- */}
      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Mẫu ${current.title}`}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/92 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 py-3 text-paper sm:px-6">
            <span className="text-xs text-paper/60 tabular-nums">
              {(openIndex ?? 0) + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={close}
              className="grid h-11 w-11 place-items-center rounded-full bg-paper/10 transition-colors hover:bg-paper/20"
              aria-label="Đóng"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <div
              key={current.id}
              className="lightbox-fade relative h-full max-h-[78svh] w-full max-w-[56rem]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.image}
                alt={`Mẫu nail ${current.title.toLowerCase()}`}
                fill
                placeholder="blur"
                sizes="90vw"
                className="object-contain"
              />
            </div>
            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  className="absolute top-1/2 left-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/25 sm:left-6"
                  aria-label="Mẫu trước"
                >
                  <ChevronLeftIcon />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  className="absolute top-1/2 right-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/25 sm:right-6"
                  aria-label="Mẫu tiếp theo"
                >
                  <ChevronRightIcon />
                </button>
              </>
            ) : null}
          </div>

          <div
            className="flex flex-col items-center gap-3 px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center sm:flex-row sm:justify-center sm:gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-serif text-lg text-paper sm:text-xl">{current.title}</p>
              <p className="mt-1 flex flex-wrap justify-center gap-1.5">
                {current.tags.map((t) => (
                  <span key={t} className="rounded-full border border-paper/25 px-2.5 py-0.5 text-xs text-paper/80">
                    {tagLabel(t)}
                  </span>
                ))}
              </p>
            </div>
            <button type="button" onClick={bookThis} className={buttonClass('blush', 'lg')}>
              <CalendarIcon className="h-4 w-4" />
              Đặt mẫu này
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

/** Nội dung thẻ ảnh dùng chung cho lưới "Tất cả" và kiểu xoè */
function CardContent({
  item,
  sizes,
  zoom = false,
  caption = 'always',
}: {
  item: GalleryItem
  sizes: string
  zoom?: boolean
  /** 'hover': tên mẫu + lớp tối chỉ hiện khi hover/focus (ô nhỏ trong cụm ghép không đủ chỗ cho chữ) */
  caption?: 'always' | 'hover'
}) {
  const reveal = caption === 'hover' ? 'opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100' : ''
  return (
    <>
      <Image
        src={item.image}
        alt={`Mẫu nail ${item.title.toLowerCase()}`}
        fill
        placeholder="blur"
        sizes={sizes}
        className={`object-cover ${zoom ? 'transition-transform duration-500 ease-out group-hover:scale-[1.05]' : ''}`}
      />
      <span className={`absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/0 via-45% to-transparent ${reveal}`} />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 lg:p-4">
        <span className={`min-w-0 text-[0.78rem] leading-snug font-medium text-paper lg:text-sm ${reveal}`}>{nw(item.title)}</span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper/90 text-ink transition-transform duration-300 group-hover:scale-110 group-hover:bg-blush">
          <ExpandIcon className="h-3.5 w-3.5" />
        </span>
      </span>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* "Tất cả": cụm ghép ảnh so le                                          */
/* ------------------------------------------------------------------ */

type Box = { x: number; y: number; w: number; h: number }
type Accent = Box & { slot: number; tone: 'ink' | 'blush' | 'stone' }
type Template = { slots: Box[]; accents: Accent[]; /** thứ tự ưu tiên khi cụm thiếu ảnh */ priority: number[] }

const COLLAGE_SIZE = 7

/**
 * Desktop (≥ lg): cột lệch cao thấp, ảnh lớn ở giữa, ô vuông màu đặc điểm xuyết.
 * Toạ độ theo đơn vị tự do — được quy về % của khung bao khi vẽ.
 */
const DESKTOP: Template = {
  slots: [
    { x: 21, y: 106, w: 80, h: 80 },
    { x: 108, y: 46, w: 140, h: 140 },
    { x: 153, y: 193, w: 96, h: 96 },
    { x: 259, y: 62, w: 167, h: 168 },
    { x: 436, y: 1, w: 96, h: 96 },
    { x: 436, y: 107, w: 140, h: 140 },
    { x: 587, y: 107, w: 96, h: 96 },
  ],
  accents: [
    { x: 2, y: 172, w: 14, h: 14, slot: 0, tone: 'ink' },
    { x: 104, y: 193, w: 42, h: 42, slot: 2, tone: 'blush' },
    { x: 541, y: 74, w: 24, h: 24, slot: 4, tone: 'stone' },
    { x: 585, y: 223, w: 24, h: 24, slot: 6, tone: 'ink' },
  ],
  priority: [3, 1, 5, 2, 4, 0, 6],
}

/** Mobile / tablet: 2 cột so le cho cùng 7 ảnh */
const MOBILE: Template = {
  slots: [
    { x: 0, y: 10, w: 46, h: 46 },
    { x: 50, y: 0, w: 50, h: 62 },
    { x: 12, y: 60, w: 34, h: 34 },
    { x: 50, y: 66, w: 32, h: 32 },
    { x: 0, y: 98, w: 46, h: 46 },
    { x: 50, y: 102, w: 46, h: 46 },
    { x: 16, y: 148, w: 30, h: 30 },
  ],
  accents: [
    { x: 0, y: 60, w: 8, h: 8, slot: 2, tone: 'ink' },
    { x: 86, y: 66, w: 12, h: 12, slot: 3, tone: 'blush' },
    { x: 50, y: 152, w: 10, h: 10, slot: 5, tone: 'stone' },
  ],
  priority: [1, 0, 2, 3, 4, 5, 6],
}

const ACCENT_TONE: Record<Accent['tone'], string> = {
  ink: 'bg-ink',
  blush: 'bg-blush',
  stone: 'bg-line-strong/35',
}

/** Chọn vị trí cho n ảnh (n ≤ 7) rồi quy toạ độ về % của khung bao → cụm thiếu ảnh vẫn gọn, căn giữa */
function placeCollage(t: Template, n: number) {
  const used = t.priority.slice(0, n).sort((a, b) => a - b)
  const accents = t.accents.filter((a) => used.includes(a.slot))
  const all: Box[] = [...used.map((i) => t.slots[i]), ...accents]
  const minX = Math.min(...all.map((b) => b.x))
  const minY = Math.min(...all.map((b) => b.y))
  const W = Math.max(...all.map((b) => b.x + b.w)) - minX
  const H = Math.max(...all.map((b) => b.y + b.h)) - minY
  const pct = (b: Box) => ({
    x: `${((b.x - minX) / W) * 100}%`,
    y: `${((b.y - minY) / H) * 100}%`,
    w: `${(b.w / W) * 100}%`,
    h: `${(b.h / H) * 100}%`,
    vw: Math.round((b.w / W) * 92), // bề rộng xấp xỉ theo vw cho `sizes`
  })
  return {
    aspect: `${W} / ${H}`,
    slots: used.map((i) => pct(t.slots[i])),
    accents: accents.map((a) => ({ ...pct(a), tone: a.tone })),
  }
}

/**
 * Một cụm ≤ 7 ảnh. Một DOM duy nhất: vị trí mobile / desktop truyền qua biến CSS
 * (--m* / --d*), đổi ở breakpoint lg. Ô vuông màu chỉ trang trí (aria-hidden, tĩnh).
 */
function Collage({ items, offset, onOpen }: { items: GalleryItem[]; offset: number; onOpen: (i: number) => void }) {
  const d = placeCollage(DESKTOP, items.length)
  const m = placeCollage(MOBILE, items.length)

  return (
    <div
      className="relative mx-auto aspect-(--ma) w-full max-w-[34rem] lg:aspect-(--da) lg:max-w-none"
      style={{ '--ma': m.aspect, '--da': d.aspect } as CSSProperties}
    >
      <div aria-hidden>
        {m.accents.map((a, i) => (
          <span
            key={`m${i}`}
            className={`absolute rounded-md lg:hidden ${ACCENT_TONE[a.tone]}`}
            style={{ left: a.x, top: a.y, width: a.w, height: a.h }}
          />
        ))}
        {d.accents.map((a, i) => (
          <span
            key={`d${i}`}
            className={`absolute hidden rounded-md lg:block ${ACCENT_TONE[a.tone]}`}
            style={{ left: a.x, top: a.y, width: a.w, height: a.h }}
          />
        ))}
      </div>

      <ul className="absolute inset-0">
        {items.map((item, i) => (
          <li
            key={item.id}
            className="card-in absolute top-(--my) left-(--mx) h-(--mh) w-(--mw) lg:top-(--dy) lg:left-(--dx) lg:h-(--dh) lg:w-(--dw)"
            style={
              {
                '--mx': m.slots[i].x,
                '--my': m.slots[i].y,
                '--mw': m.slots[i].w,
                '--mh': m.slots[i].h,
                '--dx': d.slots[i].x,
                '--dy': d.slots[i].y,
                '--dw': d.slots[i].w,
                '--dh': d.slots[i].h,
                animationDelay: `${i * 50}ms`,
              } as CSSProperties
            }
          >
            <button
              type="button"
              onClick={() => onOpen(offset + i)}
              className="group relative block h-full w-full overflow-hidden rounded-xl bg-cream text-left shadow-soft transition-shadow duration-300 hover:shadow-soft-lg lg:rounded-2xl"
              aria-label={`Xem lớn mẫu ${item.title}`}
            >
              <CardContent
                item={item}
                zoom
                caption="hover"
                sizes={`(min-width: 1024px) ${d.slots[i].vw}vw, ${m.slots[i].vw}vw`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Độ nghiêng gốc (độ) và độ lệch dọc (rem) theo vị trí trong hàng — cố định để server/client khớp nhau */
const FAN_TILT = [-3, 2, -1.5, 3, -2.5, 1.5]
const FAN_DROP = [0.9, 2, 0.5, 1.4, 2.6, 1.1]

/**
 * Ảnh của một kiểu nail xếp thành các hàng "xoè quạt": lúc đầu chồng lên nhau ở giữa,
 * rồi bung ra vị trí của mình theo thứ tự (transition có độ nảy, không dùng thư viện — R5).
 * Hover/focus: ảnh phóng to, nghiêng ngược lại và nổi lên trên. Bấm → mở lightbox như cũ.
 * Hàng được chia đều số ảnh để không có hàng lẻ trơ trọi (R12).
 */
function PhotoFan({ items, onOpen }: { items: GalleryItem[]; onOpen: (i: number) => void }) {
  const boxRef = useRef<HTMLUListElement>(null)
  const [box, setBox] = useState({ width: 0, rem: 16 })
  const [spread, setSpread] = useState(false)

  // Đo bề rộng khung để tính số ảnh mỗi hàng
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const measure = () =>
      setBox({ width: el.clientWidth, rem: parseFloat(getComputedStyle(document.documentElement).fontSize) || 16 })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Bung ảnh sau khi đã vẽ trạng thái "chồng" (2 frame để transition chạy)
  useEffect(() => {
    let f2 = 0
    const f1 = requestAnimationFrame(() => {
      f2 = requestAnimationFrame(() => setSpread(true))
    })
    return () => {
      cancelAnimationFrame(f1)
      cancelAnimationFrame(f2)
    }
  }, [])

  const { width, rem } = box
  const cardW = width < 37.5 * rem ? 9.5 : width < 62 * rem ? 11.5 : 13 // rem
  const cardH = cardW * 1.25
  const step = cardW * 0.8 // khoảng cách tâm 2 ảnh liền nhau → chồng mép nhẹ
  const perRow = width ? Math.max(2, Math.min(6, Math.floor((width / rem - cardW) / step) + 1)) : 3
  const rows = Math.ceil(items.length / perRow)
  const base = Math.floor(items.length / rows)
  const extra = items.length % rows // các hàng đầu nhận thêm 1 ảnh
  const rowH = cardH + 3.25

  const layout = Array.from({ length: rows }, (_, r) => {
    const size = base + (r < extra ? 1 : 0)
    const start = r * base + Math.min(r, extra) // chỉ số ảnh đầu hàng r
    return Array.from({ length: size }, (_, c) => ({ index: start + c, r, c, size }))
  }).flat()

  return (
    <ul
      ref={boxRef}
      aria-label="Mẫu nail theo kiểu đã chọn"
      className="relative mx-auto w-full"
      style={{ height: `${rows * rowH + 1.5}rem` }}
    >
      {layout.map(({ index, r, c, size }) => {
        const item = items[index]
        const x = (c - (size - 1) / 2) * step
        const y = r * rowH + FAN_DROP[c % FAN_DROP.length]
        const tilt = FAN_TILT[(c + r) % FAN_TILT.length]
        return (
          <li
            key={item.id}
            className="absolute top-0 left-1/2 z-(--z) transition-[translate] duration-700 ease-[cubic-bezier(0.34,1.45,0.64,1)] focus-within:z-[60] hover:z-[60] motion-reduce:transition-none"
            style={
              {
                width: `${cardW}rem`,
                // Lúc đầu: mọi ảnh của hàng chồng ở giữa; sau đó bung ra vị trí (x, y)
                translate: spread ? `calc(-50% + ${x}rem) ${y}rem` : `-50% ${r * rowH + 1}rem`,
                transitionDelay: `${Math.min(index, FAN_MAX_DELAY_STEPS) * 70}ms`,
                // Ảnh bên phải nằm trên → phần trái (tên mẫu) của mọi ảnh đều lộ ra
                '--z': String(10 + c),
              } as CSSProperties
            }
          >
            <button
              type="button"
              onClick={() => onOpen(index)}
              aria-label={`Xem lớn mẫu ${item.title}`}
              className="group relative block aspect-[4/5] w-full rotate-(--tilt) overflow-hidden rounded-2xl bg-cream text-left shadow-soft transition-[scale,rotate,box-shadow] duration-300 ease-out hover:scale-110 hover:rotate-(--tilt-hover) hover:shadow-soft-lg focus-visible:scale-110 active:scale-[1.04]"
              style={{ '--tilt': `${tilt}deg`, '--tilt-hover': `${-tilt * 0.6}deg` } as CSSProperties}
            >
              <CardContent item={item} sizes={`${Math.round(cardW * 16 * 1.1)}px`} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
