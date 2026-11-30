import Image from 'next/image'
import { galleryImage } from '@/data/gallery'
import { nw } from '@/lib/typography'
import { rd } from '@/lib/reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import BookingForm from '@/components/sections/BookingForm'

const steps = [
  { title: 'Chọn dịch vụ & giờ', text: 'Chọn một hoặc nhiều dịch vụ, ngày và khung giờ bạn rảnh.' },
  { title: 'Gửi tin nhắn soạn sẵn', text: 'Lumie soạn sẵn nội dung, bạn chỉ cần gửi qua Zalo hoặc Messenger.' },
  { title: 'Nhận xác nhận lịch', text: 'Tiệm nhắn lại giữ chỗ – đến đúng giờ là được chăm sóc ngay.' },
]

/** Section 7 – Đặt lịch online (#dat-lich) · nền cream (F3) */
export default function Booking() {
  const photo = galleryImage('nhu-trang-hoa-nan')

  return (
    <section id="dat-lich" className="relative bg-cream py-18 lg:py-28">
      <div className="container-lumie grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            title={'Chọn dịch vụ, ngày giờ rồi gửi cho tiệm'}
            lead="Điền vài thông tin, trang soạn sẵn tin nhắn để bạn gửi qua Zalo hoặc Messenger. Tiệm nhắn lại xác nhận giờ."
            className="lg:mb-10"
          />

          <ol className="space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal="up" style={rd(i * 90)} className="flex gap-4">
                <span className="w-6 shrink-0 pt-px font-serif text-xl leading-none text-ink">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-ink">{s.title}</p>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-muted">{nw(s.text)}</p>
                </div>
              </li>
            ))}
          </ol>

          <figure
            data-reveal="up"
            style={rd(300)}
            className="mt-10 hidden max-w-[26rem] lg:block"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={photo.image}
                alt={`Mẫu nail ${photo.title.toLowerCase()}`}
                fill
                placeholder="blur"
                sizes="22rem"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{photo.title}</figcaption>
          </figure>
        </div>

        <div data-reveal="up" style={rd(100)} className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-paper p-5 shadow-soft-lg sm:p-7 lg:p-10">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  )
}
