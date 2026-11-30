import type { ServiceId } from '@/data/services'
import { services } from '@/data/services'
import { site } from '@/data/site'
import { formatDateVN } from '@/lib/format'

/* ------------------------------------------------------------------ */
/* Điền sẵn form đặt lịch từ nơi khác trên trang                        */
/* (thẻ dịch vụ, bảng giá, "Đặt mẫu này" trong bộ sưu tập)              */
/* ------------------------------------------------------------------ */

export const BOOKING_SECTION_ID = 'dat-lich'
const PREFILL_EVENT = 'lumie:prefill-booking'

export type BookingPrefill = {
  services?: ServiceId[]
  design?: string
}

export function requestBooking(prefill: BookingPrefill = {}): void {
  window.dispatchEvent(new CustomEvent<BookingPrefill>(PREFILL_EVENT, { detail: prefill }))
  document.getElementById(BOOKING_SECTION_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function onBookingPrefill(handler: (prefill: BookingPrefill) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<BookingPrefill>).detail)
  window.addEventListener(PREFILL_EVENT, listener)
  return () => window.removeEventListener(PREFILL_EVENT, listener)
}

/* ------------------------------------------------------------------ */
/* Nội dung tin nhắn gửi qua Zalo / Messenger (demo chưa có backend)    */
/* ------------------------------------------------------------------ */

export type BookingData = {
  name: string
  phone: string
  services: ServiceId[]
  date: string
  time: string
  design: string
  note: string
}

export function buildBookingMessage(data: BookingData): string {
  const serviceNames = data.services
    .map((id) => services.find((s) => s.id === id)?.name)
    .filter(Boolean)
    .join(', ')

  return [
    `Chào ${site.name}, mình muốn đặt lịch:`,
    `• Họ tên: ${data.name}`,
    `• SĐT: ${data.phone}`,
    `• Dịch vụ: ${serviceNames}`,
    `• Thời gian: ${data.time} – ${formatDateVN(data.date)}`,
    data.design ? `• Mẫu tham khảo: ${data.design}` : null,
    data.note ? `• Ghi chú: ${data.note}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}

/** Khung giờ đặt lịch theo giờ mở cửa (30 phút / slot, slot cuối trước giờ đóng 1 tiếng) */
export function buildTimeSlots(open: string, close: string): string[] {
  const toMin = (t: string) => {
    const [h, m] = t.split(':').map(Number)
    return h * 60 + m
  }
  const slots: string[] = []
  for (let t = toMin(open); t <= toMin(close) - 60; t += 30) {
    slots.push(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`)
  }
  return slots
}
