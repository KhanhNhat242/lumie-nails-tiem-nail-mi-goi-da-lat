import { site } from '@/data/site'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingContact from '@/components/layout/FloatingContact'
import RevealObserver from '@/components/layout/RevealObserver'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Pricing from '@/components/sections/Pricing'
import Gallery from '@/components/sections/Gallery'
import Reviews from '@/components/sections/Reviews'
import Booking from '@/components/sections/Booking'
import Contact from '@/components/sections/Contact'

/** JSON-LD schema.org NailSalon (rule R9) — lấy toàn bộ từ data/site.ts */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NailSalon',
  name: site.name,
  alternateName: site.fullName,
  slogan: site.slogan,
  telephone: `+84${site.phone.slice(1)}`,
  image: '/images/og/og-lumie.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  hasMap: site.links.maps,
  sameAs: [site.links.facebook, site.links.tiktok, site.links.instagram].filter(Boolean),
}

/**
 * Landing page one-page. Nhịp nền: paper → cream → paper → cream → paper → ink → cream → paper → cream
 * (REQUIREMENTS mục 13).
 */
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <a href="#noi-dung" className="skip-link">
        Bỏ qua tới nội dung
      </a>
      <Header />
      <main id="noi-dung" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Gallery />
        {/* <Reviews /> */}
        <Booking />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
      <RevealObserver />
    </>
  )
}
