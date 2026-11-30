'use client'

import type { ReactNode } from 'react'
import type { BookingPrefill } from '@/lib/booking'
import { requestBooking } from '@/lib/booking'

type Props = BookingPrefill & {
  className?: string
  children: ReactNode
  ariaLabel?: string
}

/** Nút cuộn tới form đặt lịch và điền sẵn dịch vụ / mẫu (F3) */
export default function PrefillButton({ services, design, className, children, ariaLabel }: Props) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => requestBooking({ services, design })}
      className={className}
    >
      {children}
    </button>
  )
}
