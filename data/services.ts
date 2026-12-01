import type { StaticImageData } from 'next/image'
import { galleryImage } from '@/data/gallery'
import miNoiMi from '@/public/images/services/mi-noi-mi.jpg'
import goiDauThuGian from '@/public/images/services/goi-dau-thu-gian.jpg'
import miNoiDayCong from '@/public/images/services/mi-noi-day-cong.jpg'
import goiDauXaNuoc from '@/public/images/services/goi-dau-xa-nuoc.jpg'

/**
 * Dịch vụ + bảng giá — NGUỒN DUY NHẤT (rule R2).
 * 5 nhóm dịch vụ theo phiếu (REQUIREMENTS mục 6) và 4 nhóm bảng giá (mục 7 – F1).
 */

export type ServiceId = 'nail' | 'trang-tri' | 'combo' | 'mi' | 'goi'

export type ServiceGroup = {
  id: ServiceId
  name: string
  description: string
  techniques: string[]
  /** id ảnh trong data/gallery.ts (nhóm nail); null = dùng `photo` */
  imageId: string | null
  /** Ảnh riêng cho nhóm không phải nail (Mi, Gội) — từ public/images/services/ */
  photo?: { src: StaticImageData; alt: string }
}

export const services: ServiceGroup[] = [
  {
    id: 'nail',
    name: 'Dịch vụ nail',
    description: 'Chăm sóc nền móng sạch đẹp, bền màu và tôn dáng tay, làm kỹ từng bước trong không gian riêng.',
    techniques: ['Cắt da', 'Sơn gel', 'Sơn thạch', 'Úp móng', 'Tạo form gel BIAB'],
    imageId: 'mat-meo-nude-french',
  },
  {
    id: 'trang-tri',
    name: 'Trang trí nail',
    description: 'Từ mắt mèo, tráng gương đến charm, nặn 3D – bạn tự phối theo gu, thợ vẽ theo yêu cầu.',
    techniques: ['Mắt mèo', 'Tráng gương', 'Ombre', 'French', 'Loang', 'Đính đá/charm', 'Nặn', 'Vẽ theo yêu cầu'],
    imageId: 'hong-caro-that-no',
  },
  {
    id: 'combo',
    name: 'Combo nail',
    description: 'Gói sẵn các bước chăm sóc và trang trí phổ biến, tiết kiệm thời gian mà vẫn xinh trọn vẹn.',
    techniques: ['Chăm sóc + sơn', 'Úp móng + trang trí', 'Nail + gội thư giãn'],
    imageId: 'french-do-caro-cham-bi',
  },
  {
    id: 'mi',
    name: 'Mi',
    description: 'Nối mi tự nhiên hoặc uốn mi cong vút, giúp đôi mắt có hồn mà không cần chuốt mascara mỗi sáng.',
    techniques: ['Nối mi', 'Uốn mi'],
    imageId: null,
    // TODO: xác nhận nguồn ảnh với khách (ảnh dev gửi trong other-services/, có thể là ảnh mạng) — thay ảnh thật của tiệm nếu có
    photo: { src: miNoiMi, alt: 'Cận cảnh mắt với hàng mi nối tự nhiên, cong đều' },
  },
  {
    id: 'goi',
    name: 'Gội & chăm sóc',
    description: 'Gội đầu thư giãn, rửa mặt và đắp mặt nạ dịu nhẹ – nghỉ ngơi trọn vẹn giữa tiết trời Đà Lạt.',
    techniques: ['Gội đầu', 'Rửa mặt', 'Đắp mặt nạ'],
    imageId: null,
    // TODO: xác nhận nguồn ảnh với khách (ảnh dev gửi trong other-services/, có thể là ảnh mạng) — thay ảnh thật của tiệm nếu có
    photo: { src: goiDauThuGian, alt: 'Khách nằm gội đầu thư giãn, tóc phủ bọt dầu gội' },
  },
]

/** Ảnh hiển thị cho một nhóm dịch vụ: ảnh mẫu nail trong bộ sưu tập, hoặc ảnh riêng (Mi, Gội) */
export function serviceImage(s: ServiceGroup): { src: StaticImageData; alt: string } | null {
  if (s.imageId) {
    const g = galleryImage(s.imageId)
    return { src: g.image, alt: `${s.name} – mẫu ${g.title.toLowerCase()}` }
  }
  return s.photo ?? null
}

/* ------------------------------------------------------------------ */
/* BẢNG GIÁ (giá thật theo menu của tiệm)                               */
/* ------------------------------------------------------------------ */

export type PriceItem = {
  name: string
  /** Giá (đồng). Có `priceMax` → khoảng giá "30.000 – 50.000đ" */
  price: number
  priceMax?: number
  /** "từ 150.000đ" | "+10.000đ" */
  prefix?: 'từ' | '+'
  /** "/ngón", "/màu" */
  unit?: string
  note?: string
}

export type PriceGroup = {
  id: 'nail' | 'trang-tri' | 'combo' | 'goi-mi'
  label: string
  intro: string
  /** Ảnh minh hoạ bên trái khi chọn tab (id trong data/gallery.ts); null = dùng `photos` */
  imageId: string | null
  /** Ảnh riêng (nhóm Gội & Mi) — hiện cạnh nhau, từ public/images/services/ */
  photos?: { src: StaticImageData; alt: string }[]
  /** Chú thích dưới ảnh khi dùng `photos` */
  caption?: string
  items: PriceItem[]
}

/** Bảng giá thật theo menu của tiệm (ảnh menu dev gửi 01/12/2026). Đơn vị trên menu là nghìn đồng. */
export const priceGroups: PriceGroup[] = [
  {
    id: 'nail',
    label: 'Nail',
    intro: 'Chăm sóc và làm nền móng',
    imageId: 'french-do-manh',
    items: [
      { name: 'Cắt da', price: 30000, priceMax: 50000 },
      { name: 'Phá gel, phá móng úp', price: 30000, priceMax: 50000 },
      { name: 'Úp móng', price: 120000 },
      { name: 'Tạo form + cứng móng tạo cầu', price: 80000 },
      { name: 'Tạo form + gel BIAB tạo cầu', price: 150000 },
      { name: 'Sơn gel, sơn thạch', price: 100000 },
      { name: 'Phối màu (mix)', price: 10000, prefix: '+', unit: '/màu' },
    ],
  },
  {
    id: 'trang-tri',
    label: 'Trang trí',
    intro: 'Tính theo từng ngón, cộng thêm trên nền sơn',
    imageId: 'mat-meo-nhu-vang-charm',
    items: [
      { name: 'Mắt mèo', price: 5000, priceMax: 15000, unit: '/ngón' },
      { name: 'Tráng gương', price: 10000, priceMax: 15000, unit: '/ngón' },
      { name: 'Ombre', price: 15000, unit: '/ngón' },
      { name: 'French', price: 10000, unit: '/ngón' },
      { name: 'Loang, ẩn', price: 15000, unit: '/ngón' },
      { name: 'Đính đá, charm', price: 5000, priceMax: 50000, unit: '/ngón' },
      { name: 'Nặn', price: 5000, priceMax: 50000, unit: '/ngón' },
      { name: 'Vẽ theo yêu cầu', price: 5000, priceMax: 70000, unit: '/ngón' },
    ],
  },
  {
    id: 'combo',
    label: 'Combo',
    intro: 'Gói trọn bộ các bước làm móng',
    imageId: 'french-do-hoa-trang',
    items: [
      { name: 'Combo cắt da + sơn gel, sơn thạch', price: 120000 },
      { name: 'Combo cắt da + úp móng + sơn gel, sơn thạch', price: 200000 },
      { name: 'Combo cắt da + tạo cầu + sơn gel, sơn thạch', price: 180000 },
    ],
  },
  {
    id: 'goi-mi',
    label: 'Gội & Mi',
    intro: 'Thư giãn và chăm sóc đôi mắt',
    imageId: null,
    // TODO: xác nhận nguồn ảnh với khách (ảnh dev gửi trong other-services/, có thể là ảnh mạng) — thay ảnh thật của tiệm nếu có
    photos: [
      { src: miNoiDayCong, alt: 'Cận cảnh mắt với hàng mi nối dày, cong đều' },
      { src: goiDauXaNuoc, alt: 'Khách nằm gội đầu, được xả nước và massage da đầu' },
    ],
    caption: 'Nối mi · Gội đầu thư giãn',
    items: [
      { name: 'Gội đầu', price: 80000 },
      { name: 'Rửa mặt', price: 30000 },
      { name: 'Đắp mặt nạ', price: 50000 },
      { name: 'Uốn mi', price: 180000 },
      { name: 'Nối mi', price: 200000, priceMax: 500000 },
    ],
  },
]

/** Nhóm bảng giá → dịch vụ được chọn sẵn trong form đặt lịch */
export const priceGroupToServices: Record<PriceGroup['id'], ServiceId[]> = {
  nail: ['nail'],
  'trang-tri': ['trang-tri'],
  combo: ['combo'],
  'goi-mi': ['goi', 'mi'],
}
