import Image from 'next/image'
import { site } from '@/data/site'
import { galleryImage } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon, CalendarIcon } from '@/components/ui/Icons'
import { LeafBranch, WavyRing } from '@/components/ui/Deco'

/**
 * Section 1 – Hero (#trang-chu) · nền paper · vừa khít 1 màn hình.
 * Desktop chia 5:7: chữ bên trái, cụm ảnh bất đối xứng bên phải.
 * Cụm ảnh nằm trong một "sân khấu" tỉ lệ cố định 10:9, co giãn theo container query
 * → bố cục giữ nguyên trên mọi kích thước (mobile, laptop thấp, màn 2K/4K).
 */
export default function Hero() {
  const main = galleryImage('mat-meo-hong-thach-dinh-da')
  const sub = galleryImage('do-ruou-kem-no-cherry')

  return (
    <section
      id="trang-chu"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-paper lg:h-svh lg:min-h-[40rem]"
    >
      {/* Nền: một mảng kem tròn duy nhất làm "sân khấu" cho ảnh */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-48 h-[40rem] w-[40rem] rounded-full bg-cream lg:-top-[12%] lg:-right-[8%] lg:h-[118%] lg:w-auto lg:aspect-square" />
      </div>

      <div className="container-lumie flex flex-1 flex-col gap-7 pt-22 pb-14 sm:pt-28 lg:grid lg:grid-cols-12 lg:gap-10 lg:pt-28 lg:pb-22">
        {/* ---------- Cột chữ (5/12) ---------- */}
        <div className="flex flex-col justify-center lg:col-span-5">
          {/* Định vị thương hiệu: dòng chữ mảnh kèm vạch kẻ — không pill, không icon */}
          <p
            data-reveal="up"
            className="mb-5 flex items-center gap-3 text-[0.6875rem] font-medium tracking-[0.06em] text-ink/70 uppercase sm:mb-7 sm:text-xs sm:tracking-[0.16em]"
          >
            <span aria-hidden className="hidden h-px w-8 bg-ink/40 sm:block" />
            <span className="whitespace-nowrap">{site.tagline}</span>
          </p>

          <h1
            data-reveal="up"
            style={rd(80)}
            className="font-serif text-[2.35rem] leading-[1.08] font-medium tracking-[-0.02em] text-ink sm:text-[3.2rem] lg:text-[3.35rem] xl:text-[3.9rem]"
          >
            {'Nails xinh, tự tin '}
            <br className="hidden sm:block" />
            {'và '}
            <em className="relative italic">
              {'toả sáng'}
              <svg
                aria-hidden
                viewBox="0 0 200 14"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-blush-deep"
                fill="none"
              >
                <path d="M3 9c40-6 90-8 194-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </em>
            {' giữa lòng Đà Lạt'}
          </h1>

          <p
            data-reveal="up"
            style={rd(160)}
            className="measure mt-5 text-[0.95rem] leading-relaxed text-muted sm:mt-6 sm:text-[1.05rem]"
          >
            {nw(
              'Nail, mi, gội trong một không gian riêng tư tại 26 Lý Tự Trọng. Chăm sóc tỉ mỉ, mẫu bắt trend, bạn tự phối theo gu mình.',
            )}
          </p>

          <div data-reveal="up" style={rd(240)} className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap">
            <a href="#dat-lich" className={buttonClass('primary', 'md', 'sm:h-13 sm:px-7 sm:text-[0.95rem]')}>
              <CalendarIcon className="hidden h-4 w-4 sm:block" />
              Đặt lịch ngay
            </a>
            <a href="#bo-suu-tap" className={buttonClass('outline', 'md', 'group sm:h-13 sm:px-7 sm:text-[0.95rem]')}>
              Xem mẫu nail
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div
            data-reveal="up"
            style={rd(320)}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85rem] text-muted sm:mt-7"
          >
            <span className="font-medium text-ink">{site.walkIn}</span>
            <span className="hidden h-3 w-px bg-ink/20 sm:block" />
            <span className="hidden sm:inline">{site.slogan}</span>
          </div>
        </div>

        {/* ---------- Cột ảnh (7/12) ---------- */}
        {/*
          Mobile/tablet: sân khấu rộng theo phần chiều cao màn hình còn lại sau khối chữ (~33rem)
          Desktop: container query theo đúng ô lưới → lớn nhất có thể mà không tràn
        */}
        <div className="relative flex flex-1 items-center justify-center lg:col-span-7 lg:[container-type:size]">
          {/* Sân khấu tỉ lệ 10:9 */}
          <div className="relative aspect-[10/9] w-[min(100%,max(16rem,calc((100svh-33rem)*1.11)))] lg:w-[min(100cqw,111cqh)]">
            {/* Khung lượn sóng như viền logo */}
            <WavyRing className="absolute top-[1%] right-[3%] h-[98%] w-auto text-ink/15" strokeWidth={1.1} />

            {/* Ảnh vòm chính */}
            <figure
              data-reveal="blur"
              style={rd(120)}
              className="absolute top-[3%] right-[9%] h-[88%] w-[52%] overflow-hidden rounded-t-full rounded-b-[2rem] border-[5px] border-paper bg-cream shadow-soft-lg lg:border-[6px]"
            >
              <Image
                src={main.image}
                alt={`Mẫu nail ${main.title.toLowerCase()} tại ${site.name}`}
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 30vw, 55vw"
                className="object-cover object-[50%_35%]"
              />
              <figcaption className="absolute right-4 bottom-4 hidden max-w-[80%] truncate rounded-full bg-paper px-3.5 py-1.5 text-xs font-medium text-ink sm:block">
                {main.title}
              </figcaption>
            </figure>

            {/* Thẻ polaroid phụ xếp lệch góc dưới */}
            <figure
              data-reveal="left"
              style={rd(360)}
              className="absolute bottom-[3%] left-[2%] w-[45%] rotate-[-5deg] rounded-2xl bg-paper p-[1.4%] pb-[2.2%] shadow-soft-lg"
            >
              <div className="relative aspect-[5/4] overflow-hidden rounded-xl">
                <Image
                  src={sub.image}
                  alt={`Mẫu nail ${sub.title.toLowerCase()}`}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 24vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-1.5 hidden px-1 text-center text-xs text-muted sm:block">
                {nw('Nơ & cherry – style bánh kẹo')}
              </figcaption>
            </figure>

            {/* Nhánh lá trích từ góc logo — hoạ tiết duy nhất */}
            <LeafBranch className="absolute top-0 right-0 h-[20%] w-auto text-ink/70" strokeWidth={1.3} />
          </div>
        </div>
      </div>
    </section>
  )
}
