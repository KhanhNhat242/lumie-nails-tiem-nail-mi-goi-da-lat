import { site } from '@/data/site'
import { formatPhone } from '@/lib/format'
import { rd } from '@/lib/reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import StarDivider from '@/components/ui/StarDivider'
import { ButtonLink } from '@/components/ui/Button'
import {
  ArrowUpRightIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  MessengerIcon,
  PhoneIcon,
  TikTokIcon,
  ZaloIcon,
} from '@/components/ui/Icons'

/** Section 8 – Liên hệ & Bản đồ (#lien-he) · nền paper (F4 + F5) */
export default function Contact() {
  const socials = [
    { href: site.links.zalo, label: 'Zalo', Icon: ZaloIcon },
    { href: site.links.messenger, label: 'Messenger', Icon: MessengerIcon },
    { href: site.links.facebook, label: 'Facebook', Icon: FacebookIcon },
    // TODO: link Instagram thật — tạm hiện TikTok (từ danh thiếp)
    site.links.instagram
      ? { href: site.links.instagram, label: 'Instagram', Icon: InstagramIcon }
      : { href: site.links.tiktok, label: 'TikTok', Icon: TikTokIcon },
  ]

  return (
    <section id="lien-he" className="relative bg-paper py-15 lg:py-24">
      <StarDivider bg="paper" />
      <div className="container-lumie">
        <SectionHeading
          title={'Ghé tiệm tại 26 Lý Tự Trọng, Đà Lạt'}
          lead="Mở bản đồ để chỉ đường, hoặc gọi trước để Lumie giữ chỗ cho bạn."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Thông tin NAP */}
          <div
            data-reveal="up"
            className="flex flex-col rounded-2xl border border-line bg-cream p-6 shadow-soft sm:p-8 lg:col-span-5"
          >
            <dl className="space-y-6">
              <div className="flex gap-4">
                <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-ink">
                  <MapPinIcon />
                  <span className="sr-only">Địa chỉ</span>
                </dt>
                <dd>
                  <p className="font-medium text-ink">{site.address.street}</p>
                  <p className="mt-0.5 text-[0.9rem] text-muted">
                    {site.address.ward} - {site.address.city}, {site.address.region}
                  </p>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-ink">
                  <PhoneIcon />
                  <span className="sr-only">Điện thoại / Zalo</span>
                </dt>
                <dd>
                  <a href={site.links.tel} className="font-medium text-ink underline-offset-4 hover:text-rose hover:underline">
                    {formatPhone(site.phone)}
                  </a>
                  <p className="mt-0.5 text-[0.9rem] text-muted">Gọi điện hoặc nhắn Zalo</p>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-ink">
                  <ClockIcon />
                  <span className="sr-only">Giờ mở cửa</span>
                </dt>
                <dd>
                  {/* TODO: giờ mở cửa thật từ khách (data/site.ts) */}
                  <p className="font-medium text-ink">
                    {site.hours.open} – {site.hours.close}
                  </p>
                  <p className="mt-0.5 text-[0.9rem] text-muted">
                    {site.hours.label} · <span className="whitespace-nowrap">{site.walkIn}</span>
                  </p>
                </dd>
              </div>
            </dl>

            {/* Mạng xã hội: hàng link chữ gọn — nút to đã có ở cụm nút nổi */}
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-1 border-t border-ink/10 pt-5">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 text-sm text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
              <ButtonLink href={site.links.maps} size="lg" className="w-full">
                <MapPinIcon className="h-4 w-4" />
                Chỉ đường
              </ButtonLink>
              <ButtonLink href={site.links.tel} variant="outline" size="lg" className="w-full">
                <PhoneIcon className="h-4 w-4" />
                Gọi ngay
              </ButtonLink>
            </div>
          </div>

          {/* Bản đồ */}
          <div
            data-reveal="up"
            style={rd(120)}
            className="group relative min-h-[22rem] overflow-hidden rounded-2xl border border-line bg-cream shadow-soft lg:col-span-7 lg:min-h-[30rem]"
          >
            <iframe
              title={`Bản đồ đường đến ${site.name} – ${site.address.short}`}
              src={site.links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[35%] transition-[filter] duration-300 group-hover:grayscale-0"
            />
            <a
              href={site.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-medium text-ink shadow-soft"
            >
              Mở Google Maps
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
