/** 0799995952 → "0799 995 952" */
export function formatPhone(phone: string): string {
  const d = phone.replace(/\D/g, '')
  if (d.length !== 10) return phone
  return `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}`
}

/** 150000 → "150.000đ" */
export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(value)}đ`
}

/** (30000, 50000) → "30.000 – 50.000đ" */
export function formatPriceRange(min: number, max: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(min)} – ${formatPrice(max)}`
}

/** "2026-12-05" → "05/12/2026" */
export function formatDateVN(isoDate: string): string {
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${d}/${m}/${y}`
}

/** SĐT Việt Nam: 10 số, bắt đầu bằng 0 */
export function isValidVNPhone(phone: string): boolean {
  return /^0\d{9}$/.test(phone.replace(/[\s.-]/g, ''))
}
