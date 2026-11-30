'use client'

import { useId, useState } from 'react'
import { priceGroups, priceGroupToServices, type PriceItem } from '@/data/services'
import { formatPrice } from '@/lib/format'
import { requestBooking } from '@/lib/booking'
import { buttonClass } from '@/components/ui/Button'
import { CalendarIcon } from '@/components/ui/Icons'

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

/** Bảng giá theo nhóm — thanh phân đoạn 4 tab (F1) */
export default function PricingTabs() {
  const [activeId, setActiveId] = useState(priceGroups[0].id)
  const baseId = useId()
  const group = priceGroups.find((g) => g.id === activeId) ?? priceGroups[0]

  return (
    <div className="rounded-2xl border border-line bg-paper p-4 shadow-soft-lg sm:p-6 lg:p-8">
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
        className="card-in mt-6 min-h-[20rem] sm:min-h-[21.5rem] lg:mt-8"
      >
        <p className="mb-2 text-sm text-muted">{group.intro}</p>
        <ul>
          {group.items.map((item, i) => (
            <li
              key={item.name}
              className="card-in flex items-baseline border-b border-dashed border-line py-3.5 text-[0.95rem] last:border-b-0 sm:py-4"
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <span className="text-ink">{item.name}</span>
              <span aria-hidden className="dot-leader" />
              <PriceValue item={item} />
            </li>
          ))}
        </ul>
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
  )
}
