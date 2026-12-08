-- =============================================
-- 智能任务管理系统：tasks 表 + 匿名读写策略
-- 在 Supabase SQL Editor 中整段执行一次即可
-- =============================================

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  priority text not null default '中' check (priority in ('高', '中', '低')),
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

alter table tasks enable row level security;

-- 课堂示例项目：允许 anon 角色读取任务
drop policy if exists "anon_read_tasks" on tasks;
create policy "anon_read_tasks" on tasks for select to anon using (true);

-- 允许 anon 新增任务
drop policy if exists "anon_insert_tasks" on tasks;
create policy "anon_insert_tasks" on tasks for insert to anon with check (true);

-- 允许 anon 更新任务（切换完成状态等）
drop policy if exists "anon_update_tasks" on tasks;
create policy "anon_update_tasks" on tasks for update to anon using (true) with check (true);

-- 允许 anon 删除任务
drop policy if exists "anon_delete_tasks" on tasks;
create policy "anon_delete_tasks" on tasks for delete to anon using (true);

-- 表级基础授权（RLS 策略之外，anon 角色还需显式 GRANT 才能访问表）
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table tasks to anon, authenticated;
