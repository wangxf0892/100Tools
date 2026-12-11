import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase 配置 - 单一真相来源
 * 浏览器端只读取 NEXT_PUBLIC_ 前缀变量
 * 服务端可读全部变量
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// 配置断言：URL 和 Anon Key 是必须的
if (!supabaseUrl) {
  console.warn("[supabase] NEXT_PUBLIC_SUPABASE_URL 未配置，客户端将无法连接");
}
if (!supabaseAnonKey) {
  console.warn("[supabase] NEXT_PUBLIC_SUPABASE_ANON_KEY 未配置，客户端将无法连接");
}

/**
 * 浏览器端 / 组件中使用的 Supabase Client（带 anon key）
 * 每次调用返回新实例，保证不会跨请求共享状态
 */
export function createBrowserClient(): SupabaseClient {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Supabase 浏览器端配置缺失：请设置 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY"
    );
  }
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

/**
 * 服务端 / Route Handler 中使用的 Supabase Client
 * 使用 service_role key 以获得全库访问权限（绕过 RLS）
 * 安全注意：不要暴露到客户端
 */
export function createServerClient(): SupabaseClient {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error(
      "Supabase 服务端配置缺失：请设置 NEXT_PUBLIC_SUPABASE_URL 和 SUPABASE_SERVICE_ROLE_KEY"
    );
  }
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * 类型导出
 */
export type Profile = {
  id: string;
  email: string | null;
  credits: number;
  created_at: string;
};
