# RULES — Website demo Lumie.nails (Phiếu Dev 81)

@AGENTS.md
@docs/REQUIREMENTS.md

Mọi việc thực hiện hoặc thêm vào project này **bắt buộc** tuân theo các rule dưới đây (R1–R14). Nếu một yêu cầu mới mâu thuẫn với rule, dừng lại và hỏi trước khi làm.

---

## R1. Yêu cầu là nguồn sự thật
1. `docs/REQUIREMENTS.md` là nguồn yêu cầu duy nhất. Đọc trước khi code bất cứ thứ gì.
2. Khi yêu cầu thay đổi (khách/sale phản hồi): **sửa `docs/REQUIREMENTS.md` trước** (kèm dòng ở mục 12 "Nhật ký thay đổi"), rồi mới sửa code.
3. Không tự thêm tính năng ngoài phiếu (giỏ hàng, đăng nhập, đa ngôn ngữ, blog, thanh toán...). Muốn đề xuất thì hỏi, không làm sẵn.
4. Thông tin đánh dấu **[PHIẾU]** không được đổi. **[THIẾU]** phải dùng placeholder + TODO (xem R3).

## R2. Dữ liệu tập trung — không hard-code trong component
- Thông tin doanh nghiệp (tên, SĐT, địa chỉ, link Zalo/Messenger/Facebook/Instagram/Maps, giờ mở cửa): **chỉ** ở `data/site.ts`.
- Dịch vụ + bảng giá (4 nhóm: Nail · Trang trí · Combo · Gội & Mi): **chỉ** ở `data/services.ts`.
- Ảnh bộ sưu tập + tag lọc: **chỉ** ở `data/gallery.ts`. Tag dùng danh sách cố định (union type), không gõ chuỗi tự do.
- Component nhận dữ liệu qua import từ `data/*` hoặc props. Grep thấy `0799995952` hay link mạng xã hội nằm ngoài `data/site.ts` là vi phạm.

## R3. Trung thực nội dung
- **Không bịa**: review, tên khách, số đánh giá, giải thưởng, năm thành lập, số lượng khách. Chỉ dùng "100% đề xuất • 8 đánh giá" đúng như phiếu.
- Giá chưa có → giá placeholder hợp lý, UI ghi *"Giá tham khảo"*, code ghi `// TODO: giá thật từ khách`.
- Mọi placeholder (ảnh, giá, giờ mở cửa, Instagram) đều có comment `TODO:` để grep `TODO` ra được toàn bộ việc còn thiếu.
- Form đặt lịch không có backend → **không** được nói "đã lưu / đã nhận / đã xác nhận lịch" (tiệm chưa hề nhận được gì). Dùng: "Thông tin đặt lịch đã sẵn sàng" + tin nhắn soạn sẵn + nút gửi qua Zalo/Messenger.
- Không dùng ảnh/thông tin của "Lumie Nailroom – 04 Hải Thượng" (khác địa chỉ, SĐT trong phiếu) cho tới khi sale xác nhận.

## R4. Ngôn ngữ & định dạng Việt Nam
- Toàn bộ chữ trên UI bằng **tiếng Việt có dấu**, trừ các cụm thương hiệu giữ tiếng Anh: "Nail art • Luxury care • Private space", "Walk-in welcome", "Lumie.nails".
- `<html lang="vi">`. Font từ `next/font/google` **phải** có `subsets: ["latin", "vietnamese"]`.
- SĐT hiển thị `0799 995 952`, link dùng `tel:0799995952`. Giá dạng `150.000đ` (dấu chấm phân cách nghìn) — dùng một hàm format chung, không format tay.
- Ngày dạng `dd/mm/yyyy`.

## R5. Thiết kế
- Phong cách: **đen trắng tối giản, điểm hồng phấn/kem — dễ thương nhưng sang**.
- Chỉ dùng màu token khai báo trong `app/globals.css` (bảng màu ở REQUIREMENTS mục 9). Không thêm hex mới trong component; cần màu mới thì thêm token + cập nhật REQUIREMENTS.
- Hồng chỉ để điểm nhấn (≤10% diện tích), không phủ nền lớn.
- **Hệ style cố định** (REQUIREMENTS 13.6): Minimalist Monochrome bo mềm + Soft UI Evolution + Bento + Social Proof (số thật) + Micro-interactions + Accessible & Ethical. Không trộn style khác (đặc biệt Claymorphism, Y2K, Memphis, Neumorphism, Exaggerated Minimalism).
- **Tương phản** (REQUIREMENTS 13.7): chữ trên nền `blush` luôn `text-ink`; chữ hồng trên nền sáng chỉ dùng `text-rose`; `blush-deep` chỉ làm nền hoặc hoạ tiết, không làm chữ/icon mang nghĩa; icon nhấn dùng ink; viền input/chip chọn dùng `border-line-strong`.
- Thẻ / nút / ô nổi: bo `rounded-2xl` (16px) hoặc `rounded-xl` (12px) cho input; bóng chỉ dùng `shadow-soft` / `shadow-soft-lg` (không tự viết `shadow-[...]`); transition 200–300ms, chỉ liệt kê thuộc tính cần (không `transition-all`); nút/chip có `active:scale-95|[0.98]`.
- Hoạ tiết sao/tim/lá vẽ nét **đen** 1–1.5px (`text-ink`), không tô hồng.
- Không tự đặt `outline-none` — focus ring 3px toàn cục trong `globals.css` (Accessible & Ethical). Chữ nhỏ nhất `text-xs` (12px), riêng badge tagline Hero ≥10px ở màn ≤380px.
- Tiêu đề serif, nội dung sans-serif (cả hai hỗ trợ tiếng Việt). Không dùng quá 2 font family.
- Antd phải theme qua `ConfigProvider` với token khớp bảng màu (colorPrimary = ink, borderRadius mềm) — không để màu xanh mặc định của antd lọt ra UI.
- Animation: tái sử dụng hệ `data-reveal` / `.reveal-zoom` / `.deco-float` / `.lightbox-fade` đã có trong `globals.css`; không cài thêm thư viện animation. Luôn tôn trọng `prefers-reduced-motion`.

## R6. Responsive & trải nghiệm
- **Mobile-first**. Kiểm tra ở 360px, 768px, 1280px. Không có cuộn ngang.
- Nút liên hệ nổi (Gọi/Zalo/Messenger/Instagram) hiện mọi nơi, không che nút submit form hay nội dung chính trên mobile.
- Vùng bấm tối thiểu 44×44px. Link ngoài mở tab mới với `rel="noopener noreferrer"`.
- Mỗi section có `id` đúng như bảng ở REQUIREMENTS mục 8 (menu neo dựa vào đó).

## R7. Kỹ thuật (Next.js 16 + React 19 + Tailwind v4 + antd v6)
- **Đọc docs trong `node_modules/next/dist/docs/` trước khi dùng API Next** (xem AGENTS.md). Không viết theo trí nhớ Next 13/14.
- App Router. Mặc định **Server Component**; chỉ thêm `'use client'` ở component lá cần state/sự kiện (bộ lọc gallery, lightbox, form, tab bảng giá). `app/page.tsx` không được là client component.
- `next.config.ts` bật `cacheComponents` — tuân thủ quy tắc của nó (dữ liệu động/`Suspense`) theo docs.
- Giữ nguyên thứ tự `@layer theme, base, antd, components, utilities;` trong `globals.css` để Tailwind và antd không đè nhau.
- Layout/spacing dùng Tailwind; antd chỉ dùng cho control phức tạp (Form, DatePicker, Select, Segmented/Tabs, Modal). Không trộn hai cách style cho cùng một phần tử.
- Ảnh: luôn `next/image` với `alt` tiếng Việt mô tả, có `sizes`; ảnh hero `priority`. Bản đồ iframe `loading="lazy"`.
- TypeScript strict, không `any`, không `@ts-ignore`. Import qua alias `@/`.

## R8. Cấu trúc thư mục
```
app/            layout.tsx, page.tsx, globals.css (chỉ route + style toàn cục + design token)
components/
  layout/       Header, Footer, FloatingContact, RevealObserver
  sections/     Hero, About, Services, Pricing(+PricingTabs), Gallery(+GalleryGrid), Reviews, Booking(+BookingForm), Contact
  ui/           Button, SectionHeading, StarDivider, PrefillButton, Icons, Deco (hoạ tiết vẽ tay)
data/           site.ts, services.ts, gallery.ts, navigation.ts
lib/            format.ts (giá, SĐT, ngày), booking.ts (điền sẵn form + tin nhắn), typography.ts (nw), reveal.ts (rd)
public/images/  logo/, gallery/, og/   ·   library/ = ảnh gốc khách gửi (chỉ lưu, không import)
docs/           REQUIREMENTS.md
```
- Tên file component: `PascalCase.tsx`; file khác: `camelCase.ts`.
- Tên file ảnh: `kebab-case`, không dấu, không khoảng trắng (vd. `mat-meo-hong-01.jpg`).
- Ảnh mới: nén (≤1400px cạnh dài, JPEG ~84) vào `public/images/gallery/`, khai báo trong `data/gallery.ts` (import tĩnh để có blur placeholder). Component lấy ảnh qua `galleryImage(id)`, không import ảnh lẻ.

## R9. SEO
- `metadata` trong `app/layout.tsx`: title `Lumie.nails — Tiệm Nail Mi Gội Đà Lạt`, description tiếng Việt nêu nail/mi/gội + Đà Lạt + địa chỉ. Có Open Graph image.
- Thêm JSON-LD schema.org `NailSalon` (tên, địa chỉ, SĐT, link Maps/Facebook) lấy từ `data/site.ts`.
- Mỗi trang đúng một `<h1>`.

## R11. Chữ — không rớt 1 chữ xuống dòng cuối (mọi màn hình)
- MỌI chuỗi văn bản hiển thị đi qua `nw()` (`lib/typography.ts`) — nối 2 từ cuối bằng nbsp. CSS đã có `text-wrap: pretty` (đoạn) / `balance` (tiêu đề) làm lớp phụ.
- Từ ghép / tên riêng không được bị bẻ đôi khi xuống dòng: nối bằng nbsp (`Đà\u00A0Lạt`, `làm\u00A0đẹp`, `dịch\u00A0vụ`, `26\u00A0Lý\u00A0Tự\u00A0Trọng`). Lưu ý: trong thuộc tính JSX dạng `"..."` escape `\u00A0` KHÔNG có tác dụng — dùng `{'...\u00A0...'}` hoặc ký tự nbsp thật.
- Cụm có gạch nối ("Walk-in welcome") bọc `whitespace-nowrap`.
- Nút bấm `whitespace-nowrap`: kiểm tra vừa 360px; dài quá thì có nhãn ngắn cho mobile.

## R12. Bố cục & khoảng cách (REQUIREMENTS mục 13)
- Dùng `.container-lumie` cho mọi khung nội dung, `.measure` cho đoạn mô tả. Không tự đặt `max-w-[…px]` theo px cho khung trang.
- Padding dọc section, khoảng cách tiêu đề → nội dung, gap thẻ, bo góc: đúng bảng 13.2 / 13.3. Tiêu đề section luôn dùng `SectionHeading`.
- **Không khoảng trống thừa trên màn hình lớn**: kích thước theo rem (html font-size tự tăng từ 1600px). Kiểm tra ở 1920px và 2560px.
- Hero vừa khít 1 màn hình (desktop `lg:h-svh`; mobile theo `svh`) nhưng **desktop tối đa `56rem`** (`lg:max-h-[56rem]`) để màn hình lớn/cao không thừa khoảng trống (01/12/2026).
- Lưới không để thẻ lẻ trơ trọi ở hàng cuối (xem cách chia cột của Services / Gallery).
- Hồng đậm `blush-deep` không dùng làm màu chữ trên nền sáng.

## R13. Kiểm tra trực quan trước khi báo xong phần UI
Chụp màn hình ở **360, 390, 768, 1366, 1440, 1920, 2560px** và kiểm tra tự động: không tràn ngang (`scrollWidth = innerWidth`), không đoạn văn nào có dòng cuối chỉ 1 chữ, không lỗi console. Kiểm tra lại các luồng: lọc gallery → lightbox → "Đặt mẫu này" → form điền sẵn → gửi.

## R14. Chống "AI slop" (kiểm tra bằng skill ui-taste, 30/11/2026)
Những thói quen dưới đây đã bị gỡ khỏi trang — **không thêm lại**:
- **Eyebrow lặp tiêu đề** (chữ nhỏ in hoa kẹp ✦ phía trên tiêu đề cùng nghĩa). `SectionHeading` không có eyebrow.
- **Cùng một công thức tiêu đề** "chữ thường + *chữ nghiêng*" cho mọi section. Chữ nghiêng chỉ dùng ở H1 Hero ("toả sáng"). Tiêu đề nói nội dung thật ("Bảng giá tham khảo theo từng nhóm"), không khẩu hiệu sáo ("nhẹ cả lòng", "trọn vẻ xinh").
- **Số to lặp lại**: con số 100% chỉ hiển thị lớn **một lần** (section Đánh giá); nơi khác là một dòng chữ có link.
- **Đánh số không có thứ tự thật** (01–05 trên thẻ dịch vụ) và **nhãn tự bịa** ("Dịch vụ chủ lực"). Số chỉ dùng cho bước có trình tự (3 bước đặt lịch).
- **Hover giả**: thẻ không bấm được thì không nhấc/zoom khi hover. Chỉ link/nút có hover.
- **Rắc hoạ tiết**: không sao nhấp nháy, tim bay, chấm "live" ping, vòng ping trên nút, đốm blur, nền chấm bi, logo chìm. Hoạ tiết cho phép: vòng lượn sóng + nhánh lá (từ logo) ở Hero/khối đen, ✦ trong `StarDivider` (tĩnh). Không animation lặp vô hạn.
- **Kính mờ (glass) trang trí**: không dùng. Header dính khi cuộn dùng `glass-panel` nhưng giờ là nền `paper` **đục** (01/12/2026 — nền trong mờ làm menu bị chìm khi cuộn qua Hero). Chip trên ảnh dùng nền `paper` đặc.
- **Lưới icon-tiêu đề-mô tả giống hệt nhau** lặp lại nội dung đã có (ví dụ 3 ô Gọi/Zalo/Messenger trong Bảng giá). Kênh liên hệ dạng nút to chỉ có ở cụm nút nổi + section Liên hệ; nơi khác dùng link chữ.
- **Căn lề tiêu đề** (nới 30/11/2026 theo yêu cầu dev): tiêu đề section được chọn `left` / `split` / `center` qua prop `align` của `SectionHeading`; nội dung đi kèm (chip lọc…) căn theo tiêu đề. Vẫn tránh căn giữa tràn lan cả khối nội dung dài — đoạn văn nhiều dòng giữ căn trái.
- **Ngoại lệ đã duyệt (01/12/2026, theo yêu cầu dev)** — chỉ ở Hero, không nhân rộng: H1 có hiệu ứng chữ cuộn khi hover (`components/ui/TextRoll.tsx`, CSS thuần); nhánh lá Hero nổi bồng bềnh lặp vô hạn (`.deco-float`). Đoạn dẫn Hero có dải sáng lướt lặp (`components/ui/ShinyText.tsx`, nghỉ 3s giữa các lượt). Ảnh minh hoạ Bảng giá nghiêng 3D + dải sáng/vệt loá kim loại theo con trỏ (`components/ui/ReflectiveCard.tsx`, WebGL2). Cả hai tắt khi reduced motion.
- Copy không bịa ý ("đã làm tại Lumie" với ảnh chưa xác nhận nguồn, "trong 1 phút"...).

## R10. Hoàn thành một việc
Trước khi báo xong:
1. `npm run lint` và `npm run build` phải pass — báo kết quả thật, lỗi thì nói lỗi.
2. Đối chiếu lại REQUIREMENTS mục 7 (F1–F5) và mục 11 (Definition of Done) cho phần vừa làm.
3. Nếu có thông tin mới [THIẾU] được bổ sung → cập nhật REQUIREMENTS mục 10 (tick) và mục 12 (nhật ký).
