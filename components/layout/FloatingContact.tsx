import type { ComponentType, SVGProps } from 'react'
import { site } from '@/data/site'
import { formatPhone } from '@/lib/format'
import { InstagramIcon, MessengerIcon, PhoneIcon, TikTokIcon, ZaloIcon } from '@/components/ui/Icons'

type Item = {
  href: string
  label: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  primary?: boolean
}

/** Cụm nút liên hệ nổi góc phải dưới — có mặt trên toàn trang (F4) */
export default function FloatingContact() {
  const items: Item[] = [
    { href: site.links.tel, label: `Gọi ${formatPhone(site.phone)}`, Icon: PhoneIcon, primary: true },
    { href: site.links.zalo, label: 'Nhắn Zalo', Icon: ZaloIcon },
    { href: site.links.messenger, label: 'Nhắn Messenger', Icon: MessengerIcon },
    // TODO: khi có link Instagram thật, nút Instagram tự thay cho TikTok
    site.links.instagram
      ? { href: site.links.instagram, label: 'Instagram', Icon: InstagramIcon }
      : { href: site.links.tiktok, label: 'TikTok lumie.nails', Icon: TikTokIcon },
  ]

  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5"
    >
      {items.map(({ href, label, Icon, primary }) => {
        const external = href.startsWith('http')
        return (
          <a
            key={label}
            href={href}
            aria-label={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group relative flex items-center"
          >
            <span className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-ink px-3 py-1.5 text-xs whitespace-nowrap text-paper opacity-0 transition-[opacity,translate] duration-200 group-hover:opacity-100 md:block md:translate-x-2 md:group-hover:translate-x-0">
              {label}
            </span>
            <span
              className={`relative grid h-12 w-12 place-items-center rounded-full shadow-soft-lg transition-[translate,background-color,scale] duration-200 group-hover:-translate-y-0.5 ${
                primary ? 'bg-ink text-paper' : 'border border-line bg-paper text-ink group-hover:bg-blush group-active:scale-95'
              }`}
            >
              <Icon className="relative h-5 w-5" />
            </span>
          </a>
        )
      })}
    </nav>
  )
}
