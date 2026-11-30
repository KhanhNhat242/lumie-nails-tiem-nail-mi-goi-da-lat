import { SparkleSolid } from '@/components/ui/Deco'

/**
 * Đường kẻ mảnh #EFE8DC có ngôi sao ✦ ở giữa — ngắt nhịp giữa các section.
 * Đặt ở mép trên của section (position absolute), nền ngôi sao trùng nền section.
 */
export default function StarDivider({ bg = 'paper' }: { bg?: 'paper' | 'cream' }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -translate-y-1/2">
      <div className="container-lumie flex items-center gap-4">
        <span className="h-px flex-1 bg-line" data-reveal="grow-x" />
        <span
          className={`grid h-9 w-9 place-items-center rounded-full border border-line ${
            bg === 'cream' ? 'bg-cream' : 'bg-paper'
          }`}
        >
          <SparkleSolid className="h-3 w-3 text-ink" />
        </span>
        <span className="h-px flex-1 origin-right bg-line" data-reveal="grow-x" style={{ transformOrigin: 'right center' }} />
      </div>
    </div>
  )
}
