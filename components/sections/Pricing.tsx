import Image from 'next/image'
import { site } from '@/data/site'
import { galleryImage } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import PricingTabs from '@/components/sections/PricingTabs'
import { ArrowUpRightIcon } from '@/components/ui/Icons'

/** Section 4 – Bảng giá theo nhóm (#bang-gia) · nền cream */
export default function Pricing() {
  const photo = galleryImage('mat-meo-nhu-vang-charm')

  return (
    <section id="bang-gia" className="relative bg-cream py-16 lg:py-26">
      <div className="container-lumie grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Cột trái: tiêu đề + ảnh + cách hỏi giá mẫu riêng */}
        <div className="flex flex-col lg:col-span-5">
          <SectionHeading
            align="left"
            title="Bảng giá tham khảo theo từng nhóm"
            lead="Giá dưới đây cho mẫu cơ bản. Mẫu vẽ, đính đá hay nặn 3D theo yêu cầu sẽ được báo giá trực tiếp."
            className="lg:mb-8"
          />

          <figure data-reveal="up" style={rd(120)} className="hidden flex-1 lg:flex lg:flex-col">
            <div className="relative min-h-[15rem] flex-1 overflow-hidden rounded-2xl">
              <Image
                src={photo.image}
                alt={`Mẫu nail ${photo.title.toLowerCase()}`}
                fill
                placeholder="blur"
                sizes="36vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{photo.title}</figcaption>
          </figure>

          <p data-reveal="up" style={rd(180)} className="mt-6 text-[0.95rem] leading-relaxed text-ink">
            {nw('Có mẫu riêng? Gửi ảnh qua Zalo để Lumie báo giá trước khi đặt lịch.')}{' '}
            <a
              href={site.links.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium whitespace-nowrap underline decoration-ink/30 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
            >
              Nhắn Zalo
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </p>
        </div>

        {/* Cột phải: tab bảng giá */}
        <div data-reveal="up" style={rd(80)} className="lg:col-span-7">
          <PricingTabs />
        </div>
      </div>
    </section>
  )
}
