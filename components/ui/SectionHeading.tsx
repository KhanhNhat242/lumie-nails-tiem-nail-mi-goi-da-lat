import { nw } from '@/lib/typography'

type Props = {
  title: string
  lead?: string
  /**
   * left  – tiêu đề + đoạn dẫn xếp dọc, căn trái (dùng trong cột hẹp)
   * split – desktop: tiêu đề trái (7/12), đoạn dẫn phải (5/12) căn đáy — kiểu editorial
   * center – tiêu đề + đoạn dẫn căn giữa khung
   * center-lg – mobile căn trái, desktop (lg) căn giữa
   */
  align?: 'left' | 'split' | 'center' | 'center-lg'
  tone?: 'dark' | 'light'
  className?: string
}

/**
 * Tiêu đề section chuẩn (REQUIREMENTS 13.2): cách nội dung 28–32px mobile · 40–48px desktop.
 * Không eyebrow lặp lại tiêu đề, không hoạ tiết kèm, không chữ nghiêng mặc định (chống AI slop – CLAUDE.md R14).
 */
export default function SectionHeading({ title, lead, align = 'split', tone = 'dark', className = '' }: Props) {
  const light = tone === 'light'
  const split = align === 'split'
  const center = align === 'center'
  const centerLg = align === 'center-lg'

  return (
    <div
      data-reveal="up"
      className={`mb-8 lg:mb-12 ${split ? 'lg:grid lg:grid-cols-12 lg:items-end lg:gap-10' : ''} ${
        center ? 'text-center' : centerLg ? 'lg:text-center' : ''
      } ${className}`}
    >
      <h2
        className={`font-serif text-[2rem] leading-[1.12] font-medium tracking-[-0.01em] sm:text-[2.5rem] lg:text-[2.75rem] ${
          light ? 'text-paper' : 'text-ink'
        } ${split ? 'max-w-[40rem] lg:col-span-7' : 'max-w-[36rem]'} ${center ? 'mx-auto' : centerLg ? 'lg:mx-auto' : ''}`}
      >
        {nw(title)}
      </h2>
      {lead ? (
        <p
          className={`measure mt-4 text-[0.95rem] leading-relaxed sm:text-base ${light ? 'text-paper/75' : 'text-muted'} ${
            split ? 'lg:col-span-5 lg:mt-0 lg:pb-1.5' : ''
          } ${center ? 'mx-auto' : centerLg ? 'lg:mx-auto' : ''}`}
        >
          {nw(lead)}
        </p>
      ) : null}
    </div>
  )
}
