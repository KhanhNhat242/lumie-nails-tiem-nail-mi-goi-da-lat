import { site } from '@/data/site'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import PricingTabs from '@/components/sections/PricingTabs'
import { ArrowUpRightIcon } from '@/components/ui/Icons'

/**
 * Section 4 – Bảng giá theo nhóm (#bang-gia) · nền cream
 * Trái: tiêu đề + ảnh của nhóm đang chọn · Phải: tab + danh sách giá (PricingTabs dựng cả 2 cột vì dùng chung trạng thái tab).
 */
export default function Pricing() {
  return (
    <section id="bang-gia" className="relative bg-cream py-16 lg:py-26">
      <div className="container-lumie">
        <PricingTabs
          heading={
            <SectionHeading
              align="left"
              title="Bảng giá tham khảo theo từng nhóm"
              lead="Giá dưới đây cho mẫu cơ bản. Mẫu vẽ, đính đá hay nặn 3D theo yêu cầu sẽ được báo giá trực tiếp."
            />
          }
          aside={
            <p data-reveal="up" style={rd(180)} className="text-[0.95rem] leading-relaxed text-ink">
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
          }
        />
      </div>
    </section>
  )
}
