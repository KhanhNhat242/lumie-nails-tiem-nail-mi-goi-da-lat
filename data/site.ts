/**
 * Thông tin doanh nghiệp — NGUỒN DUY NHẤT (rule R2).
 * Không gõ lại SĐT / link mạng xã hội ở bất kỳ component nào khác.
 */

const PHONE = '0799995952'
const FACEBOOK_ID = '61553072083077'

export const site = {
  name: 'Lumie.nails',
  fullName: 'Lumie.nails - Tiệm Nail Mi Gội Đà Lạt',
  /** Định vị thương hiệu — giữ nguyên tiếng Anh như khách dùng */
  tagline: 'Nail art • Luxury care • Private space',
  /** Slogan in trên danh thiếp của tiệm */
  slogan: 'Nails xinh – Tự tin – Toả sáng',
  walkIn: 'Walk-in welcome',

  phone: PHONE,

  address: {
    street: '26 Đường Lý Tự Trọng',
    short: '26 Lý Tự Trọng, Đà Lạt',
    ward: 'Xuân Hương',
    city: 'Đà Lạt',
    region: 'Lâm Đồng',
    postalCode: '670000',
    country: 'VN',
    full: '26 Đường Lý Tự Trọng, Xuân Hương - Đà Lạt, Lâm Đồng 670000, Việt Nam',
  },

  links: {
    tel: `tel:${PHONE}`,
    zalo: `https://zalo.me/${PHONE}`,
    messenger: `https://m.me/${FACEBOOK_ID}`,
    facebook: `https://www.facebook.com/profile.php?id=${FACEBOOK_ID}`,
    facebookReviews: `https://www.facebook.com/profile.php?id=${FACEBOOK_ID}&sk=reviews`,
    // TODO: link Instagram thật từ khách (phiếu yêu cầu nút Instagram nhưng chưa có link)
    instagram: null as string | null,
    /** Lấy từ danh thiếp của tiệm (TikTok: lumie.nails) */
    tiktok: 'https://www.tiktok.com/@lumie.nails',
    maps: 'https://maps.app.goo.gl/Niu2x7rxw8mJh8s26',
    mapEmbed:
      'https://maps.google.com/maps?q=26+L%C3%BD+T%E1%BB%B1+Tr%E1%BB%8Dng,+Xu%C3%A2n+H%C6%B0%C6%A1ng,+%C4%90%C3%A0+L%E1%BA%A1t&hl=vi&z=17&output=embed',
  },

  // TODO: giờ mở cửa thật từ khách — đang là giờ tham khảo
  hours: {
    label: 'Thứ 2 – Chủ nhật',
    open: '09:00',
    close: '21:00',
    isPlaceholder: true,
  },

  /** Số liệu gốc trên Fanpage — không làm tròn, không phóng đại (rule R3) */
  rating: {
    recommendPercent: 100,
    reviewCount: 8,
  },
} as const

export type Site = typeof site
