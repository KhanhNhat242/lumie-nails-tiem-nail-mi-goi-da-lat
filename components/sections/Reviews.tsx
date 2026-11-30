import { site } from '@/data/site'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import { ButtonLink } from '@/components/ui/Button'
import { ArrowUpRightIcon, FacebookIcon } from '@/components/ui/Icons'

/**
 * Section 6 – Đánh giá (#danh-gia) · khối nền ink bo góc lớn.
 * CHỈ số liệu gốc trên Fanpage — không review bịa, không avatar, không count-up (rule R3).
 * Nền ngoài chia đôi paper/cream để nối mượt Gallery (paper) → Booking (cream).
 */
export default function Reviews() {
  const { recommendPercent, reviewCount } = site.rating

  return (
    <section
      id="danh-gia"
      className="relative bg-[linear-gradient(to_bottom,var(--paper)_50%,var(--cream)_50%)] px-3 sm:px-5 lg:px-8"
    >
      <div
        data-reveal="up"
        className="mx-auto max-w-[96rem] rounded-[2rem] bg-ink py-14 text-paper lg:rounded-[2.5rem] lg:py-22"
      >
        <div className="container-lumie grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Con số gốc */}
          <div className="lg:col-span-5" data-reveal="up" style={rd(100)}>
            <p className="font-serif text-[5.5rem] leading-none font-medium tracking-[-0.03em] text-blush sm:text-[7rem] lg:text-[8.5rem]">
              {recommendPercent}%
            </p>
            <p className="mt-4 text-base text-paper/80">
              {nw(`khách đánh giá đề xuất ${site.name} – trên ${reviewCount} đánh giá tại Fanpage`)}
            </p>
          </div>

          {/* Lời dẫn + nút xem bản gốc */}
          <div
            data-reveal="up"
            style={rd(200)}
            className="border-t border-paper/15 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"
          >
            <h2 className="max-w-[34rem] font-serif text-[2rem] leading-[1.12] font-medium sm:text-[2.5rem] lg:text-[2.75rem]">
              {nw('Đánh giá thật từ Fanpage của tiệm')}
            </h2>
            <p className="measure mt-5 text-[0.95rem] leading-relaxed text-paper/75 sm:text-base">
              {nw(
                'Lumie không chép lại hay chọn lọc bình luận ở đây. Bạn có thể đọc nguyên văn từng đánh giá của khách ngay trên Facebook.',
              )}
            </p>
            <div className="mt-8">
              <ButtonLink href={site.links.facebookReviews} variant="light" size="lg">
                <FacebookIcon className="h-4 w-4" />
                <span className="sm:hidden">Xem trên Facebook</span>
                <span className="hidden sm:inline">Xem đánh giá trên Facebook</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
