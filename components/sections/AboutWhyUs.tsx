'use client'

import Image from 'next/image'
import { useState } from 'react'
import { site } from '@/data/site'
import { galleryImage, type GalleryItem } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import { ArrowRightIcon } from '@/components/ui/Icons'

type Usp = {
  title: string
  text: string
  image: GalleryItem
  /** Mục có link thật (đánh giá) */
  href?: string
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
    href: '#danh-gia',
  },
]

/** Cụm ảnh 2 cột so le: cột trái (lệch xuống) 2 ảnh dọc, cột phải 3 ảnh vuông */
const columns: { items: number[]; aspect: string; offset: string }[] = [
  { items: [0, 3], aspect: 'aspect-[4/5]', offset: 'pt-16' },
  { items: [1, 2, 4], aspect: 'aspect-[5/4]', offset: '' },
]

/** Một ảnh trong cụm: trắng đen mặc định, màu gốc khi USP tương ứng đang chọn, mờ đi khi USP khác đang chọn */
function Photo({ usp, on, dim, className, sizes }: { usp: Usp; on: boolean; dim: boolean; className: string; sizes: string }) {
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
    </div>
  )
}

/**
 * Giới thiệu & USP dạng "danh sách ↔ cụm ảnh": mặc định cụm ảnh trắng đen;
 * hover / focus / chạm vào một mục bên phải → mục đó đậm lên, ảnh tương ứng hiện màu gốc.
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

      {/* ---------- Desktop: cụm ảnh so le bên trái ---------- */}
      <div aria-hidden className="hidden grid-cols-2 gap-4 lg:col-span-5 lg:grid">
        {columns.map((col, c) => (
          <div key={c} data-reveal="up" style={rd(c * 120)} className={`flex flex-col gap-4 ${col.offset}`}>
            {col.items.map((i) => (
              <Photo
                key={i}
                usp={usps[i]}
                on={active === i}
                dim={active !== null && active !== i}
                className={`rounded-2xl ${col.aspect}`}
                sizes="(min-width: 1536px) 20vw, 22vw"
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
        className="flex flex-col gap-1 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7"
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
                  <span
                    className={`mt-1.5 block text-[0.95rem] leading-relaxed transition-colors duration-300 ${
                      dim ? 'text-ink/35' : 'text-muted'
                    }`}
                  >
                    {nw(u.text)}
                  </span>
                </span>
              </button>
              {u.href ? (
                <a
                  href={u.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="ml-12 inline-flex h-11 items-center gap-2 text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-rose hover:underline sm:ml-13"
                >
                  Đọc đánh giá
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
