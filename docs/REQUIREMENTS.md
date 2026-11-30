# TÀI LIỆU YÊU CẦU — Website demo Lumie.nails

> Nguồn: **Phiếu Dev 81** (file `lumie-nails-tiem-nail-mi-goi-da-lat.pdf`, sale ghi).
> Đây là **nguồn sự thật duy nhất (single source of truth)** về yêu cầu. Mọi thay đổi yêu cầu phải sửa file này trước, rồi mới sửa code.
>
> Quy ước trong tài liệu:
> - **[PHIẾU]** = thông tin ghi nguyên văn từ phiếu, không được tự ý đổi.
> - **[SUY RA]** = dev diễn giải từ phiếu để triển khai, có thể chỉnh khi khách phản hồi.
> - **[THIẾU]** = phiếu để trống, phải dùng placeholder và hỏi lại sale.

---

## 1. Thông tin phiếu

| Mục | Giá trị |
|---|---|
| STT phiếu | 81 **[PHIẾU]** |
| Mã DN (file sale) | DN0086 **[PHIẾU]** |
| Ngày giao hồ sơ | 27/11/2026 **[PHIẾU]** |
| Hạn giao demo | 27/11/2026 **[PHIẾU]** — ⚠️ trùng ngày giao, hiện **đã quá hạn** → ưu tiên tốc độ, làm đủ chức năng bắt buộc trước |
| Sale phụ trách | Khánh Duy **[PHIẾU]** |
| Khách đồng ý xem demo | Có **[PHIẾU]** |
| Website hiện tại | Không có **[PHIẾU]** |

### Ô dev phải điền vào phiếu (3 ô vàng + trạng thái gửi sale)
- Dev phụ trách
- Trạng thái demo → chọn **"Xong - chờ sale gửi"** khi hoàn tất (phiếu tự đóng)
- Link demo (dán link deploy)
- Trạng thái gửi sale

---

## 2. Thông tin doanh nghiệp

| Mục | Giá trị |
|---|---|
| Tên doanh nghiệp | **Lumie.nails - Tiệm Nail Mi Gội Đà Lạt** **[PHIẾU]** (phiếu ghi "Đà Lạ" do bị cắt chữ → hiển thị đúng là "Đà Lạt") |
| Tên thương hiệu hiển thị | **Lumie.nails** (viết thường, có dấu chấm) |
| Ngành | Spa / Thẩm mỹ / Làm đẹp **[PHIẾU]** |
| Địa chỉ | 26 Đường Lý Tự Trọng, Xuân Hương - Đà Lạt, Lâm Đồng 670000, Việt Nam **[PHIẾU]** |
| Người liên hệ | Thu Phương **[PHIẾU]** (không hiển thị công khai trên web trừ khi khách yêu cầu) |
| SĐT / Zalo | **0799 995 952** **[PHIẾU]** |
| Facebook Page | https://www.facebook.com/profile.php?id=61553072083077 **[PHIẾU]** |
| Google Maps | https://maps.app.goo.gl/Niu2x7rxw8mJh8s26 **[PHIẾU]** |
| Logo (Drive) | https://drive.google.com/drive/u/0/folders/1EhmWrXDtV6Mh-kW5tHRPEhmXJyt-5Id6 **[PHIẾU]** |
| Ảnh / tư liệu (Drive) | Cùng thư mục Drive như logo **[PHIẾU]** |
| Instagram | **[THIẾU]** — phiếu yêu cầu nút Instagram nhưng không có link. Tạm hiện nút **TikTok** thay chỗ (tự đổi khi điền `site.links.instagram`) |
| TikTok | `lumie.nails` → https://www.tiktok.com/@lumie.nails **[DANH THIẾP]** (ảnh danh thiếp trong thư mục Drive) |
| Slogan | **"Nails xinh – Tự tin – Toả sáng"** **[DANH THIẾP]** |
| Giờ mở cửa | **[THIẾU]** |
| Email | **[THIẾU]** |

### Link liên hệ chuẩn (dùng thống nhất toàn site) **[SUY RA]**
| Kênh | Link |
|---|---|
| Gọi | `tel:0799995952` |
| Zalo | `https://zalo.me/0799995952` |
| Messenger | `https://m.me/61553072083077` |
| Facebook | `https://www.facebook.com/profile.php?id=61553072083077` |
| Instagram | `null` + TODO — chưa có thì nút nổi hiện TikTok thay |
| TikTok | `https://www.tiktok.com/@lumie.nails` |
| Chỉ đường | `https://maps.app.goo.gl/Niu2x7rxw8mJh8s26` |
| Bản đồ nhúng | `https://maps.google.com/maps?q=26+Lý+Tự+Trọng,+Xuân+Hương,+Đà+Lạt&hl=vi&z=17&output=embed` (đã mã hoá URL trong `data/site.ts`) |

---

## 3. Mục tiêu website

- **Mục tiêu chính [PHIẾU]:** Giới thiệu công ty / dịch vụ.
- **Mục tiêu phụ [SUY RA]:** chuyển khách xem web thành khách đặt lịch (qua form đặt lịch, Zalo, Messenger, gọi điện).
- **Ngôn ngữ [PHIẾU]:** Chỉ **Tiếng Việt**.

## 4. Khách hàng mục tiêu **[PHIẾU]**

Nữ 18–35 tuổi ở Đà Lạt: sinh viên, nhân viên văn phòng, khách du lịch — thích mẫu nail **dễ thương, chỉn chu** và **không gian riêng tư**.

→ Hệ quả thiết kế **[SUY RA]**: ưu tiên mobile (đa số xem trên điện thoại, đến từ Facebook/Zalo/Maps); hình ảnh mẫu nail là trọng tâm; nút đặt lịch/liên hệ luôn trong tầm tay; câu chữ thân thiện, ngắn gọn.

## 5. Điểm mạnh / khác biệt (USP) **[PHIẾU]**

1. Định vị **"Nail art • Luxury care • Private space"**: không gian riêng, chăm sóc kỹ.
2. Mẫu nail theo xu hướng: style **bánh kẹo, mắt mèo, charm**; khách **tự phối** được.
3. **Nail, mi, gội ở cùng một chỗ.**
4. Nhận đặt lịch qua inbox và khách vãng lai (**"Walk-in welcome"**).
5. **100% đề xuất trên 8 đánh giá** (Facebook).

> Tagline "Nail art • Luxury care • Private space" và "Walk-in welcome" giữ nguyên tiếng Anh như khách đang dùng. Con số "100% đề xuất / 8 đánh giá" giữ đúng, không làm tròn hay phóng đại.

---

## 6. Dịch vụ chính **[PHIẾU]**

| # | Nhóm | Hạng mục chi tiết |
|---|---|---|
| 1 | **Dịch vụ nail** | Cắt da, sơn gel / sơn thạch, úp móng, tạo form gel BIAB |
| 2 | **Trang trí nail** | Mắt mèo, tráng gương, ombre, French, loang, đính đá/charm, nặn, vẽ theo yêu cầu |
| 3 | **Combo nail** | (chi tiết combo **[THIẾU]**) |
| 4 | **Mi** | Nối mi, uốn mi |
| 5 | **Gội & chăm sóc** | Gội đầu, rửa mặt, đắp mặt nạ |

---

## 7. Chức năng bắt buộc **[PHIẾU]**

### F1. Bảng giá theo nhóm
- 4 nhóm theo phiếu: **Nail · Trang trí · Combo · Gội & Mi**.
- Dạng tab/segmented chọn nhóm, mỗi nhóm là danh sách `Tên dịch vụ ……… Giá`.
- ⚠️ **Giá [THIẾU]**: phiếu không có bảng giá. Dùng giá **placeholder hợp lý** cho demo, ghi rõ trên UI dòng *"Giá tham khảo — vui lòng liên hệ để báo giá chính xác"*, và trong code đánh dấu `// TODO: giá thật từ khách`.
- Có nút "Đặt lịch" dẫn tới form đặt lịch (điền sẵn dịch vụ nếu được).

### F2. Bộ sưu tập mẫu nail, có lọc theo kiểu
- Lưới ảnh (masonry hoặc grid vuông), bộ lọc chip: **Tất cả · Mắt mèo · Tráng gương · Charm · Ombre · French · Loang · Bánh kẹo · Vẽ/Nặn** (bám danh sách trang trí ở mục 6 + USP).
- Bấm ảnh mở lightbox (đã có sẵn class `.lightbox-fade` trong `globals.css`), có nút "Đặt mẫu này" → form đặt lịch.
- Ảnh lấy từ Drive của khách; khi chưa có ảnh thật dùng ảnh placeholder và đánh dấu TODO.

### F3. Đặt lịch online
- Form tối thiểu: **Họ tên\***, **SĐT\***, **Dịch vụ\*** (chọn nhiều, theo 5 nhóm), **Ngày\***, **Giờ\***, Mẫu tham khảo (tùy chọn, tự điền khi bấm "Đặt mẫu này"), Ghi chú.
- Validate: SĐT Việt Nam 10 số bắt đầu bằng 0; ngày không được ở quá khứ.
- **Không có backend [SUY RA]** (demo): khi gửi → hiện thông báo thành công + gợi ý gửi nhanh qua Zalo/Messenger (tạo nội dung tin nhắn sẵn từ dữ liệu form). Không giả vờ đã "lưu vào hệ thống".
- Ghi chú "Walk-in welcome — khách ghé trực tiếp vẫn được phục vụ".

### F4. Nút liên hệ: Gọi, Zalo, Messenger, Instagram
- Cụm nút nổi (floating) góc phải dưới, hiển thị trên mọi trang, không che nội dung quan trọng trên mobile.
- Đồng thời có trong header/footer và section Liên hệ.

### F5. Google Maps
- Bản đồ nhúng (iframe, `loading="lazy"`) + địa chỉ + nút "Chỉ đường".

---

## 8. Cấu trúc trang **[SUY RA]**

Một trang chủ dạng landing (one-page, cuộn theo section, menu neo `#id`):

| Thứ tự | Section | `id` | Nội dung |
|---|---|---|---|
| 1 | Header | — | Logo, menu neo, nút "Đặt lịch" |
| 2 | Hero | `trang-chu` | Lumie.nails + tagline "Nail art • Luxury care • Private space", ảnh nail nổi bật, CTA "Đặt lịch ngay" + "Xem mẫu nail" |
| 3 | Giới thiệu / Vì sao chọn Lumie | `gioi-thieu` | 4–5 USP ở mục 5 |
| 4 | Dịch vụ | `dich-vu` | 5 nhóm dịch vụ ở mục 6 |
| 5 | Bảng giá | `bang-gia` | F1 |
| 6 | Bộ sưu tập | `bo-suu-tap` | F2 |
| 7 | Đánh giá | `danh-gia` | "100% đề xuất • 8 đánh giá" + link xem trên Facebook (không bịa nội dung review) |
| 8 | Đặt lịch | `dat-lich` | F3 |
| 9 | Liên hệ & Bản đồ | `lien-he` | F4 + F5 + giờ mở cửa (placeholder) |
| 10 | Footer | — | Logo, địa chỉ, SĐT, mạng xã hội, © Lumie.nails |
| — | Floating contact | — | F4 |

---

## 9. Màu sắc & phong cách **[PHIẾU]**

> "Đen trắng tối giản theo logo và menu, điểm thêm hồng phấn/kem theo ảnh mẫu móng. Phong cách **dễ thương nhưng sang**."

### Bảng màu chuẩn **[SUY RA]** (định nghĩa làm token trong `app/globals.css`, không hard-code chỗ khác)
| Token | Hex | Vai trò |
|---|---|---|
| `--color-ink` | `#111111` | Chữ chính, nền khối đen, nút chính |
| `--color-paper` | `#FFFFFF` | Nền chính |
| `--color-cream` | `#FAF6F0` | Nền section xen kẽ |
| `--color-line` | `#EFE8DC` | Đường viền (đã có trong globals.css) |
| `--color-blush` | `#F4D9DC` | Hồng phấn — điểm nhấn, chip đang chọn, badge |
| `--color-blush-deep` | `#D9A3AA` | Hồng đậm — hover, icon nhấn |
| `--color-muted` | `#6B6B6B` | Chữ phụ |
| `--color-rose` | `#9E5A64` | **Chữ hồng** trên nền trắng/kem (eyebrow, nhãn, dấu *, chữ lỗi) — 5.12:1 / 4.76:1 |
| `--color-line-strong` | `#8E857A` | Viền control tương tác (ô input, chip chọn dịch vụ) — 3.63:1 trên trắng |
| `--shadow-soft` / `--shadow-soft-lg` | (bóng nhiều lớp) | Soft UI: thẻ, nút, ô nổi — dùng `shadow-soft`, hover `shadow-soft-lg` |

Tỉ lệ dùng màu: ~70% trắng/kem, ~20% đen, ≤10% hồng. Hồng chỉ để **điểm**, không phủ nền lớn.

### Typography **[SUY RA]**
- Tiêu đề: font serif thanh lịch có hỗ trợ tiếng Việt (vd. `Playfair Display` hoặc `Cormorant Garamond`).
- Nội dung: sans-serif hỗ trợ tiếng Việt (vd. `Be Vietnam Pro`).
- Bắt buộc `subsets: ["latin", "vietnamese"]` khi dùng `next/font/google`.

### Cảm giác
Tối giản, nhiều khoảng trắng, bo góc mềm, ảnh lớn, hoạ tiết nhỏ dễ thương (nơ, ngôi sao, trái tim nét mảnh) dùng tiết chế. Hiệu ứng nhẹ bằng hệ `data-reveal` sẵn có.

---

## 10. Việc còn thiếu — cần hỏi sale (Khánh Duy)

- [ ] Bảng giá thật từng dịch vụ + chi tiết các gói combo
- [ ] Giờ mở cửa
- [ ] Link Instagram (đang tạm hiện TikTok)
- [ ] Ảnh mẫu không chữ ký TeePyy (hoặc xác nhận giữ chữ ký) — 13 ảnh
- [ ] Ảnh thật cho dịch vụ Mi và Gội & chăm sóc
- [ ] Xác nhận dùng ảnh banner Hero (`hero-banner`, có dấu hiệu ảnh AI) hay thay bằng ảnh thật của tiệm
- [ ] Xác nhận "Lumie Nailroom – 04 Hải Thượng" có phải cơ sở khác của cùng chủ không
- [x] Logo + ảnh mẫu nail từ Drive — đã có ở `public/images/` (30/11/2026)
- [ ] Nội dung giới thiệu tiệm (nếu có)
- [ ] Website tham khảo khách thích (phiếu để trống)
- [ ] Lưu ý / điều cần tránh (phiếu để trống)
- [ ] Đặt lịch có cần gửi về đâu thật không (Zalo OA, email, Google Sheet...) hay demo là đủ

## 11. Tiêu chí hoàn thành demo (Definition of Done)

- [ ] Đủ 5 chức năng F1–F5, chạy đúng trên mobile (360px) và desktop (≥1280px)
- [ ] Mọi link Gọi/Zalo/Messenger/Maps mở đúng
- [ ] Toàn bộ chữ hiển thị tiếng Việt có dấu chuẩn, không lỗi font
- [ ] `<html lang="vi">`, metadata title/description đúng tên Lumie.nails
- [ ] Logo thật (không còn `temp-logo.png`) nếu đã có quyền Drive
- [ ] `npm run lint` và `npm run build` không lỗi
- [ ] Deploy, dán link demo vào phiếu, chọn "Xong - chờ sale gửi"

## 12. Nhật ký thay đổi yêu cầu

| Ngày | Thay đổi | Nguồn |
|---|---|---|
| 30/11/2026 | Tạo tài liệu từ Phiếu Dev 81 | Phiếu PDF |
| 30/11/2026 | Thêm mục 13 – đặc tả giao diện landing page (màu 70-20-10, spacing, định mức từng section, chống rớt chữ, màn hình lớn, phân loại ảnh) | Mô tả thiết kế dev gửi |
| 30/11/2026 | Bổ sung TikTok `lumie.nails` + slogan "Nails xinh – Tự tin – Toả sáng" từ danh thiếp; nút Instagram tạm thay bằng TikTok | Ảnh danh thiếp trong Drive |
| 30/11/2026 | Rà soát "AI slop" (skill ui-taste): bỏ eyebrow + chữ nghiêng lặp ở mọi tiêu đề, bỏ số 01–05 và nhãn "Dịch vụ chủ lực", bỏ hover trên thẻ không bấm được, bỏ hoạ tiết nhấp nháy/ping/blur/glass, bỏ 3 ô liên hệ trong Bảng giá, 100% chỉ hiển thị lớn ở Đánh giá, tiêu đề căn trái/split và viết theo nội dung thật. Xem CLAUDE.md R14 | Kiểm tra ui-taste |
| 30/11/2026 | Áp hệ style (mục 13.6): Minimalist Monochrome bo mềm + Soft UI Evolution + Bento + Social Proof (số thật) + Micro-interactions + Accessible & Ethical. Thêm token `rose`, `line-strong`, `shadow-soft(-lg)`; quy tắc tương phản 13.7; About đủ 5 USP; Dịch vụ dạng Bento 2 ô lớn + 3 ô nhỏ | Phân tích style của dev (styles.csv) |
| 30/11/2026 | Favicon/icon tab dùng logo chính (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`) | Yêu cầu dev |
| 30/11/2026 | Đặt lịch: không có backend → màn hình kết quả nói "thông tin đã sẵn sàng" + gửi qua Zalo/Messenger, không nói "đã nhận/đã xác nhận" | Rule R3 |
| 30/11/2026 | Hero làm lại theo bố cục "interface grid" (tham khảo Halide topo hero): hàng trên tagline + địa chỉ, tiêu đề lớn ở giữa (blend difference đè lên ảnh), hàng dưới đoạn dẫn + nút; ảnh `hero-banner` nghiêng 3D + vòng đồng mức mảnh, parallax theo chuột (tắt khi reduced-motion / màn cảm ứng). Không lấy nền đen, grain, màu cam, nút cắt góc, vạch cuộn chạy vô hạn của bản gốc (trái R5/R14) | Yêu cầu dev |
| 30/11/2026 | Nới R14: tiêu đề section được phép căn giữa (`SectionHeading align="center"`). Áp dụng trước cho Bộ sưu tập: tiêu đề + dải chip lọc căn giữa | Yêu cầu dev |
| 30/11/2026 | Dịch vụ (desktop > 1025px): carousel "circular split roll" — section ghim khi cuộn, tên 5 nhóm (trái) và thẻ dịch vụ (phải) xoay theo quỹ đạo tròn, mục focus to/rõ/nằm trên. Viết bằng JS thuần + sticky (không GSAP, theo R5). ≤ 1025px hoặc reduced motion: giữ lưới Bento | Yêu cầu dev (tham khảo component CircularSplitRoll) |
| 30/11/2026 | Giới thiệu: bỏ Bento, đổi sang cụm ảnh so le (trái) + danh sách 5 USP (phải). Mặc định ảnh trắng đen; hover / focus / chạm một USP → USP đó đậm lên, ảnh tương ứng hiện màu gốc, ảnh khác mờ đi. Mỗi USP là nút thật (`aria-pressed`) — không phải hover giả (R14) | Yêu cầu dev (ảnh tham khảo) |
| 30/11/2026 | Bảng giá: danh sách giá kiểu menu (tên nhóm in hoa + đường kẻ, tên trái – giá phải, ghi chú nhóm căn giữa cuối danh sách). Bấm tab → ảnh minh hoạ bên trái đổi theo nhóm (`imageId` trong `priceGroups`, Gội & Mi tạm dùng minh hoạ nét vẽ). Giá vẫn định dạng `150.000đ` (R4), không dùng `K` | Yêu cầu dev (ảnh tham khảo) |
| 30/11/2026 | Bộ sưu tập: tab "Tất cả", Charm, French, Bánh kẹo, Vẽ/Nặn giữ lưới + phân trang; 4 tab Mắt mèo, Tráng gương, Ombre, Loang hiện tất cả ảnh dạng "xoè quạt" (ảnh bung từ một chồng ra các hàng chia đều, nghiêng nhẹ, hover phóng to + nổi lên; bấm vẫn mở lightbox → "Đặt mẫu này"). CSS transition + JS thuần, không framer-motion (R5); không làm kéo thả ảnh (chặn cuộn trên mobile) | Yêu cầu dev (tham khảo component PhotoGallery) |

## 13. Đặc tả giao diện landing page (đã duyệt 30/11/2026)

Phong cách: **"dễ thương nhưng sang"** — minimalist kết hợp nét vẽ tay tinh nghịch lấy từ logo (ngôi sao 4 cánh ✦, trái tim, nhánh lá, khung tròn lượn sóng). Hoạ tiết là SVG trong `components/ui/Deco.tsx`.

### 13.1 Màu: tỉ lệ 70 – 20 – 10
- ~70% trắng `#FFFFFF` + kem `#FAF6F0` · ~20% đen mực `#111111` (chữ chính, nút CTA, khối tương phản) · **≤10% hồng** `#F4D9DC` / `#D9A3AA` (chỉ chip đang chọn, badge nhỏ, hover, hoạ tiết).
- Hồng đậm `#D9A3AA` **không dùng làm màu chữ** trên nền trắng (thiếu tương phản) — chữ lỗi dùng màu đen + chấm hồng.

### 13.2 Khoảng cách
| Thông số | Mobile | Desktop |
|---|---|---|
| Padding dọc section | 56–80px | 88–120px (theo bảng 13.3) |
| Tiêu đề section → nội dung | 28–32px (`mb-8`) | 40–48px (`lg:mb-12`) |
| Khoảng cách thẻ (gap) | 16–20px | 24–32px |
| Bo góc thẻ | 16–20px, viền 1px `#EFE8DC` | như mobile |
| Bề rộng đoạn mô tả | ≤ 36rem (~540–600px, 10–12 từ/dòng) — class `.measure` | |

Nhịp nền luân phiên, ngắt nhịp bằng đường kẻ mảnh có ✦ ở giữa (`components/ui/StarDivider.tsx`) ở mép trên các section nền trắng nằm sau section nền kem.

### 13.3 Bảng định mức từng section
| # | Section | Tiêu đề | Nội dung | Padding PC / Mobile | Nền |
|---|---|---|---|---|---|
| 1 | Hero `#trang-chu` | 8–12 từ | 20–28 từ dẫn | 88 / 56px · **vừa khít 1 màn hình** | paper |
| 2 | Giới thiệu & USP `#gioi-thieu` (cụm ảnh trái + danh sách 5 USP phải) | 6–10 từ | 14–20 từ / thẻ | 104 / 64px | cream |
| 3 | 5 nhóm dịch vụ `#dich-vu` | 5–8 từ | 15–22 từ / nhóm | 112 / 72px | paper |
| 4 | Bảng giá `#bang-gia` (Segmented 4 tab, đường chấm dẫn) | 5–8 từ | Tên + giá tham khảo | 104 / 64px | cream |
| 5 | Bộ sưu tập `#bo-suu-tap` (chip lọc + lightbox) | 5–8 từ | 12–18 từ dẫn | 112 / 72px | paper |
| 6 | Đánh giá `#danh-gia` (khối đen bo góc lớn) | 5–8 từ | 20–30 từ + số liệu gốc | 88 / 56px | ink |
| 7 | Đặt lịch `#dat-lich` | 5–8 từ | 18–25 từ hướng dẫn | 112 / 72px | cream |
| 8 | Liên hệ & bản đồ `#lien-he` | 5–8 từ | NAP + chỉ đường | 96 / 60px | paper |
| 9 | Footer | Tên thương hiệu | 25–35 từ | 56 / 44px | cream |

### 13.4 Chữ và màn hình
- **Không để 1 chữ rớt một mình ở dòng cuối** của mọi đoạn văn, trên mọi màn hình (desktop, tablet, mobile).
- **Không có khoảng trống thừa trên màn hình lớn**: từ 1600px cỡ chữ gốc tăng dần (16px → 22px ở 2560px), khung nội dung tính theo rem nên giãn theo.
- Hero vừa khít 1 màn hình ở mọi thiết bị (desktop dùng container query, mobile tính theo `svh`).

### 13.5 Ảnh
- Ảnh nail thật lấy từ Drive khách, đã nén + đổi tên ở `public/images/gallery/` (39 ảnh). Thư mục gốc `public/images/library/` giữ nguyên làm bản lưu.
- Hero: `public/images/hero-banner.jpg` (cắt + nén từ `hero-banner.png` dev gửi, đã cắt bỏ dấu ✦ watermark góc phải dưới) — đặt trên "mặt bàn" nghiêng 3D có parallax theo chuột (`components/sections/HeroCanvas.tsx`). **Cần xác nhận với khách**: ảnh có dấu hiệu là ảnh AI tạo, không phải mẫu làm tại tiệm. // TODO: thay ảnh thật nếu khách không đồng ý
- **13 ảnh có chữ ký "Thu Phuong / TeePyy Nail Salon"** (đánh dấu `signed: true` trong `data/gallery.ts`) — đang xếp cuối bộ sưu tập. **Cần hỏi khách** giữ chữ ký hay gửi ảnh gốc.
- **KHÔNG dùng** 3 ảnh thương hiệu "Lumie Nailroom" (`678593153…`, `679297792…`, `683246510…`): ghi địa chỉ **04 Hải Thượng** và SĐT khác phiếu, kèm khuyến mãi 30% chưa xác nhận. Cũng không dùng 5 ảnh có watermark "Lumie Nailroom" + ảnh ghép.
- **Mi** và **Gội & chăm sóc** chưa có ảnh thật → dùng minh hoạ nét vẽ tay (TODO thay ảnh thật).
- Logo: `public/images/logo/lumie-logo.png` (mực đen, nền trong suốt) và `lumie-logo-white.png` (cho nền đen), tách từ `main-logo.jpg`.

### 13.6 Hệ style (theo styles.csv của skill ui-ux-pro-max)
| Mức | Style | Áp dụng ở đâu | Điều chỉnh so với CSV |
|---|---|---|---|
| Chính – "sang" | **Minimalist Monochrome** (70) | Khung tổng thể: đen trên trắng, serif tiêu đề, kẻ mảnh, khối đen nhấn (thẻ "Nail–Mi–Gội", section Đánh giá), ảnh nail là nguồn màu | **Bỏ** radius 0px, bỏ "không shadow", bỏ đổi trạng thái tức thì → bo 12–16px, transition 200–300ms |
| Chính – "dễ thương" | **Soft UI Evolution** (19) | Thẻ, chip, nút, form: bo mềm, `shadow-soft` nhiều lớp, focus rõ | Palette hồng → dùng `blush` của Lumie |
| Bổ trợ | **Bento Box Grid** (39) | Dịch vụ: Nail + Trang trí ô lớn, Combo / Mi / Gội ô nhỏ (bản ≤ 1025px / reduced motion; desktop dùng carousel quỹ đạo tròn — xem nhật ký 30/11) | **Không hover** trên ô chỉ để đọc (CSV gợi ý scale 1.02 — bỏ vì gây hiểu nhầm là bấm được) |
| Bổ trợ | **Social Proof-Focused** (24) | Chỉ "100% đề xuất • 8 đánh giá" + link Facebook | Không carousel, không avatar, không count-up |
| Bổ trợ | **Micro-interactions** (16) | Chip lọc, tab giá, lightbox, "Đặt mẫu này" điền form, tin nhắn soạn sẵn, nút nổi: `active:scale` khi bấm, 200ms | — |
| Nền tảng | **Accessible & Ethical** (8) | Focus ring 3px, skip link, vùng chạm 44px, chữ ≥12px, reduced motion | — |

**Hoạ tiết**: chỉ vòng lượn sóng + nhánh lá (trích từ logo) và ✦ tĩnh trong đường phân cách; nét **đen** 1–1.5px, không animation lặp — "dễ thương" đến từ hình dáng, không đến từ màu hay hiệu ứng (CLAUDE.md R14).

**Style cần tránh:** Claymorphism (9/82), Y2K (40), Memphis (44), Gen Z Chaos (57), Exaggerated Minimalism (47 – letter-spacing âm làm chồng dấu tiếng Việt), Neumorphism (2), Nature Distilled (61).

### 13.7 Quy tắc tương phản (đã đo)
| Cặp | Tỉ lệ | Quy tắc |
|---|---|---|
| ink trên trắng / blush | 18.88 / 14.21 | Đạt — **chữ trên nền blush luôn là ink** |
| muted trên trắng / kem | 5.33 / 4.95 | Đạt · **không** dùng muted trên blush (4.01) |
| blush-deep trên trắng | 2.15 | **Không dùng làm chữ hay icon mang nghĩa** — chỉ nền (chữ ink, 8.78) hoặc hoạ tiết trang trí |
| rose trên trắng / kem | 5.12 / 4.76 | Màu duy nhất cho **chữ hồng** trên nền sáng |
| blush trên ink | 14.21 | Chữ hồng trên khối đen — cách dùng hồng an toàn và "sang" nhất |
| line-strong trên trắng | 3.63 | Viền ô input / chip chọn (yêu cầu ≥ 3:1) — `line` (1.22) chỉ cho viền trang trí |
| Icon nhấn | — | Dùng **ink**, không dùng blush-deep |
