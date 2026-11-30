import type { SVGProps } from 'react'

/* Hoạ tiết nét vẽ tay trích từ logo Lumie.nails: ngôi sao 4 cánh, trái tim, nhánh lá, khung lượn sóng. */

type DecoProps = SVGProps<SVGSVGElement>

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Ngôi sao đặc (dùng làm điểm nhấn nhỏ) */
export function SparkleSolid(props: DecoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M12 1c.7 5.6 3.4 8.3 9 9-5.6.7-8.3 3.4-9 9-.7-5.6-3.4-8.3-9-9 5.6-.7 8.3-3.4 9-9Z" fill="currentColor" transform="translate(0 2)" />
    </svg>
  )
}

/** Nhánh lá như góc logo */
export function LeafBranch({ strokeWidth = 1.4, ...props }: DecoProps) {
  return (
    <svg viewBox="0 0 80 110" {...stroke} strokeWidth={strokeWidth} {...props}>
      <path d="M8 4c18 14 34 38 40 70 2 12 2 22 0 32" />
      <path d="M22 18c-8-2-14 2-16 9 8 2 14-2 16-9Z" />
      <path d="M22 18c4-7 11-9 18-6-3 7-10 9-18 6Z" />
      <path d="M33 37c-8 0-13 5-13 12 8 0 13-5 13-12Z" />
      <path d="M36 42c6-6 13-6 18-2-5 6-12 6-18 2Z" />
      <path d="M43 62c-7 2-10 8-8 15 7-2 10-8 8-15Z" />
      <path d="M45 66c6-5 13-4 17 1-6 5-13 4-17-1Z" />
    </svg>
  )
}

/** Khung tròn lượn sóng như viền logo */
export function WavyRing({ strokeWidth = 1.4, ...props }: DecoProps) {
  return (
    <svg viewBox="0 0 200 200" {...stroke} strokeWidth={strokeWidth} {...props}>
      <path d="M100 8c14 0 22 9 35 12s25 2 33 14 4 24 9 36 15 20 13 34-14 18-19 31-3 27-15 35-24 2-36 7-20 15-34 14-19-11-32-15-26-4-33-16-2-24-7-36S0 109 2 95s14-18 18-31 2-27 14-35 25-3 37-8 15-13 29-13Z" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Minh hoạ nét vẽ cho dịch vụ chưa có ảnh thật (Mi, Gội & chăm sóc)     */
/* TODO: thay bằng ảnh thật từ khách khi có                              */
/* ------------------------------------------------------------------ */

export function LashIllustration(props: DecoProps) {
  return (
    <svg viewBox="0 0 240 180" {...stroke} strokeWidth={2} {...props}>
      {/* mắt khép với hàng mi cong */}
      <path d="M50 92c22 22 48 32 70 32s48-10 70-32" />
      <path d="M62 102 50 122M78 112l-8 22M96 119l-4 23M120 122v24M144 119l4 23M162 112l8 22M178 102l12 20" />
      <path d="M70 70c16-10 34-14 50-14s34 4 50 14" strokeWidth={1.6} />
      {/* ngôi sao + tim nhỏ */}
      <path d="M196 40c.4 3.6 2.3 5.5 5.9 5.9-3.6.4-5.5 2.3-5.9 5.9-.4-3.6-2.3-5.5-5.9-5.9 3.6-.4 5.5-2.3 5.9-5.9Z" strokeWidth={1.4} />
      <path d="M40 46c.3 2.6 1.6 3.9 4.2 4.2-2.6.3-3.9 1.6-4.2 4.2-.3-2.6-1.6-3.9-4.2-4.2 2.6-.3 3.9-1.6 4.2-4.2Z" strokeWidth={1.4} />
      <path d="M120 160s-6-3.6-6-7.6a3.3 3.3 0 0 1 6-1.9 3.3 3.3 0 0 1 6 1.9c0 4-6 7.6-6 7.6Z" strokeWidth={1.4} />
    </svg>
  )
}

export function WashIllustration(props: DecoProps) {
  return (
    <svg viewBox="0 0 240 180" {...stroke} strokeWidth={2} {...props}>
      {/* chậu gội + khăn cuộn + bọt */}
      <path d="M48 104h144c0 26-30 44-72 44s-72-18-72-44Z" />
      <path d="M40 104h160" />
      <path d="M108 148v12M132 148v12M96 162h48" />
      <path d="M78 96c-6-14 4-26 18-24 4-12 22-14 28-2 12-6 26 2 24 16" strokeWidth={1.8} />
      <circle cx="168" cy="62" r="9" strokeWidth={1.6} />
      <circle cx="186" cy="44" r="5" strokeWidth={1.6} />
      <circle cx="160" cy="34" r="3.5" strokeWidth={1.6} />
      <path d="M44 52c.4 3.6 2.3 5.5 5.9 5.9-3.6.4-5.5 2.3-5.9 5.9-.4-3.6-2.3-5.5-5.9-5.9 3.6-.4 5.5-2.3 5.9-5.9Z" strokeWidth={1.4} />
      <path d="M206 92s-6-3.6-6-7.6a3.3 3.3 0 0 1 6-1.9 3.3 3.3 0 0 1 6 1.9c0 4-6 7.6-6 7.6Z" strokeWidth={1.4} />
    </svg>
  )
}
