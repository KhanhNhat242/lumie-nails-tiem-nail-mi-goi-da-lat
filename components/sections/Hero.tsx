import { site } from '@/data/site'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon, CalendarIcon } from '@/components/ui/Icons'
import HeroCanvas from '@/components/sections/HeroCanvas'

/**
 * Section 1 – Hero (#trang-chu) · nền paper · vừa khít 1 màn hình.
 * Bố cục kiểu "interface grid": hàng trên (định vị | địa chỉ), tiêu đề lớn ở giữa,
 * hàng dưới (đoạn dẫn | nút). Phía sau là "mặt bàn" ảnh banner nghiêng 3D (HeroCanvas).
 *
 * Tiêu đề dùng text-paper + mix-blend-difference: trên nền trắng hiện thành đen,
 * đè lên ảnh tối thì hiện thành sáng → luôn đọc được. Section `isolate` để blend
 * chỉ tính trong hero; khung `.container-lumie` KHÔNG được tạo stacking context (không z-index).
 */
export default function Hero() {
  return (
    <section
      id="trang-chu"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-paper lg:h-svh lg:min-h-[40rem]"
    >
      <div className="container-lumie relative grid flex-1 grid-rows-[auto_auto_minmax(11rem,1fr)_auto] gap-y-6 pt-22 pb-10 sm:pt-28 lg:grid-rows-[auto_1fr_auto] lg:gap-y-0 lg:pt-28 lg:pb-14">
        {/* Ảnh nghiêng: mobile nằm trong luồng (hàng 3), desktop phủ giữa khung, sau chữ */}
        <div
          data-reveal="blur"
          style={rd(200)}
          className="row-start-3 flex items-center justify-center lg:absolute lg:inset-x-0 lg:top-[14%] lg:bottom-[18%] lg:row-start-auto lg:justify-end lg:pr-[2%]"
        >
          <div className="w-full sm:w-[88%] lg:w-[min(50vw,86svh,56rem)]">
            <HeroCanvas />
          </div>
        </div>

        {/* ---------- Hàng trên ---------- */}
        <div className="row-start-1 flex items-start justify-between gap-6 text-xs font-medium text-ink/70">
          <p
            data-reveal="up"
            className="flex items-center gap-3 text-[0.6875rem] tracking-[0.06em] uppercase sm:text-xs sm:tracking-[0.16em]"
          >
            <span aria-hidden className="hidden h-px w-8 bg-ink/40 sm:block" />
            <span className="whitespace-nowrap">{site.tagline}</span>
          </p>
          <p data-reveal="up" style={rd(80)} className="hidden text-right leading-relaxed sm:block">
            <a
              href={site.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline"
            >
              {site.address.short.replace(/ /g, ' ')}
            </a>
            <br />
            <span className="whitespace-nowrap">{site.walkIn}</span>
          </p>
        </div>

        {/* ---------- Tiêu đề lớn ---------- */}
        <h1
          data-reveal="up"
          style={rd(120)}
          className="row-start-2 font-serif text-[2.5rem] leading-[1.06] font-medium tracking-[-0.02em] text-paper mix-blend-difference sm:text-[3.6rem] lg:self-center lg:text-[clamp(3.75rem,6.2vw,6.5rem)]"
        >
          {'Nails xinh, tự tin '}
          <br className="hidden lg:block" />
          {'và '}
          <em className="italic">{'toả sáng'}</em>
          <br className="hidden lg:block" />
          {' giữa lòng Đà Lạt'}
        </h1>

        {/* ---------- Hàng dưới ---------- */}
        {/*
          Không gắn data-reveal: hàng này nằm sát đáy màn hình đầu, trong vùng -8% mà
          RevealObserver bỏ qua → sẽ không bao giờ hiện. Mobile chừa lề phải cho cụm nút nổi.
        */}
        <div className="row-start-4 flex flex-col gap-5 pr-14 sm:pr-0 lg:row-start-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <p className="measure text-[0.95rem] leading-relaxed text-muted sm:text-[1.05rem]">
              {nw(
                'Nail, mi, gội trong một không gian riêng tư tại 26 Lý Tự Trọng. Chăm sóc tỉ mỉ, mẫu bắt trend, bạn tự phối theo gu mình.',
              )}
            </p>
            <p className="mt-2 text-[0.85rem] font-medium whitespace-nowrap text-ink sm:hidden">{site.walkIn}</p>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-3 sm:flex">
            <a href="#dat-lich" className={buttonClass('primary', 'md', 'sm:h-13 sm:px-7 sm:text-[0.95rem]')}>
              <CalendarIcon className="hidden h-4 w-4 sm:block" />
              <span className="sm:hidden">Đặt lịch</span>
              <span className="hidden sm:inline">Đặt lịch ngay</span>
            </a>
            <a
              href="#bo-suu-tap"
              className={buttonClass('outline', 'md', 'group sm:h-13 sm:px-7 sm:text-[0.95rem]')}
            >
              <span className="sm:hidden">Xem mẫu</span>
              <span className="hidden sm:inline">Xem mẫu nail</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
