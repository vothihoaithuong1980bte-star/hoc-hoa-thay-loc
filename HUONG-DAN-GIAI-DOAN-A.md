# Hướng dẫn Giai đoạn A — Mã lớp + theo dõi từ xa

**Mã lớp:** `H10-26`  
**Email đề xuất tạo tài khoản:** locmkhai@gmail.com  
**PIN giáo viên (mặc định):** `loc2026` (đổi trong `config.js` nếu cần)

---

## Bước 1 — Tạo Supabase (một lần)

1. Vào [https://supabase.com](https://supabase.com) → **Start your project** bằng email `locmkhai@gmail.com`.
2. **New project** → đặt tên (vd. `hoc-hoa-thay-loc`) → chọn mật khẩu database → Create.
3. Vào **Project Settings** (biểu tượng bánh răng) → **API**:
   - Copy **Project URL** → dán vào `config.js` mục `SUPABASE_URL`
   - Copy **anon public** key → dán vào `config.js` mục `SUPABASE_ANON_KEY`
4. Vào **SQL Editor** → **New query** → dán toàn bộ nội dung file `supabase-schema.sql` → **Run**.

Khi `SUPABASE_URL` và `SUPABASE_ANON_KEY` đã có trong `config.js`, web sẽ lưu tiến độ lên đám mây.

---

## Bước 2 — Đưa web lên Netlify

### Cách nhanh (kéo thả)

1. Vào [https://app.netlify.com](https://app.netlify.com) (cùng email nếu muốn).
2. **Sites** → **Add new site** → **Deploy manually**.
3. Kéo **cả thư mục** site (sau khi đã sửa `config.js`) vào khung deploy.
4. Nhận link dạng `https://xxxx.netlify.app`.

### Lần sau cập nhật bài mới

- Sửa / thêm file bài → kéo thả lại thư mục (hoặc **Deploys** → drag & drop).
- Hoặc nối GitHub để mỗi lần đẩy code Netlify tự publish.

---

## Bước 3 — Gửi cho học sinh

Gửi tin nhắn mẫu:

> Các em vào link: `https://(link-netlify-của-thầy)`  
> Chọn **Vào lớp** (hoặc mở bài học).  
> **Mã lớp:** `H10-26`  
> **Họ tên:** ghi đúng họ tên của em.

HS nhập đúng mã + tên → học bài / làm trắc nghiệm → tiến độ được ghi nhận.

---

## Bước 4 — Giáo viên theo dõi

1. Mở `https://(link)/theo-doi.html`
2. Nhập **PIN giáo viên** (mặc định `loc2026`)
3. Xem danh sách HS: bài đã mở, mục đã xem, điểm từng phần TN
4. Bấm **Làm mới** khi cần cập nhật

---

## Kiểm tra nhanh trước khi gửi lớp

| Kiểm tra | Kỳ vọng |
|----------|---------|
| `config.js` đã có URL + anon key | Trang Theo dõi hiện “Đám mây: đã kết nối” |
| Vào `vao-lop.html` với mã `H10-26` + tên thử | Vào được trang chủ / bài học |
| Mã lớp sai | Báo lỗi, không vào |
| Học 1 mục ≥ 2 giây + chấm TN | Hiện trên Theo dõi |
| Máy / trình duyệt khác (cùng cloud) | Vẫn thấy HS đó |

---

## File quan trọng

| File | Việc của thầy |
|------|----------------|
| `config.js` | Mã lớp, PIN, URL + key Supabase |
| `supabase-schema.sql` | Chạy 1 lần trên Supabase |
| `vao-lop.html` | Form mã lớp + họ tên |
| `theo-doi.html` | Xem cả lớp (có PIN) |
| `netlify.toml` | Cấu hình deploy tĩnh |

---

## Lưu ý vận hành

- Chưa điền Supabase: web vẫn chạy **local** trên từng máy (không theo dõi từ xa).
- Mã lớp và PIN không phải mật khẩu ngân hàng — đủ cho lớp học; không chia sẻ PIN cho HS.
- Mỗi tuần thêm bài mới → deploy lại Netlify là xong.
