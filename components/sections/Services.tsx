import Image from 'next/image'
import { services, type ServiceGroup } from '@/data/services'
import { galleryImage } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import StarDivider from '@/components/ui/StarDivider'
import PrefillButton from '@/components/ui/PrefillButton'
import { ArrowRightIcon } from '@/components/ui/Icons'
import { LashIllustration, WashIllustration } from '@/components/ui/Deco'
import ServicesRoll from '@/components/sections/ServicesRoll'

/** Section 3 – 5 nhóm dịch vụ (#dich-vu) · nền paper */
export default function Services() {
  return (
    <section id="dich-vu" className="relative bg-paper py-18 lg:py-28">
      <StarDivider bg="paper" />
      <div className="container-lumie">
        <SectionHeading
          title="Nail, mi và gội trong một lần ghé"
          lead="Chọn một dịch vụ hoặc kết hợp nhiều nhóm – bấm “Chọn dịch vụ” để điền sẵn vào form đặt lịch."
        />

        {/*
          Bento Box Grid (bản dự phòng: ≤ 1025px hoặc prefers-reduced-motion) —
          ô to cho 2 nhóm chủ lực (Nail, Trang trí), ô nhỏ cho Combo / Mi / Gội.
          mobile 1 cột · sm 2 cột (thẻ 5 nằm ngang) · lg 6 cột: [3 | 3] / [2 | 2 | 2] — không thẻ lẻ.
        */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-6 min-[1025px]:motion-safe:hidden">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>

      {/* Desktop > 1025px, không reduced motion: carousel quỹ đạo tròn ghim khi cuộn */}
      <div className="hidden min-[1025px]:motion-safe:block">
        <ServicesRoll />
      </div>
    </section>
  )
}

function ServiceCard({ service, index }: { service: ServiceGroup; index: number }) {
  const isFeature = index < 2 // Dịch vụ nail + Trang trí nail: ô lớn
  const isLast = index === 4

  const layout = isFeature
    ? 'lg:col-span-3 xl:flex-row'
    : `lg:col-span-2 ${isLast ? 'sm:col-span-2 sm:flex-row lg:col-span-2 lg:flex-col' : ''}`

  const media = isFeature
    ? 'aspect-[16/10] xl:aspect-auto xl:w-[46%]'
    : `aspect-[4/3] ${isLast ? 'sm:aspect-auto sm:w-1/2 lg:aspect-[4/3] lg:w-auto' : ''}`

  const image = service.imageId ? galleryImage(service.imageId) : null

  return (
    <article
      data-reveal="up"
      style={rd(isFeature ? index * 90 : (index - 2) * 90)}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-soft ${layout}`}
    >
      <div className={`relative shrink-0 overflow-hidden bg-cream ${media}`}>
        {image ? (
          <Image
            src={image.image}
            alt={`${service.name} – mẫu ${image.title.toLowerCase()}`}
            fill
            placeholder="blur"
            sizes={isFeature ? '(min-width: 1280px) 22vw, (min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw'}
            className="object-cover"
          />
        ) : (
          // TODO: ảnh thật từ khách — minh hoạ nét vẽ tạm cho Mi / Gội
          <div className="absolute inset-0 grid place-items-center">
            {service.id === 'mi' ? (
              <LashIllustration className="w-[58%] text-ink" />
            ) : (
              <WashIllustration className="w-[58%] text-ink" />
            )}
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col p-5 lg:p-6 ${isFeature ? 'xl:p-8' : ''}`}>
        <h3 className={`font-serif leading-tight text-ink ${isFeature ? 'text-[1.6rem] lg:text-[1.85rem]' : 'text-[1.4rem]'}`}>
          {service.name}
        </h3>
        <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{nw(service.description)}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {service.techniques.map((t) => (
            <li key={t} className="rounded-full border border-line bg-cream px-2.5 py-1 text-xs text-ink/85">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <PrefillButton
            services={[service.id]}
            ariaLabel={`Chọn dịch vụ ${service.name} và đặt lịch`}
            className="inline-flex h-11 items-center gap-2 rounded-full text-sm font-medium text-ink underline-offset-4 transition-colors duration-200 hover:text-rose hover:underline active:scale-[0.98]"
          >
            Chọn dịch vụ
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper">
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </span>
          </PrefillButton>
        </div>
      </div>
    </article>
  )
}
