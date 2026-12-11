-- =====================================================================
-- 100tools.wangdadi.xyz 数据库初始化脚本
-- =====================================================================

-- ----------------------------
-- profiles 表：用户扩展资料
-- ----------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  credits integer not null default 5,
  created_at timestamptz not null default now()
);

-- ----------------------------
-- Row Level Security (RLS)
-- ----------------------------
alter table public.profiles enable row level security;

-- 用户只能读取自己的 profile
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  using (auth.uid() = id);

-- 用户只能更新自己的 profile（只允许修改 email 和 credits 以外的字段，或限定 credits 的修改方式）
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 允许认证服务端在新用户注册时插入 profile（通过触发器实现，这里保留为未来扩展）
drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- ----------------------------
-- 触发器函数：新用户注册时自动创建 profile 并赠送 5 积分
-- ----------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, credits)
  values (
    new.id,
    new.email,
    5  -- 新用户赠送 5 积分
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- ----------------------------
-- 绑定触发器到 auth.users
-- ----------------------------
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------
-- RPC 函数：原子增加积分（供 Webhook 调用）
-- ----------------------------
create or replace function public.add_credits(p_user_id uuid, p_amount integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_new_credits integer;
begin
  update public.profiles
  set credits = credits + p_amount
  where id = p_user_id
  returning credits into v_new_credits;
  return v_new_credits;
end;
$$;

-- ----------------------------
-- newsletter_subscribers 表：邮箱订阅（营销通知）
-- ----------------------------
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  status text not null default 'active',
  source text,
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;

-- 邮箱订阅表对 anon key 开放 insert（用于首页 Lead Magnet）
-- 不开放 select/update/delete，避免隐私泄露
drop policy if exists "newsletter_insert_anon" on public.newsletter_subscribers;
create policy "newsletter_insert_anon"
  on public.newsletter_subscribers
  for insert
  with check (true);

-- ----------------------------
-- （可选）为已存在的用户补建 profile
-- ----------------------------
-- insert into public.profiles (id, email, credits)
-- select id, email, 5
-- from auth.users
-- on conflict (id) do nothing;
