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
  /** id ảnh trong data/gallery.ts; null = dùng minh hoạ nét vẽ (chưa có ảnh thật) */
  imageId: string | null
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
    // TODO: ảnh mi thật từ khách — đang dùng minh hoạ nét vẽ
    imageId: null,
  },
  {
    id: 'goi',
    name: 'Gội & chăm sóc',
    description: 'Gội đầu thư giãn, rửa mặt và đắp mặt nạ dịu nhẹ – nghỉ ngơi trọn vẹn giữa tiết trời Đà Lạt.',
    techniques: ['Gội đầu', 'Rửa mặt', 'Đắp mặt nạ'],
    // TODO: ảnh gội đầu thật từ khách — đang dùng minh hoạ nét vẽ
    imageId: null,
  },
]

/* ------------------------------------------------------------------ */
/* BẢNG GIÁ                                                             */
/* TODO: giá thật từ khách — toàn bộ giá dưới đây là GIÁ THAM KHẢO.      */
/* ------------------------------------------------------------------ */

export type PriceItem = {
  name: string
  price: number
  /** "từ 150.000đ" | "+50.000đ" */
  prefix?: 'từ' | '+'
  /** "/ngón" */
  unit?: string
  note?: string
}

export type PriceGroup = {
  id: 'nail' | 'trang-tri' | 'combo' | 'goi-mi'
  label: string
  intro: string
  /** Ảnh minh hoạ bên trái khi chọn tab (id trong data/gallery.ts); null = minh hoạ nét vẽ (chưa có ảnh thật) */
  imageId: string | null
  items: PriceItem[]
}

export const priceGroups: PriceGroup[] = [
  {
    id: 'nail',
    label: 'Nail',
    intro: 'Chăm sóc và làm nền móng',
    imageId: 'french-do-manh',
    items: [
      { name: 'Cắt da', price: 30000 }, // TODO: giá thật từ khách
      { name: 'Sơn gel trơn', price: 100000 }, // TODO: giá thật từ khách
      { name: 'Sơn thạch', price: 120000 }, // TODO: giá thật từ khách
      { name: 'Úp móng', price: 150000, prefix: 'từ' }, // TODO: giá thật từ khách
      { name: 'Tạo form gel BIAB', price: 200000, prefix: 'từ' }, // TODO: giá thật từ khách
    ],
  },
  {
    id: 'trang-tri',
    label: 'Trang trí',
    intro: 'Cộng thêm trên nền sơn',
    imageId: 'mat-meo-nhu-vang-charm',
    items: [
      { name: 'Mắt mèo', price: 50000, prefix: '+' }, // TODO: giá thật từ khách
      { name: 'Tráng gương', price: 50000, prefix: '+' }, // TODO: giá thật từ khách
      { name: 'Ombre / Loang', price: 50000, prefix: '+' }, // TODO: giá thật từ khách
      { name: 'French', price: 40000, prefix: '+' }, // TODO: giá thật từ khách
      { name: 'Đính đá / charm', price: 10000, prefix: 'từ', unit: '/ngón' }, // TODO: giá thật từ khách
      { name: 'Nặn 3D / vẽ theo yêu cầu', price: 20000, prefix: 'từ', unit: '/ngón' }, // TODO: giá thật từ khách
    ],
  },
  {
    id: 'combo',
    label: 'Combo',
    intro: 'Gói gợi ý – trọn bộ tiết kiệm',
    imageId: 'french-do-hoa-trang',
    // TODO: chi tiết combo thật từ khách (phiếu chưa ghi)
    items: [
      { name: 'Cắt da + sơn gel trơn', price: 120000 },
      { name: 'Cắt da + sơn thạch + mắt mèo', price: 190000 },
      { name: 'Úp móng + sơn + trang trí nhẹ', price: 250000, prefix: 'từ' },
      { name: 'Nail cơ bản + gội thư giãn', price: 170000 },
    ],
  },
  {
    id: 'goi-mi',
    label: 'Gội & Mi',
    intro: 'Thư giãn và chăm sóc đôi mắt',
    // TODO: ảnh gội / mi thật từ khách — đang dùng minh hoạ nét vẽ
    imageId: null,
    items: [
      { name: 'Nối mi', price: 150000, prefix: 'từ' }, // TODO: giá thật từ khách
      { name: 'Uốn mi', price: 120000 }, // TODO: giá thật từ khách
      { name: 'Gội đầu thư giãn', price: 60000 }, // TODO: giá thật từ khách
      { name: 'Rửa mặt', price: 50000 }, // TODO: giá thật từ khách
      { name: 'Đắp mặt nạ', price: 40000 }, // TODO: giá thật từ khách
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
