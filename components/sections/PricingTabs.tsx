'use client'

import Image from 'next/image'
import { useId, useState, type ReactNode } from 'react'
import { priceGroups, priceGroupToServices, type PriceGroup, type PriceItem } from '@/data/services'
import { galleryImage } from '@/data/gallery'
import { formatPrice } from '@/lib/format'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import { requestBooking } from '@/lib/booking'
import { buttonClass } from '@/components/ui/Button'
import { CalendarIcon } from '@/components/ui/Icons'
import { LashIllustration, WashIllustration } from '@/components/ui/Deco'

function PriceValue({ item }: { item: PriceItem }) {
  return (
    <span className="shrink-0 text-right font-medium whitespace-nowrap text-ink tabular-nums">
      {item.prefix === 'từ' ? <span className="mr-1 text-xs font-normal text-muted">từ</span> : null}
      {item.prefix === '+' ? '+' : ''}
      {formatPrice(item.price)}
      {item.unit ? <span className="text-xs font-normal text-muted">{item.unit}</span> : null}
    </span>
  )
}

/** Ảnh minh hoạ của nhóm đang chọn — đổi ảnh có hiệu ứng hiện dần (.lightbox-fade) */
function GroupPhoto({ group }: { group: PriceGroup }) {
  const photo = group.imageId ? galleryImage(group.imageId) : null
  return (
    <figure key={group.id} className="lightbox-fade flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-paper shadow-soft lg:aspect-auto lg:min-h-[15rem] lg:flex-1">
        {photo ? (
          <Image
            src={photo.image}
            alt={`Mẫu nail ${photo.title.toLowerCase()} – nhóm ${group.label}`}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 36vw, 100vw"
            className="object-cover"
          />
        ) : (
          // TODO: ảnh gội / mi thật từ khách — minh hoạ nét vẽ tạm
          <div aria-hidden className="absolute inset-0 flex items-center justify-center gap-[8%] px-[10%]">
            <LashIllustration className="h-[46%] w-auto text-ink" />
            <WashIllustration className="h-[46%] w-auto text-ink" />
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted">{photo ? photo.title : nw('Gội đầu, mi – minh hoạ')}</figcaption>
    </figure>
  )
}

type Props = {
  /** Tiêu đề section (render ở server) */
  heading: ReactNode
  /** Dòng hỏi giá mẫu riêng qua Zalo (render ở server) */
  aside: ReactNode
}

/**
 * Bảng giá theo nhóm (F1): cột trái tiêu đề + ảnh của nhóm đang chọn, cột phải thanh 4 tab + danh sách giá.
 * Bấm tab → đổi danh sách giá và ảnh minh hoạ tương ứng bên trái.
 */
export default function PricingTabs({ heading, aside }: Props) {
  const [activeId, setActiveId] = useState(priceGroups[0].id)
  const baseId = useId()
  const group = priceGroups.find((g) => g.id === activeId) ?? priceGroups[0]

  return (
    // Khoảng cách dọc: heading tự có mb (SectionHeading), các khối còn lại dùng mb riêng
    <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-x-12 xl:gap-x-16">
      {/* ---------- Trái ---------- */}
      <div className="lg:col-span-5 lg:row-start-1">{heading}</div>

      <div data-reveal="up" style={rd(120)} className="mb-6 lg:col-span-5 lg:row-start-2">
        <GroupPhoto group={group} />
      </div>

      {/* ---------- Phải: tab + bảng giá ---------- */}
      <div
        data-reveal="up"
        style={rd(80)}
        className="mb-6 self-start rounded-2xl border border-line bg-paper p-4 shadow-soft-lg sm:p-6 lg:col-span-7 lg:mb-0 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:p-8"
      >
        <div
          role="tablist"
          aria-label="Nhóm bảng giá"
          className="grid grid-cols-4 gap-1 rounded-full border border-line bg-cream p-1"
        >
          {priceGroups.map((g) => {
            const selected = g.id === activeId
            return (
              <button
                key={g.id}
                role="tab"
                type="button"
                id={`${baseId}-tab-${g.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                onClick={() => setActiveId(g.id)}
                className={`h-11 rounded-full px-1 text-[0.8rem] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-200 active:scale-95 sm:text-sm ${
                  selected ? 'bg-blush text-ink shadow-soft' : 'text-muted hover:text-ink'
                }`}
              >
                {g.label}
              </button>
            )
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${group.id}`}
          key={group.id}
          // Cao cố định theo nhóm nhiều dòng nhất (6) để đổi tab không làm trang giật
          className="card-in mt-7 min-h-[19rem] sm:min-h-[20rem] lg:mt-9"
        >
          {/* Tên nhóm in hoa + đường kẻ kéo dài sang phải */}
          <div className="flex items-center gap-4">
            <h3 className="text-[1.05rem] font-semibold tracking-[0.14em] whitespace-nowrap text-ink uppercase sm:text-lg">
              {group.label}
            </h3>
            <span aria-hidden className="h-px flex-1 bg-ink/70" />
          </div>

          <ul className="mt-5 space-y-1">
            {group.items.map((item, i) => (
              <li
                key={item.name}
                className="card-in flex items-baseline justify-between gap-6 py-1.5 text-[0.95rem] sm:text-base"
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <span className="text-ink">{item.name}</span>
                <PriceValue item={item} />
              </li>
            ))}
          </ul>

          {/* Ghi chú nhóm: căn giữa, cuối danh sách */}
          <p className="mt-4 text-center text-sm text-muted">{nw(group.intro)}</p>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-cream p-4 sm:flex-row sm:items-center sm:justify-between lg:mt-8 lg:p-5">
          {/* TODO: giá thật từ khách — giữ dòng ghi chú này tới khi có bảng giá chính thức */}
          <p className="text-[0.82rem] leading-relaxed text-muted">
            <span className="font-semibold text-ink">Giá tham khảo</span> — vui lòng liên hệ để báo giá
            chính&nbsp;xác.
          </p>
          <button
            type="button"
            onClick={() => requestBooking({ services: priceGroupToServices[group.id] })}
            className={buttonClass('primary', 'md', 'shrink-0')}
          >
            <CalendarIcon className="h-4 w-4" />
            Đặt lịch nhóm {group.label}
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 lg:row-start-3">{aside}</div>
    </div>
  )
}
