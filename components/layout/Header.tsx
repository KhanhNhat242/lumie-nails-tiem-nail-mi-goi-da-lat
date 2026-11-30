'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import logo from '@/public/images/logo/lumie-logo.png'
import { navItems } from '@/data/navigation'
import { site } from '@/data/site'
import { formatPhone } from '@/lib/format'
import { buttonClass } from '@/components/ui/Button'
import { CalendarIcon, CloseIcon, MenuIcon, PhoneIcon } from '@/components/ui/Icons'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Đánh dấu mục menu theo section đang xem
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Khoá cuộn nền khi mở menu mobile
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? 'glass-panel border-b border-line shadow-soft' : 'bg-transparent'
      }`}
    >
      <div
        className={`container-lumie flex items-center justify-between gap-6 transition-[height] duration-300 ${
          scrolled ? 'h-16' : 'h-18 lg:h-20'
        }`}
      >
        <a href="#trang-chu" className="flex shrink-0 items-center" aria-label={`${site.name} – về đầu trang`}>
          <Image
            src={logo}
            alt={`Logo ${site.name}`}
            className={`w-auto transition-[height] duration-300 ${scrolled ? 'h-12' : 'h-14 lg:h-16'}`}
            sizes="64px"
            preload
          />
        </a>

        <nav aria-label="Menu chính" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`group relative inline-flex h-11 items-center px-3 text-[0.9rem] transition-colors xl:px-4 ${
                      isActive ? 'text-ink' : 'text-ink/65 hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-3 bottom-1.5 h-[1.5px] origin-left rounded-full bg-ink transition-transform duration-300 xl:inset-x-4 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#dat-lich" className={buttonClass('primary', 'md', 'hidden sm:inline-flex')}>
            <CalendarIcon className="h-4 w-4" />
            Đặt lịch
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-paper/70 text-ink lg:hidden"
            aria-label="Mở menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>

      {/* Menu mobile toàn màn hình — đặt ngoài <header> vì backdrop-filter tạo containing block cho fixed */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] flex h-dvh flex-col bg-cream transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="container-lumie flex h-18 items-center justify-between">
          <Image src={logo} alt="" className="h-12 w-auto" sizes="48px" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-paper"
            aria-label="Đóng menu"
            tabIndex={open ? 0 : -1}
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Menu mobile" className="container-lumie flex-1 overflow-y-auto pt-6">
          <ul className="space-y-1">
            {navItems.map((item, i) => (
              <li
                key={item.id}
                className={`transition-[opacity,transform] duration-300 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
              >
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="flex items-center justify-between border-b border-line py-4 font-serif text-[1.65rem] text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-lumie space-y-3 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <a
            href="#dat-lich"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className={buttonClass('primary', 'lg', 'w-full')}
          >
            <CalendarIcon className="h-4 w-4" />
            Đặt lịch ngay
          </a>
          <a href={site.links.tel} tabIndex={open ? 0 : -1} className={buttonClass('outline', 'lg', 'w-full')}>
            <PhoneIcon className="h-4 w-4" />
            {formatPhone(site.phone)}
          </a>
        </div>
      </div>
    </>
  )
}
