import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

/**
 * POST /api/newsletter
 * 首页 Lead Magnet 邮箱订阅
 * body: { email: string }
 */

export async function POST(request: Request) {
  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body?.email?.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  try {
    const supabase = createServerClient();
    const { error } = await supabase.from("newsletter_subscribers").insert({
      email,
      source: "homepage",
    });

    if (error) {
      if (error.code === "23505") {
        // 唯一约束冲突 = 已订阅
        return NextResponse.json({ ok: true, already_subscribed: true });
      }
      console.error("[newsletter] insert failed:", error.message);
      return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[newsletter] exception:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
