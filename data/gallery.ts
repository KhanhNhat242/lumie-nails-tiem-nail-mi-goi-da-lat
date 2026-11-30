import type { StaticImageData } from 'next/image'

/* Ảnh mẫu nail thật của tiệm (thư mục Drive khách gửi, đã nén + đổi tên ở public/images/gallery). */
import matMeoHongThachDinhDa from '@/public/images/gallery/mat-meo-hong-thach-dinh-da.jpg'
import doRuouKemNoCherry from '@/public/images/gallery/do-ruou-kem-no-cherry.jpg'
import matMeoHongAnhNgoc from '@/public/images/gallery/mat-meo-hong-anh-ngoc.jpg'
import matMeoNudeFrench from '@/public/images/gallery/mat-meo-nude-french.jpg'
import matMeoNhuVangCharm from '@/public/images/gallery/mat-meo-nhu-vang-charm.jpg'
import hongCaroThatNo from '@/public/images/gallery/hong-caro-that-no.jpg'
import nudeNoNgocTrai from '@/public/images/gallery/nude-no-ngoc-trai.jpg'
import frenchDoCaroChamBi from '@/public/images/gallery/french-do-caro-cham-bi.jpg'
import frenchDoHoaTrang from '@/public/images/gallery/french-do-hoa-trang.jpg'
import frenchDoManh from '@/public/images/gallery/french-do-manh.jpg'
import cherryDoTrangSua from '@/public/images/gallery/cherry-do-trang-sua.jpg'
import ombreHongBabyDinhDa from '@/public/images/gallery/ombre-hong-baby-dinh-da.jpg'
import nhuTrangHoaNan from '@/public/images/gallery/nhu-trang-hoa-nan.jpg'
import trangGuongNudeHoaNan from '@/public/images/gallery/trang-guong-nude-hoa-nan.jpg'
import trangNgocTraiDinhDa from '@/public/images/gallery/trang-ngoc-trai-dinh-da.jpg'
import trangGuongLoangXanhKhoi from '@/public/images/gallery/trang-guong-loang-xanh-khoi.jpg'
import trangGuongTimNgocTrai from '@/public/images/gallery/trang-guong-tim-ngoc-trai.jpg'
import timKhoiDinhDa from '@/public/images/gallery/tim-khoi-dinh-da.jpg'
import frenchTrangNoNan from '@/public/images/gallery/french-trang-no-nan.jpg'
import ombreNudeCharmVang from '@/public/images/gallery/ombre-nude-charm-vang.jpg'
import ombreHongNoHoaNan from '@/public/images/gallery/ombre-hong-no-hoa-nan.jpg'
import nudeVienChiVang from '@/public/images/gallery/nude-vien-chi-vang.jpg'
import hongNudeVeNo from '@/public/images/gallery/hong-nude-ve-no.jpg'
import trangNanSong3d from '@/public/images/gallery/trang-nan-song-3d.jpg'
import hongNudeCherry from '@/public/images/gallery/hong-nude-cherry.jpg'
import hongThachVeBuomDinhDa from '@/public/images/gallery/hong-thach-ve-buom-dinh-da.jpg'
import hongThachCherry3d from '@/public/images/gallery/hong-thach-cherry-3d.jpg'
import frenchTrangGuongBuomCharm from '@/public/images/gallery/french-trang-guong-buom-charm.jpg'
import ombreNhuHong from '@/public/images/gallery/ombre-nhu-hong.jpg'
import camLoangRan3d from '@/public/images/gallery/cam-loang-ran-3d.jpg'
import taoFormMongSua from '@/public/images/gallery/tao-form-mong-sua.jpg'
import taoFormFrenchXanhNgoc from '@/public/images/gallery/tao-form-french-xanh-ngoc.jpg'
import loangTimHong from '@/public/images/gallery/loang-tim-hong.jpg'
import loangXanhCamThachBuom from '@/public/images/gallery/loang-xanh-cam-thach-buom.jpg'
import hongGauBongNan3d from '@/public/images/gallery/hong-gau-bong-nan-3d.jpg'
import doRuouNoCherry from '@/public/images/gallery/do-ruou-no-cherry.jpg'
import frenchHongMaDaoTim from '@/public/images/gallery/french-hong-ma-dao-tim.jpg'
import frenchTrangHoaNan from '@/public/images/gallery/french-trang-hoa-nan.jpg'
import trangGuongHoaTrang from '@/public/images/gallery/trang-guong-hoa-trang.jpg'

/** Danh sách tag lọc cố định (rule R2) — thứ tự = thứ tự chip hiển thị */
export const GALLERY_TAGS = [
  { id: 'mat-meo', label: 'Mắt mèo' },
  { id: 'trang-guong', label: 'Tráng gương' },
  { id: 'charm', label: 'Charm' },
  { id: 'ombre', label: 'Ombre' },
  { id: 'french', label: 'French' },
  { id: 'loang', label: 'Loang' },
  { id: 'banh-keo', label: 'Bánh kẹo' },
  { id: 've-nan', label: 'Vẽ/Nặn' },
] as const

export type GalleryTag = (typeof GALLERY_TAGS)[number]['id']

export type GalleryItem = {
  id: string
  title: string
  image: StaticImageData
  tags: GalleryTag[]
  /**
   * Ảnh có chèn chữ ký "Thu Phuong / TeePyy Nail Salon".
   * TODO: hỏi khách giữ chữ ký hay gửi ảnh gốc chưa chèn chữ từ Drive.
   */
  signed?: boolean
}

export const gallery: GalleryItem[] = [
  { id: 'mat-meo-hong-thach-dinh-da', title: 'Mắt mèo hồng thạch đính đá', image: matMeoHongThachDinhDa, tags: ['mat-meo', 'charm'] },
  { id: 'do-ruou-kem-no-cherry', title: 'Đỏ rượu – trắng kem vẽ nơ, cherry', image: doRuouKemNoCherry, tags: ['banh-keo', 'french', 've-nan'] },
  { id: 'mat-meo-hong-anh-ngoc', title: 'Mắt mèo hồng ánh ngọc', image: matMeoHongAnhNgoc, tags: ['mat-meo', 'ombre'] },
  { id: 'hong-caro-that-no', title: 'Hồng caro thắt nơ', image: hongCaroThatNo, tags: ['banh-keo', 've-nan'] },
  { id: 'trang-guong-nude-hoa-nan', title: 'Tráng gương nude hoa nặn', image: trangGuongNudeHoaNan, tags: ['trang-guong', 've-nan'] },
  { id: 'french-do-caro-cham-bi', title: 'French đỏ caro chấm bi', image: frenchDoCaroChamBi, tags: ['french', 'banh-keo'] },
  { id: 'mat-meo-nhu-vang-charm', title: 'Mắt mèo nhũ vàng, charm vàng', image: matMeoNhuVangCharm, tags: ['mat-meo', 'charm'] },
  { id: 'nude-no-ngoc-trai', title: 'Nude đính nơ ngọc trai', image: nudeNoNgocTrai, tags: ['charm', 'banh-keo'] },
  { id: 'trang-guong-loang-xanh-khoi', title: 'Tráng gương loang xanh khói', image: trangGuongLoangXanhKhoi, tags: ['trang-guong', 'loang'] },
  { id: 'cherry-do-trang-sua', title: 'Cherry đỏ – trắng sữa vẽ nơ', image: cherryDoTrangSua, tags: ['banh-keo', 've-nan'] },
  { id: 'ombre-hong-baby-dinh-da', title: 'Ombre hồng baby đính đá', image: ombreHongBabyDinhDa, tags: ['ombre', 'charm'] },
  { id: 'mat-meo-nude-french', title: 'Mắt mèo nude viền French', image: matMeoNudeFrench, tags: ['mat-meo', 'french'] },
  { id: 'nhu-trang-hoa-nan', title: 'Nhũ trắng hoa nặn 3D', image: nhuTrangHoaNan, tags: ['trang-guong', 've-nan'] },
  { id: 'french-do-hoa-trang', title: 'French đỏ hoa trắng', image: frenchDoHoaTrang, tags: ['french', 'banh-keo'] },
  { id: 'trang-guong-tim-ngoc-trai', title: 'Tráng gương tim ngọc trai', image: trangGuongTimNgocTrai, tags: ['trang-guong', 'charm'] },
  { id: 'ombre-hong-no-hoa-nan', title: 'Ombre hồng nơ & hoa nặn', image: ombreHongNoHoaNan, tags: ['ombre', 've-nan'] },
  { id: 'trang-ngoc-trai-dinh-da', title: 'Trắng ngọc trai đính đá', image: trangNgocTraiDinhDa, tags: ['trang-guong', 'charm'] },
  { id: 'hong-nude-ve-no', title: 'Hồng nude vẽ nơ', image: hongNudeVeNo, tags: ['ve-nan', 'banh-keo'] },
  { id: 'french-do-manh', title: 'French đỏ viền mảnh', image: frenchDoManh, tags: ['french'] },
  { id: 'tim-khoi-dinh-da', title: 'Tím khói đính đá', image: timKhoiDinhDa, tags: ['charm'] },
  { id: 'french-trang-no-nan', title: 'French trắng nơ nặn', image: frenchTrangNoNan, tags: ['french', 've-nan'] },
  { id: 'ombre-nude-charm-vang', title: 'Ombre nude charm vàng', image: ombreNudeCharmVang, tags: ['ombre', 'charm'] },
  { id: 'hong-nude-cherry', title: 'Hồng nude cherry', image: hongNudeCherry, tags: ['banh-keo'] },
  { id: 'nude-vien-chi-vang', title: 'Nude viền chỉ vàng', image: nudeVienChiVang, tags: ['charm', 'french'] },
  { id: 'trang-nan-song-3d', title: 'Trắng nặn sóng 3D', image: trangNanSong3d, tags: ['ve-nan'] },
  { id: 'hong-thach-ve-buom-dinh-da', title: 'Hồng thạch vẽ bướm đính đá', image: hongThachVeBuomDinhDa, tags: ['ve-nan', 'charm'] },
  { id: 'hong-thach-cherry-3d', title: 'Hồng thạch cherry 3D', image: hongThachCherry3d, tags: ['banh-keo', 've-nan'], signed: true },
  { id: 'french-trang-guong-buom-charm', title: 'French tráng gương, bướm charm bạc', image: frenchTrangGuongBuomCharm, tags: ['charm', 'trang-guong', 'french'], signed: true },
  { id: 'ombre-nhu-hong', title: 'Ombre nhũ hồng', image: ombreNhuHong, tags: ['ombre', 'trang-guong'], signed: true },
  { id: 'cam-loang-ran-3d', title: 'Cam loang rắn 3D', image: camLoangRan3d, tags: ['ve-nan', 'loang'], signed: true },
  { id: 'loang-tim-hong', title: 'Loang tím hồng', image: loangTimHong, tags: ['loang'], signed: true },
  { id: 'loang-xanh-cam-thach-buom', title: 'Loang xanh cẩm thạch, bướm charm', image: loangXanhCamThachBuom, tags: ['loang', 'charm'], signed: true },
  { id: 'tao-form-mong-sua', title: 'Tạo form móng trắng sữa', image: taoFormMongSua, tags: ['ombre'], signed: true },
  { id: 'tao-form-french-xanh-ngoc', title: 'Tạo form French xanh ngọc', image: taoFormFrenchXanhNgoc, tags: ['french', 'ombre'], signed: true },
  { id: 'hong-gau-bong-nan-3d', title: 'Hồng gấu bông nặn 3D', image: hongGauBongNan3d, tags: ['banh-keo', 've-nan'], signed: true },
  { id: 'do-ruou-no-cherry', title: 'Đỏ rượu nơ & cherry', image: doRuouNoCherry, tags: ['banh-keo', 've-nan'], signed: true },
  { id: 'french-hong-ma-dao-tim', title: 'French hồng má đào, tim xinh', image: frenchHongMaDaoTim, tags: ['french', 'banh-keo'], signed: true },
  { id: 'french-trang-hoa-nan', title: 'French trắng hoa nặn', image: frenchTrangHoaNan, tags: ['french', 've-nan'], signed: true },
  { id: 'trang-guong-hoa-trang', title: 'Tráng gương hoa trắng', image: trangGuongHoaTrang, tags: ['trang-guong', 've-nan'], signed: true },
]

/** Tra ảnh theo id — dùng cho Hero, Giới thiệu, Dịch vụ (không import ảnh lẻ ở component) */
export function galleryImage(id: string): GalleryItem {
  const item = gallery.find((g) => g.id === id)
  if (!item) throw new Error(`Không tìm thấy ảnh gallery: ${id}`)
  return item
}
