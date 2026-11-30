-- Chạy toàn bộ file này trong: Supabase → SQL Editor → New query → Run
-- Dùng cho lớp H10-26 (Học Hóa cùng Thầy Lộc)

create table if not exists student_progress (
  id uuid primary key default gen_random_uuid(),
  class_code text not null,
  student_name text not null,
  progress jsonb not null default '{}'::jsonb,
  last_active timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (class_code, student_name)
);

create index if not exists idx_student_progress_class
  on student_progress (class_code, last_active desc);

-- Cho phép web (anon key) đọc / ghi theo mã lớp (cổng bảo vệ là mã lớp + PIN GV)
alter table student_progress enable row level security;

drop policy if exists "class_read" on student_progress;
drop policy if exists "class_insert" on student_progress;
drop policy if exists "class_update" on student_progress;

create policy "class_read" on student_progress
  for select using (true);

create policy "class_insert" on student_progress
  for insert with check (true);

create policy "class_update" on student_progress
  for update using (true);

drop policy if exists "class_delete" on student_progress;
create policy "class_delete" on student_progress
  for delete using (true);

-- Danh sách lớp do giáo viên tự tạo / sửa (không cần sửa code)
create table if not exists class_list (
  code text primary key,
  name text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table class_list enable row level security;

drop policy if exists "class_list_read" on class_list;
drop policy if exists "class_list_write" on class_list;
drop policy if exists "class_list_update" on class_list;
drop policy if exists "class_list_delete" on class_list;

create policy "class_list_read" on class_list for select using (true);
create policy "class_list_write" on class_list for insert with check (true);
create policy "class_list_update" on class_list for update using (true);
create policy "class_list_delete" on class_list for delete using (true);

-- Lớp mặc định (chỉ thêm nếu chưa có)
insert into class_list (code, name)
values ('H10-26', 'Hóa 10 – Lớp mặc định')
on conflict (code) do nothing;
