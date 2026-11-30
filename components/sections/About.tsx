import Image from 'next/image'
import { site } from '@/data/site'
import { galleryImage } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { ArrowRightIcon } from '@/components/ui/Icons'
import { LeafBranch } from '@/components/ui/Deco'

/** Ô Bento: bo 16px, bóng Soft UI. Ô chỉ để đọc thì KHÔNG có hover (không giả làm nút). */
const tile = 'relative overflow-hidden rounded-2xl shadow-soft'

/**
 * Section 2 – Giới thiệu & 5 USP (#gioi-thieu) · nền cream
 * Bento 4 cột: [A 2×2 ảnh] [B 2×1] / [C 1×1 khối đen] [D 1×1] / [E 4×1 dòng đánh giá]
 */
export default function About() {
  const big = galleryImage('ombre-hong-baby-dinh-da')
  const trends = [
    { item: galleryImage('cherry-do-trang-sua'), label: 'Bánh kẹo' },
    { item: galleryImage('mat-meo-hong-anh-ngoc'), label: 'Mắt mèo' },
    { item: galleryImage('nude-no-ngoc-trai'), label: 'Charm' },
  ]

  return (
    <section id="gioi-thieu" className="relative bg-cream py-16 lg:py-26">
      <div className="container-lumie">
        <SectionHeading
          title={'Vì sao các nàng Đà Lạt chọn Lumie'}
          lead="Một tiệm nhỏ ở 26 Lý Tự Trọng: làm nail, mi và gội trong không gian riêng, không vội vàng."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {/* A — Không gian riêng, chăm sóc kỹ (2×2) */}
          <article data-reveal="up" className={`${tile} min-h-[24rem] sm:col-span-2 lg:row-span-2 lg:min-h-0`}>
            <Image
              src={big.image}
              alt={`Mẫu nail ${big.title.toLowerCase()} làm tại ${site.name}`}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="reveal-zoom object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
              <h3 className="font-serif text-[1.7rem] leading-tight text-paper lg:text-[2rem]">
                {nw('Không gian riêng, chăm sóc kỹ')}
              </h3>
              <p className="mt-3 max-w-[28rem] text-[0.95rem] leading-relaxed text-paper/85">
                {nw('Mỗi khách một góc riêng yên tĩnh, thợ làm chậm rãi từng bước để bộ móng chỉn chu và bền đẹp.')}
              </p>
            </div>
          </article>

          {/* B — Mẫu bắt trend, tự phối (2×1) */}
          <article data-reveal="up" style={rd(100)} className={`${tile} border border-line bg-paper p-6 sm:col-span-2 lg:p-8`}>
            <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-8">
              <div className="xl:w-[42%] xl:shrink-0">
                <h3 className="font-serif text-[1.55rem] leading-tight text-ink lg:text-[1.75rem]">
                  {nw('Mẫu bắt trend, tự phối theo gu')}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                  {nw('Style bánh kẹo, mắt mèo, charm lấp lánh – chọn mẫu sẵn hoặc tự phối, Lumie vẽ đúng ý bạn.')}
                </p>
              </div>
              <ul className="grid flex-1 grid-cols-3 gap-3">
                {trends.map(({ item, label }) => (
                  <li key={label}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-xl">
                      <Image
                        src={item.image}
                        alt={`Mẫu nail ${item.title.toLowerCase()}`}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1280px) 12vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-2 text-center text-xs font-medium text-ink">{label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* C — Nail, mi, gội một chỗ (1×1, khối đen nhấn) */}
          <article data-reveal="up" style={rd(180)} className={`${tile} bg-ink p-6 text-paper lg:p-7`}>
            <LeafBranch className="absolute -right-2 -bottom-4 h-28 w-auto text-paper/20" strokeWidth={1.2} />
            <p className="text-sm text-paper/70">Nail · Mi · Gội</p>
            <h3 className="mt-3 font-serif text-[1.5rem] leading-tight">{nw('Trọn buổi làm đẹp ở cùng một chỗ')}</h3>
            <p className="relative mt-3 text-[0.95rem] leading-relaxed text-paper/75">
              {nw('Làm móng, nối mi rồi gội đầu thư giãn – xinh trọn vẹn mà không cần đi nhiều nơi.')}
            </p>
          </article>

          {/* D — Walk-in welcome (1×1) */}
          <article data-reveal="up" style={rd(260)} className={`${tile} border border-line bg-paper p-6 lg:p-7`}>
            <span className="inline-block rounded-full bg-blush px-3 py-1 text-xs font-semibold text-ink">{site.walkIn}</span>
            <h3 className="mt-4 font-serif text-[1.4rem] leading-tight text-ink">{nw('Hẹn trước hay ghé ngay đều được')}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              {nw('Inbox để giữ giờ đẹp, hoặc cứ ghé thẳng 26 Lý Tự Trọng – Lumie luôn sẵn sàng.')}
            </p>
          </article>

          {/* E — Đánh giá thật: một dòng có link, không phóng to con số (khối số lớn nằm ở #danh-gia) */}
          <a
            href="#danh-gia"
            data-reveal="up"
            style={rd(320)}
            className={`${tile} group flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border border-line bg-paper px-6 py-5 sm:col-span-2 lg:col-span-4 lg:px-8`}
          >
            <p className="text-[0.95rem] text-ink">
              <span className="font-semibold">{site.rating.recommendPercent}% khách đề xuất</span>
              <span className="text-muted">
                {' '}
                {nw(`trên ${site.rating.reviewCount} đánh giá tại Fanpage ${site.name}`)}
              </span>
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 group-hover:underline">
              Đọc đánh giá
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
