import Image from 'next/image'
import logo from '@/public/images/logo/lumie-logo.png'
import { site } from '@/data/site'
import { navItems } from '@/data/navigation'
import { formatPhone } from '@/lib/format'
import { nw } from '@/lib/typography'
import { FacebookIcon, InstagramIcon, MessengerIcon, TikTokIcon, ZaloIcon } from '@/components/ui/Icons'

/** Section 9 – Footer · nền cream */
export default function Footer() {
  const socials = [
    { href: site.links.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: site.links.messenger, label: 'Messenger', Icon: MessengerIcon },
    { href: site.links.zalo, label: 'Zalo', Icon: ZaloIcon },
    // TODO: link Instagram thật — tạm hiện TikTok (từ danh thiếp)
    site.links.instagram
      ? { href: site.links.instagram, label: 'Instagram', Icon: InstagramIcon }
      : { href: site.links.tiktok, label: 'TikTok', Icon: TikTokIcon },
  ]

  return (
    <footer className="bg-cream pt-11 pb-24 sm:pb-11 lg:pt-14 lg:pb-14">
      <div className="container-lumie">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-5">
            <Image src={logo} alt={`Logo ${site.name}`} className="h-20 w-auto" sizes="80px" />
            <p className="mt-4 font-serif text-lg text-ink italic">{site.slogan}</p>
            <p className="measure mt-2 text-[0.9rem] leading-relaxed text-muted">
              {nw(
                `${site.name} – tiệm nail, mi, gội nhỏ xinh tại ${site.address.short}. Không gian riêng tư, chăm sóc tỉ mỉ và mẫu nail bắt trend dành cho các nàng yêu cái đẹp.`,
              )}
            </p>
          </div>

          <nav aria-label="Liên kết chân trang" className="lg:col-span-3">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-ink uppercase">Khám phá</p>
            <ul className="grid grid-cols-2 gap-x-4">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="inline-flex h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-ink uppercase">Liên hệ</p>
            <address className="space-y-1.5 text-sm leading-relaxed text-muted not-italic">
              <p>{site.address.street}</p>
              <p>
                {site.address.ward} - {site.address.city}, {site.address.region} {site.address.postalCode}
              </p>
              <p>
                <a href={site.links.tel} className="font-medium text-ink underline-offset-4 hover:text-rose hover:underline">
                  {formatPhone(site.phone)}
                </a>{' '}
                · Gọi / Zalo
              </p>
            </address>
            <ul className="mt-4 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-paper text-ink shadow-soft transition-colors duration-200 hover:bg-ink hover:text-paper active:scale-95"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>© 2026 {site.name}. Bảo lưu mọi quyền.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
