/**
 * Chống "chữ mồ côi": nối 2 từ cuối bằng khoảng trắng không ngắt (U+00A0)
 * để dòng cuối của mọi đoạn văn luôn có ít nhất 2 từ — trên mọi trình duyệt.
 * Dùng cho MỌI chuỗi văn bản hiển thị (rule R11).
 */
export function nw(text: string): string {
  const trimmed = text.trim()
  const i = trimmed.lastIndexOf(' ')
  if (i <= 0) return trimmed
  return `${trimmed.slice(0, i)} ${trimmed.slice(i + 1)}`
}
