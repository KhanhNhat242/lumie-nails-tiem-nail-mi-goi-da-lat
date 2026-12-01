import HeroArchPhoto from '@/components/sections/HeroArchPhoto'
import { galleryImage } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon, CalendarIcon } from '@/components/ui/Icons'
import { LeafBranch } from '@/components/ui/Deco'
import TextRoll from '@/components/ui/TextRoll'
import ShinyText from '@/components/ui/ShinyText'

/** Khung vòm: nửa trên là bán nguyệt (bán kính = ½ bề rộng), đáy bo mềm. Tỉ lệ 5:7 → 35.7% chiều cao */
const ARCH_RADIUS = 'rounded-[50%_50%_1rem_1rem/35.7%_35.7%_1rem_1rem]'

/**
 * Section 1 – Hero (#trang-chu) · nền paper · vừa khít 1 màn hình.
 * Bố cục "khung vòm": hàng nhãn nhỏ ở trên · ảnh nail trong khung vòm (khối blush lệch phía sau,
 * tagline chạy cong theo đỉnh vòm) · tiêu đề + đoạn dẫn + nút bên phải · chữ "Lumie.nails" cỡ lớn
 * bị cắt ở đáy, đè lên chân vòm. Hoạ tiết: nhánh lá nét đen (từ logo), tĩnh.
 *
 * Chiều cao vòm là biến `--arch-h` (theo svh) để cả cụm luôn vừa 1 màn hình.
 * Desktop: cao bằng màn hình nhưng tối đa 56rem — màn hình lớn/cao không bị khoảng trống thừa (yêu cầu dev 01/12/2026).
 */
export default function Hero() {
  const photo = galleryImage('mat-meo-hong-thach-dinh-da')

  return (
    <section
      id="trang-chu"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-paper lg:h-svh lg:max-h-[56rem] lg:min-h-[40rem]"
    >
      {/* Nhánh lá góc phải trên (desktop) */}
      <LeafBranch
        aria-hidden
        className="pointer-events-none absolute top-[14%] right-[3%] hidden w-[clamp(4rem,7vw,7rem)] rotate-[200deg] text-ink lg:block deco-float"
        style={{ animationDelay: '-2.6s' }}
      />

      <div className="container-lumie relative flex flex-1 flex-col pt-19 pb-[16vw] sm:pt-26 lg:pt-26 lg:pb-26">
        {/* ---------- Thân: vòm ảnh | nội dung ---------- */}
        <div className="grid flex-1 grid-cols-1 content-center gap-y-5 pt-2 [--arch-h:clamp(9rem,24svh,17rem)] sm:gap-y-6 sm:pt-4 sm:[--arch-h:38svh] lg:grid-cols-[auto_minmax(0,1fr)] lg:content-stretch lg:gap-x-[clamp(3rem,6vw,7rem)] lg:pt-0 lg:[--arch-h:min(58svh,42rem)]">
          {/* Cụm vòm — chừa phía trên ~15% chiều cao cho dòng chữ cong */}
          <div
            data-reveal="blur"
            style={rd(150)}
            className="relative mx-auto mt-[calc(var(--arch-h)*0.15)] aspect-[5/7] h-(--arch-h) lg:mx-0 lg:mt-0 lg:ml-[clamp(3rem,7vw,7rem)] lg:self-center"
          >
            {/* Khối vòm blush lệch trái-dưới */}
            <div aria-hidden className={`absolute inset-0 -translate-x-[16%] translate-y-[6%] bg-blush ${ARCH_RADIUS}`} />

            {/* Ảnh trong vòm */}
            <div className={`absolute inset-0 overflow-hidden bg-cream shadow-soft-lg ${ARCH_RADIUS}`}>
              {/* Chỉ ảnh trôi theo con trỏ, khung vòm đứng yên */}
              <HeroArchPhoto
                src={photo.image}
                alt={`Bàn tay với bộ móng ${photo.title.toLowerCase()}, bóng tay đổ trên nền trắng`}
              />
            </div>

            {/* Nhánh lá cạnh vòm — nổi bồng bềnh (.deco-float) */}
            <LeafBranch
              aria-hidden
              className="pointer-events-none absolute bottom-[4%] -left-[44%] w-[34%] -scale-x-100 -rotate-12 text-ink deco-float"
            />
            <LeafBranch
              aria-hidden
              className="pointer-events-none absolute top-[30%] -right-[42%] w-[30%] rotate-[160deg] text-ink deco-float lg:hidden"
              style={{ animationDelay: '-2.6s' }}
            />
          </div>

          {/* Nội dung — mobile/tablet căn giữa (dưới vòm ảnh), desktop căn trái */}
          <div className="flex flex-col gap-4 text-center sm:gap-5 lg:justify-center lg:gap-7 lg:text-left">
            <h1
              data-reveal="up"
              style={rd(200)}
              className="font-serif text-[2.1rem] leading-[1.08] font-medium tracking-[-0.01em] text-ink sm:text-[3.2rem] lg:text-[clamp(3.25rem,5.2vw,5.75rem)]"
            >
              {/* Hover → chữ cuộn (ngoại lệ R14, chỉ H1 Hero) */}
              <TextRoll
                center
                segments={[
                  { text: 'Nails xinh, tự tin', breakAfterLg: true },
                  { text: 'và' },
                  { text: 'toả sáng', italic: true, breakAfterLg: true },
                  { text: 'giữa lòng Đà Lạt' },
                ]}
              />
            </h1>

            {/*
              Không gắn data-reveal cho đoạn dẫn + nút: trên mobile chúng nằm sát đáy màn hình đầu,
              trong vùng -8% mà RevealObserver bỏ qua → sẽ không bao giờ hiện.
            */}
            <p className="measure mx-auto text-[0.95rem] leading-relaxed text-muted sm:text-[1.05rem] lg:mx-0">
              <ShinyText speed={2.5} delay={3} shineWidth={40} softness={0.5}>
                {nw(
                  'Nail, mi, gội trong một không gian riêng tư tại 26 Lý Tự Trọng. Chăm sóc tỉ mỉ, mẫu bắt trend, bạn tự phối theo gu mình.',
                )}
              </ShinyText>
            </p>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:justify-center lg:justify-start">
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
      </div>
    </section>
  )
}
