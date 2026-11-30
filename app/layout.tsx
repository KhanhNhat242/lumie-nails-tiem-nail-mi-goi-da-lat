import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Playfair_Display } from 'next/font/google'
import './globals.css'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'
import { site } from '@/data/site'

// Tiêu đề: serif thanh lịch · Nội dung: sans-serif — cả hai PHẢI có subset tiếng Việt (rule R4)
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'vietnamese'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const title = `${site.name} — Tiệm Nail Mi Gội Đà Lạt`
const description =
  'Lumie.nails – tiệm nail, nối mi, gội đầu tại 26 Lý Tự Trọng, Xuân Hương, Đà Lạt. Không gian riêng tư, mẫu nail mắt mèo, tráng gương, charm bắt trend. Walk-in welcome.'

export const metadata: Metadata = {
  // TODO: đặt NEXT_PUBLIC_SITE_URL = link demo sau khi deploy (để ảnh Open Graph có URL tuyệt đối)
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title,
  description,
  keywords: ['nail Đà Lạt', 'tiệm nail Đà Lạt', 'nối mi Đà Lạt', 'gội đầu Đà Lạt', 'Lumie.nails', 'nail mắt mèo'],
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'vi_VN',
    siteName: site.name,
    images: [{ url: '/images/og/og-lumie.jpg', width: 1200, height: 630, alt: title }],
  },
  // Icon tab: app/favicon.ico + app/icon.png + app/apple-icon.png (Next tự sinh thẻ <link>)
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${beVietnam.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <AntdRegistry>
            {children}
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  )
}
