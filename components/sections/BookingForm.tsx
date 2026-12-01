'use client'

import { useEffect, useId, useMemo, useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react'
import { services, type ServiceId } from '@/data/services'
import { site } from '@/data/site'
import { isValidVNPhone } from '@/lib/format'
import { nw } from '@/lib/typography'
import { buildBookingMessage, buildTimeSlots, onBookingPrefill, type BookingData } from '@/lib/booking'
import { Button, buttonClass } from '@/components/ui/Button'
import { CheckIcon, CopyIcon, MessengerIcon, ZaloIcon } from '@/components/ui/Icons'

type Errors = Partial<Record<keyof BookingData | 'consent', string>>

const EMPTY: BookingData = { name: '', phone: '', services: [], date: '', time: '', design: '', note: '' }

/** yyyy-mm-dd theo giờ máy khách */
function todayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const noopSubscribe = () => () => {}

function validate(data: BookingData, minDate: string, consent: boolean): Errors {
  const e: Errors = {}
  if (data.name.trim().length < 2) e.name = 'Bạn cho Lumie xin họ tên nhé.'
  if (!isValidVNPhone(data.phone)) e.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0.'
  if (data.services.length === 0) e.services = 'Chọn ít nhất một dịch vụ.'
  if (!data.date) e.date = 'Chọn ngày bạn muốn đến.'
  else if (minDate && data.date < minDate) e.date = 'Ngày hẹn không được ở quá khứ.'
  if (!data.time) e.time = 'Chọn khung giờ.'
  if (!consent) e.consent = 'Bạn vui lòng tick xác nhận để gửi yêu cầu.'
  return e
}

const inputClass = (error?: string) =>
  `h-12 w-full rounded-xl border bg-paper px-4 text-[0.95rem] text-ink placeholder:text-ink/45 transition-[border-color,box-shadow] duration-200 hover:border-ink/70 focus:border-ink ${
    error ? 'border-rose' : 'border-line-strong'
  }`

/** Form đặt lịch online (F3) — demo chưa có backend: tạo tin nhắn soạn sẵn gửi qua Zalo / Messenger */
export default function BookingForm() {
  const uid = useId()
  const [data, setData] = useState<BookingData>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  /** Đồng ý cho tiệm liên hệ xác nhận lịch — bắt buộc trước khi gửi */
  const [consent, setConsent] = useState(false)

  const slots = useMemo(() => buildTimeSlots(site.hours.open, site.hours.close), [])
  const message = useMemo(() => buildBookingMessage(data), [data])

  // "Hôm nay" lấy phía trình duyệt (server trả '' để không lệch giờ khi prerender)
  const minDate = useSyncExternalStore(noopSubscribe, todayISO, () => '')

  // Nhận yêu cầu điền sẵn từ thẻ dịch vụ / bảng giá / "Đặt mẫu này"
  useEffect(
    () =>
      onBookingPrefill((p) => {
        setSubmitted(false)
        setData((d) => ({
          ...d,
          services: p.services ? Array.from(new Set([...d.services, ...p.services])) : d.services,
          design: p.design ?? d.design,
        }))
        setErrors((er) => ({ ...er, services: undefined }))
      }),
    [],
  )

  const set = <K extends keyof BookingData>(key: K, value: BookingData[K]) => {
    setData((d) => ({ ...d, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const toggleService = (id: ServiceId) =>
    set('services', data.services.includes(id) ? data.services.filter((s) => s !== id) : [...data.services, id])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(data, minDate, consent)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setSubmitted(true)
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  /* ---------------- Sau khi gửi ---------------- */
  if (submitted) {
    return (
      <div className="card-in flex h-full flex-col" aria-live="polite">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-blush text-ink">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-serif text-[1.7rem] leading-tight text-ink">Thông tin đặt lịch đã sẵn&nbsp;sàng</h3>
        {/* Không có backend: KHÔNG nói "đã lưu / đã xác nhận" (rule R3) */}
        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
          Gửi tin nhắn soạn sẵn dưới đây cho Lumie qua Zalo hoặc Messenger, tiệm sẽ nhắn lại xác nhận giờ cho
          bạn&nbsp;nhé.
        </p>

        <pre className="mt-5 rounded-2xl border border-dashed border-line bg-cream p-4 font-sans text-[0.85rem] leading-relaxed whitespace-pre-wrap text-ink/85">
          {message}
        </pre>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <a
            href={site.links.zalo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={copyMessage}
            className={buttonClass('primary', 'lg', 'w-full')}
          >
            <ZaloIcon className="h-5 w-5" />
            Gửi qua Zalo
          </a>
          <a
            href={`${site.links.messenger}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={copyMessage}
            className={buttonClass('outline', 'lg', 'w-full')}
          >
            <MessengerIcon className="h-5 w-5" />
            Gửi qua Messenger
          </a>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex h-11 items-center gap-2 text-ink/70 transition-colors hover:text-ink"
          >
            {copied ? <CheckIcon className="h-4 w-4 text-ink" /> : <CopyIcon className="h-4 w-4" />}
            {copied ? 'Đã sao chép – dán vào khung chat nhé' : 'Sao chép nội dung'}
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex h-11 items-center text-ink/70 underline-offset-4 hover:text-ink hover:underline"
          >
            Sửa thông tin
          </button>
        </div>
      </div>
    )
  }

  /* ---------------- Form ---------------- */
  return (
    <form noValidate onSubmit={onSubmit} className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
      <Field id={`${uid}-name`} label="Họ tên" required error={errors.name}>
        <input
          id={`${uid}-name`}
          type="text"
          autoComplete="name"
          placeholder="Nguyễn Thu Hà"
          value={data.name}
          onChange={(e) => set('name', e.target.value)}
          className={inputClass(errors.name)}
          aria-invalid={!!errors.name}
        />
      </Field>

      <Field id={`${uid}-phone`} label="Số điện thoại" required error={errors.phone}>
        <input
          id={`${uid}-phone`}
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="0xxx xxx xxx"
          maxLength={13}
          value={data.phone}
          onChange={(e) => set('phone', e.target.value.replace(/[^\d\s.]/g, ''))}
          className={inputClass(errors.phone)}
          aria-invalid={!!errors.phone}
        />
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium text-ink">
          Dịch vụ <span className="text-rose">*</span>
          <span className="ml-2 text-xs font-normal text-muted">(chọn được nhiều)</span>
        </legend>
        <div id={`${uid}-services`} tabIndex={-1} className="flex flex-wrap gap-2 focus:outline-none">
          {services.map((s) => {
            const on = data.services.includes(s.id)
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleService(s.id)}
                className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-[background-color,border-color,color,transform] duration-200 active:scale-95 ${
                  on ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-paper text-ink/80 hover:border-ink'
                }`}
              >
                {on ? <CheckIcon className="h-3.5 w-3.5" /> : null}
                {s.name}
              </button>
            )
          })}
        </div>
        {errors.services ? <ErrorText>{errors.services}</ErrorText> : null}
      </fieldset>

      <Field id={`${uid}-date`} label="Ngày hẹn" required error={errors.date}>
        <input
          id={`${uid}-date`}
          type="date"
          min={minDate || undefined}
          value={data.date}
          onChange={(e) => set('date', e.target.value)}
          className={`${inputClass(errors.date)} appearance-none`}
          aria-invalid={!!errors.date}
        />
      </Field>

      <Field id={`${uid}-time`} label="Khung giờ" required error={errors.time}>
        <select
          id={`${uid}-time`}
          value={data.time}
          onChange={(e) => set('time', e.target.value)}
          className={`${inputClass(errors.time)} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23111' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:12px] bg-[position:right_1rem_center] bg-no-repeat pr-10 ${
            data.time ? '' : 'text-ink/40'
          }`}
          aria-invalid={!!errors.time}
        >
          <option value="">Chọn giờ</option>
          {slots.map((t) => (
            <option key={t} value={t} className="text-ink">
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field id={`${uid}-design`} label="Mẫu tham khảo" className="sm:col-span-2">
        <input
          id={`${uid}-design`}
          type="text"
          placeholder="Bấm “Đặt mẫu này” ở Bộ sưu tập để tự điền"
          value={data.design}
          onChange={(e) => set('design', e.target.value)}
          className={inputClass()}
        />
      </Field>

      <Field id={`${uid}-note`} label="Ghi chú" className="sm:col-span-2">
        <textarea
          id={`${uid}-note`}
          rows={3}
          placeholder="Màu bạn thích, độ dài móng, số người đi cùng…"
          value={data.note}
          onChange={(e) => set('note', e.target.value)}
          className={`${inputClass()} h-auto resize-none py-3`}
        />
      </Field>

      {/* Đồng ý cung cấp thông tin (bắt buộc) */}
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-consent`} className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
          <input
            id={`${uid}-consent`}
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked)
              if (e.target.checked && errors.consent) setErrors((er) => ({ ...er, consent: undefined }))
            }}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
            className={`mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border accent-ink ${
              errors.consent ? 'border-rose' : 'border-line-strong'
            }`}
          />
          <span className="text-[0.9rem] leading-relaxed text-ink/85">
            {nw(
              `Tôi đồng ý cung cấp thông tin để ${site.name} liên hệ xác nhận lịch. ${site.name} cam kết bảo mật thông tin bạn cung cấp và chỉ sử dụng đúng mục đích, theo quy định của pháp luật.`,
            )}
          </span>
        </label>
        {errors.consent ? <ErrorText id={`${uid}-consent-error`}>{errors.consent}</ErrorText> : null}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.85rem] text-muted">
          <span>
            <span className="font-medium text-ink">{site.walkIn}</span> – ghé trực tiếp vẫn được phục&nbsp;vụ.
          </span>
        </p>
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Đặt lịch ngay
        </Button>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  required,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label} {required ? <span className="text-rose">*</span> : null}
      </label>
      {children}
      {error ? <ErrorText>{error}</ErrorText> : null}
    </div>
  )
}

/** Lỗi: chữ đen + chấm hồng đậm (hồng đậm làm chữ thì không đủ tương phản) */
function ErrorText({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose">
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
      {children}
    </p>
  )
}
