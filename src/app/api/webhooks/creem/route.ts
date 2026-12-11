import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

/**
 * Creem Webhook — 支付成功回调
 *
 * Creem 会在支付成功后向此 endpoint POST 一个 JSON payload。
 * 我们需要：
 *  1) 校验请求签名（防止伪造）
 *  2) 解析 payload，拿到 user_id（customer_id）
 *  3) 将 profiles.credits + 100
 *
 * 文档参考：https://creem.io/docs
 */

// Creem 每个套餐的 credits 数量（可扩展为按 product_id 映射不同面额）
const CREDITS_PER_PURCHASE = 100;

type CreemWebhookPayload = {
  id?: string;
  type?: string;
  event?: string;
  data?: {
    customer_id?: string;
    customerId?: string;
    product_id?: string;
    productId?: string;
    product_name?: string;
    status?: string;
    paid?: boolean;
    payment_status?: string;
    [key: string]: unknown;
  };
  customer_id?: string;
  [key: string]: unknown;
};

export async function POST(request: Request) {
  // ---- 1. 读取原始 body ----
  const rawBody = await request.text();
  let payload: CreemWebhookPayload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // ---- 2. 校验签名 ----
  const webhookSecret = process.env.CREEM_WEBHOOK_SECRET;
  if (webhookSecret) {
    const signature = request.headers.get("x-creem-signature") ?? request.headers.get("signature");
    if (!signature) {
      console.warn("[creem-webhook] Missing signature header");
      return NextResponse.json({ error: "Missing signature" }, { status: 401 });
    }

    // HMAC-SHA256 校验（具体 header / 算法以 Creem 官方文档为准）
    try {
      const crypto = require("crypto");
      const expected = crypto.createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
      if (signature !== expected) {
        // 某些实现带 timestamp 前缀，尝试裸签名比对
        const bareSig = signature.split(",").pop()?.split("=").pop();
        if (bareSig !== expected) {
          console.warn("[creem-webhook] Signature mismatch");
          return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
        }
      }
    } catch (e) {
      console.warn("[creem-webhook] Signature verification error:", e);
      return NextResponse.json({ error: "Signature verification failed" }, { status: 500 });
    }
  } else {
    // 未配置 secret 时警告但不阻断（方便开发）
    console.warn("[creem-webhook] CREEM_WEBHOOK_SECRET 未配置，跳过签名校验");
  }

  // ---- 3. 解析 user_id ----
  const data = payload.data ?? {};
  const userId =
    (data.customer_id as string | undefined) ??
    (data.customerId as string | undefined) ??
    (payload.customer_id as string | undefined);

  // 判断是否为支付成功事件
  const isPaid =
    data.paid === true ||
    data.payment_status === "paid" ||
    data.status === "paid" ||
    data.status === "completed";

  if (!userId) {
    console.warn("[creem-webhook] No customer_id in payload:", JSON.stringify(payload).slice(0, 300));
    return NextResponse.json({ error: "No customer_id" }, { status: 400 });
  }

  if (!isPaid) {
    // 不是支付成功事件，静默忽略
    console.log("[creem-webhook] Ignoring non-paid event:", data.status ?? data.payment_status);
    return NextResponse.json({ ok: true, skipped: true });
  }

  // ---- 4. 给用户加积分（通过 RPC 原子操作，避免并发竞争）----
  try {
    const supabase = createServerClient();

    const { data: updated, error } = await supabase.rpc("add_credits", {
      p_user_id: userId,
      p_amount: CREDITS_PER_PURCHASE,
    });

    if (error) {
      console.error("[creem-webhook] add_credits RPC failed:", error.message);
      return NextResponse.json({ error: "Failed to add credits" }, { status: 500 });
    }

    console.log("[creem-webhook] add_credits RPC →", userId, "new credits:", updated);
    return NextResponse.json({ ok: true, user_id: userId, credits_added: CREDITS_PER_PURCHASE });
  } catch (err) {
    console.error("[creem-webhook] Exception:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
