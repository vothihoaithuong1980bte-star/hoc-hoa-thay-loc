/**
 * Cấu hình lớp & Supabase
 *
 * NHIỀU LỚP: thêm phần tử vào CLASSES (mỗi lớp một mã riêng).
 * Ví dụ: H10-26A, H10-26B.
 *
 * Deploy Netlify: luôn giữ URL + anon key đã điền (đừng đè file trống).
 */
window.HocHoaConfig = {
  /** Danh sách lớp được phép vào học */
  CLASSES: [
    { code: "H10-26", name: "Hóa 10 – Lớp mẫu (H10-26)" },
    // { code: "H10-26B", name: "Hóa 10 – Lớp 10B" },
  ],

  /** Mã mặc định (hiển thị gợi ý) — lấy lớp đầu trong CLASSES nếu trùng */
  CLASS_CODE: "H10-26",
  CLASS_NAME: "Hóa 10 – Năm học 2025–2026",
  TEACHER_EMAIL: "locmkhai@gmail.com",
  TEACHER_PIN: "loc2026",

  /** Điền sau khi tạo project Supabase — giữ khi deploy */
  SUPABASE_URL: "https://ppshafeslzzxpakzfnpb.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwc2hhZmVzbHp6eHBha3pmbnBiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc5MTc2MjgsImV4cCI6MjEwMzQ5MzYyOH0.LLORp_fuqrGk0df6n0ARy3zhFJBKbiSUv-mo1bT7fkw",
};
