import SectionHeading from '@/components/ui/SectionHeading'
import AboutWhyUs from '@/components/sections/AboutWhyUs'

/**
 * Section 2 – Giới thiệu & 5 USP (#gioi-thieu) · nền cream
 * Cụm ảnh so le (trái) + danh sách USP (phải); chọn USP → ảnh tương ứng hiện màu gốc.
 */
export default function About() {
  return (
    <section id="gioi-thieu" className="relative bg-cream py-16 lg:py-26">
      <div className="container-lumie">
        <SectionHeading
          title={'Vì sao các nàng Đà Lạt chọn Lumie'}
          lead="Một tiệm nhỏ ở 26 Lý Tự Trọng: làm nail, mi và gội trong không gian riêng, không vội vàng."
        />
        <AboutWhyUs />
      </div>
    </section>
  )
}
