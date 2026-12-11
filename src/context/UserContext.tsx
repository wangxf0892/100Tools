"use client";

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import type { SupabaseClient, User, Session } from "@supabase/supabase-js";
import { createBrowserClient, Profile } from "@/lib/supabase";

/**
 * 用户与积分全局状态 Context
 * - 管理 Supabase Auth session
 * - 管理用户 credits
 * - 提供扣费 / 充值能力
 */

type UserContextValue = {
  user: User | null;
  session: Session | null;
  credits: number;
  loading: boolean;
  showTopUpModal: boolean;
  setShowTopUpModal: (v: boolean) => void;
  refreshCredits: () => Promise<void>;
  deductCredit: (amount: number) => Promise<boolean>;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

// 全局共享一个浏览器端 client（React Context 层面复用）
let cachedClient: SupabaseClient | null = null;
function getClient(): SupabaseClient {
  if (!cachedClient) cachedClient = createBrowserClient();
  return cachedClient;
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [credits, setCredits] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [showTopUpModal, setShowTopUpModal] = useState(false);

  /** 拉取当前用户 credits */
  const refreshCredits = useCallback(async () => {
    if (!user) {
      setCredits(0);
      return;
    }
    try {
      const supabase = getClient();
      const { data, error } = await supabase
        .from("profiles")
        .select("credits")
        .eq("id", user.id)
        .single<Profile>();

      if (error) {
        console.warn("[UserContext] refreshCredits failed:", error.message);
        return;
      }
      setCredits(data?.credits ?? 0);
    } catch (err) {
      console.warn("[UserContext] refreshCredits exception:", err);
    }
  }, [user]);

  /** 扣费：积分充足扣减返回 true，不足触发充值弹窗返回 false */
  const deductCredit = useCallback(
    async (amount: number): Promise<boolean> => {
      if (!user) {
        setShowTopUpModal(true);
        return false;
      }
      if (credits < amount) {
        setShowTopUpModal(true);
        return false;
      }
      try {
        const supabase = getClient();
        const { data, error } = await supabase
          .from("profiles")
          .update({ credits: credits - amount })
          .eq("id", user.id)
          .select("credits")
          .single<Profile>();

        if (error) {
          console.warn("[UserContext] deductCredit update failed:", error.message);
          // 更新失败时回查当前值
          await refreshCredits();
          return false;
        }
        setCredits(data?.credits ?? credits - amount);
        return true;
      } catch (err) {
        console.warn("[UserContext] deductCredit exception:", err);
        return false;
      }
    },
    [user, credits, refreshCredits]
  );

  const signIn = useCallback(async () => {
    const supabase = getClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: typeof window !== "undefined" ? window.location.origin : undefined },
    });
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getClient();
    await supabase.auth.signOut();
    setCredits(0);
  }, []);

  // 初始化：读取 session + 订阅 auth 状态变化
  useEffect(() => {
    const supabase = getClient();
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        // 异步拉取积分
        supabase
          .from("profiles")
          .select("credits")
          .eq("id", data.session.user.id)
          .single<Profile>()
          .then(({ data: profile }) => {
            setCredits(profile?.credits ?? 0);
          });
      }
      setLoading(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
        setUser(newSession?.user ?? null);
        if (newSession?.user) {
          supabase
            .from("profiles")
            .select("credits")
            .eq("id", newSession.user.id)
            .single<Profile>()
            .then(({ data: profile }) => {
              setCredits(profile?.credits ?? 0);
            });
        } else {
          setCredits(0);
        }
      }
    );

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  // 提供给子组件的统一值
  const value: UserContextValue = {
    user,
    session,
    credits,
    loading,
    showTopUpModal,
    setShowTopUpModal,
    refreshCredits,
    deductCredit,
    signIn,
    signOut,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

/** 获取 UserContext 的 hook */
export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser 必须在 UserProvider 内部使用");
  return ctx;
}
