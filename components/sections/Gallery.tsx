import SectionHeading from '@/components/ui/SectionHeading'
import StarDivider from '@/components/ui/StarDivider'
import GalleryGrid from '@/components/sections/GalleryGrid'

/** Section 5 – Bộ sưu tập mẫu nail (#bo-suu-tap) · nền paper (F2) */
export default function Gallery() {
  return (
    <section id="bo-suu-tap" className="relative bg-paper py-18 lg:py-28">
      <StarDivider bg="paper" />
      <div className="container-lumie">
        <SectionHeading align="center" title="Mẫu nail để bạn chọn theo kiểu" />
        <GalleryGrid />
      </div>
    </section>
  )
}
