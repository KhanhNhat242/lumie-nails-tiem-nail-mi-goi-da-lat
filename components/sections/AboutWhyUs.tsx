'use client'

import Image from 'next/image'
import { useState } from 'react'
import { site } from '@/data/site'
import { galleryImage, type GalleryItem } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'

type Usp = {
  title: string
  text: string
  image: GalleryItem
}

/** 5 USP theo phiếu (REQUIREMENTS mục 5) — mỗi USP gắn một ảnh minh hoạ ở cụm bên trái */
const usps: Usp[] = [
  {
    title: 'Không gian riêng, chăm sóc kỹ',
    text: 'Mỗi khách một góc riêng yên tĩnh, thợ làm chậm rãi từng bước để bộ móng chỉn chu và bền đẹp.',
    image: galleryImage('ombre-hong-baby-dinh-da'),
  },
  {
    title: 'Mẫu bắt trend, tự phối theo gu',
    text: 'Style bánh kẹo, mắt mèo, charm lấp lánh – chọn mẫu sẵn hoặc tự phối, Lumie vẽ đúng ý bạn.',
    image: galleryImage('cherry-do-trang-sua'),
  },
  {
    title: 'Nail, mi, gội ở cùng một chỗ',
    text: 'Làm móng, nối mi rồi gội đầu thư giãn – xinh trọn vẹn mà không cần đi nhiều nơi.',
    image: galleryImage('mat-meo-hong-anh-ngoc'),
  },
  {
    title: 'Hẹn trước hay ghé ngay đều được',
    text: `${site.walkIn} – inbox để giữ giờ đẹp, hoặc cứ ghé thẳng ${site.address.short}.`,
    image: galleryImage('nude-no-ngoc-trai'),
  },
  {
    title: `${site.rating.recommendPercent}% khách đề xuất`,
    text: `Trên ${site.rating.reviewCount} đánh giá thật tại Fanpage ${site.name}.`,
    image: galleryImage('trang-guong-tim-ngoc-trai'),
  },
]

/**
 * Cụm ảnh "cột lệch" (tham khảo moodboard dev gửi): 3 cột rộng khác nhau, bắt đầu ở độ cao khác nhau.
 * Cụm chiếm 7/12 cột từ xl (lg: 6/12 để tiêu đề bên phải không bẻ dòng); tỉ lệ khung đã nhân 7/6 so với bản 6/12 để rộng hơn mà tổng chiều cao giữ nguyên.
 * Cột 1 một ảnh dọc cao · cột 2 ảnh vuông nhỏ thụt vào + ảnh dọc · cột 3 hai ảnh chồng (cao nhất).
 * Ô nhỏ nhất gắn USP có mô tả ngắn nhất (mô tả hiện đè lên ảnh khi chọn).
 */
const columns: { items: { i: number; className: string; compact?: boolean }[]; className: string }[] = [
  { items: [{ i: 0, className: 'aspect-[7/9]' }], className: 'mt-[19%]' },
  {
    items: [
      { i: 4, className: 'aspect-[7/6] w-[88%] self-end', compact: true },
      { i: 1, className: 'aspect-[14/15]' },
    ],
    className: 'mt-[29%]',
  },
  {
    items: [
      { i: 2, className: 'aspect-[35/36]' },
      { i: 3, className: 'aspect-[7/8]' },
    ],
    className: '',
  },
]

/**
 * Một ảnh trong cụm: trắng đen mặc định, màu gốc khi USP tương ứng đang chọn, mờ đi khi USP khác đang chọn.
 * `caption`: hiện mô tả USP đè lên chân ảnh khi đang chọn (chỉ cụm ảnh desktop — ảnh đủ lớn).
 */
function Photo({
  usp,
  on,
  dim,
  className,
  sizes,
  caption = false,
}: {
  usp: Usp
  on: boolean
  dim: boolean
  className: string
  sizes: string
  /** true: mô tả cỡ thường · 'compact': ô nhỏ — chữ nhỏ hơn, lề hẹp hơn */
  caption?: boolean | 'compact'
}) {
  return (
    <div
      className={`relative overflow-hidden bg-line shadow-soft transition-[opacity] duration-300 ${className} ${
        dim ? 'opacity-55' : 'opacity-100'
      }`}
    >
      <Image
        src={usp.image.image}
        alt=""
        fill
        placeholder="blur"
        sizes={sizes}
        className={`object-cover transition-[filter] duration-300 ${on ? 'grayscale-0' : 'grayscale'}`}
      />
      {caption ? (
        <span
          className={`absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-ink/60 via-55% to-ink/25 transition-opacity duration-300 ${caption === 'compact' ? 'p-3' : 'p-4 xl:p-5'} ${
            on ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span
            className={`block leading-snug text-paper transition-transform duration-300 ${caption === 'compact' ? 'text-xs' : 'text-sm xl:text-[0.95rem]'} ${
              on ? 'translate-y-0' : 'translate-y-2'
            }`}
          >
            {nw(usp.text)}
          </span>
        </span>
      ) : null}
    </div>
  )
}

/**
 * Giới thiệu & USP dạng "danh sách ↔ cụm ảnh": bên phải chỉ 5 tiêu đề, cụm ảnh mặc định trắng đen;
 * hover / focus / chạm một tiêu đề → tiêu đề đậm lên, ảnh tương ứng hiện màu gốc + mô tả đè lên ảnh
 * (desktop). Mobile/tablet: mô tả mở ra dưới tiêu đề đang chọn.
 * Mỗi mục là nút thật (aria-pressed) nên hover không phải "hover giả" (CLAUDE.md R14).
 */
export default function AboutWhyUs() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
      {/* ---------- Mobile/tablet: dải 5 ảnh nhỏ dính dưới header khi cuộn qua danh sách ---------- */}
      <div aria-hidden className="sticky top-[4.5rem] z-10 -mx-1 grid grid-cols-5 gap-2 self-start bg-cream px-1 py-2 sm:gap-3 lg:hidden">
        {usps.map((u, i) => (
          <Photo
            key={u.title}
            usp={u}
            on={active === i}
            dim={active !== null && active !== i}
            className="aspect-[3/4] rounded-xl sm:aspect-[4/3]"
            sizes="20vw"
          />
        ))}
      </div>

      {/* ---------- Desktop: cụm ảnh cột lệch bên trái ---------- */}
      <div
        aria-hidden
        className="hidden grid-cols-[0.92fr_1fr_1.08fr] items-start gap-3 lg:col-span-6 lg:grid xl:col-span-7 xl:gap-4"
      >
        {columns.map((col, c) => (
          <div key={c} data-reveal="up" style={rd(c * 120)} className={`flex flex-col gap-3 xl:gap-4 ${col.className}`}>
            {col.items.map(({ i, className, compact }) => (
              <Photo
                key={i}
                usp={usps[i]}
                on={active === i}
                dim={active !== null && active !== i}
                className={`rounded-2xl ${className}`}
                sizes="(min-width: 1536px) 18vw, 20vw"
                caption={compact ? 'compact' : true}
              />
            ))}
          </div>
        ))}
      </div>

      {/* ---------- Phải: danh sách USP ---------- */}
      <ul
        data-reveal="up"
        style={rd(160)}
        onMouseLeave={() => setActive(null)}
        className="flex flex-col gap-1 lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8"
      >
        {usps.map((u, i) => {
          const on = active === i
          const dim = active !== null && !on
          return (
            <li key={u.title}>
              <button
                type="button"
                aria-pressed={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-start gap-4 rounded-2xl px-3 py-3.5 text-left transition-[background-color] duration-200 hover:bg-paper active:scale-[0.98] sm:px-4"
              >
                <span
                  aria-hidden
                  className={`mt-2.5 h-3 w-5 shrink-0 rounded-full transition-[background-color] duration-300 ${
                    on ? 'bg-ink' : 'bg-line-strong/35'
                  }`}
                />
                <span className="flex-1">
                  <span
                    className={`block font-serif text-[1.35rem] leading-snug transition-colors duration-300 sm:text-[1.5rem] ${
                      dim ? 'text-ink/40' : 'text-ink'
                    }`}
                  >
                    {nw(u.title)}
                  </span>
                  {/* Desktop: mô tả hiện đè lên ảnh; mobile/tablet: ảnh quá nhỏ → mô tả mở ra dưới tiêu đề
                      khi chọn. Cả hai bản hiển thị đều aria-hidden — trình đọc màn hình đọc bản sr-only này. */}
                  <span className="sr-only">{u.text}</span>
                  <span
                    aria-hidden
                    className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
                      on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-1.5 text-[0.95rem] leading-relaxed text-muted">{nw(u.text)}</span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
