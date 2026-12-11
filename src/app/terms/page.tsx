import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service · 100Tools",
  description:
    "Terms of Service for 100Tools — usage credits, refund policy, account responsibilities, and governing law.",
  alternates: { canonical: "/terms" },
};

/**
 * 标准化服务条款 —— 英文，供海外用户 + 支付商审核
 */
export default function TermsOfService() {
  const lastUpdated = "December 11, 2026";

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      {/* Header */}
      <div className="mb-10">
        <Link
          href="/"
          className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white mb-4 inline-block transition-colors"
        >
          ← Back to 100Tools
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
          Terms of Service
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Last updated: {lastUpdated}
        </p>
      </div>

      <div className="prose prose-zinc dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-xl prose-h2:mt-10 prose-h3:text-base prose-p:text-sm prose-p:leading-relaxed prose-a:text-indigo-600 dark:prose-a:text-indigo-400 max-w-none text-zinc-700 dark:text-zinc-300">
        <p>
          Welcome to 100Tools (&quot;100Tools&quot;, &quot;the Platform&quot;, &quot;we&quot;,
          &quot;us&quot;, or &quot;our&quot;). These Terms of Service (&quot;Terms&quot;) govern
          your access to and use of our website{" "}
          <Link href="https://100tools.wangdadi.xyz">100tools.wangdadi.xyz</Link> and all AI
          micro-tools and credit-based services provided through it. Please read these Terms
          carefully before using the Platform. By accessing or using the Platform, you agree to
          be bound by these Terms.
        </p>

        <h2>1. Description of Service</h2>
        <p>
          100Tools is a credit-based AI tooling platform. We offer a suite of lightweight AI
          micro-tools (including but not limited to AI avatar generation, SEO headline
          optimization, prompt enhancement, and more — collectively, the &quot;Tools&quot;).
          Each use of a Tool consumes a specific number of credits as displayed on the
          corresponding tool page. Credits are purchased in one-time packs and are non-refundable
          once consumed.
        </p>

        <h2>2. Accounts &amp; Registration</h2>
        <ul>
          <li>
            You must be at least 13 years old (or the age of majority in your jurisdiction,
            whichever is greater) to create an account.
          </li>
          <li>
            You are responsible for maintaining the security of your account credentials and for
            all activity that occurs under your account.
          </li>
          <li>
            You may not share your account with third parties. We reserve the right to suspend
            or terminate accounts suspected of fraudulent activity.
          </li>
          <li>
            We reserve the right to refuse service to anyone at any time, for any reason, with
            or without notice.
          </li>
        </ul>

        <h2>3. Credits &amp; Purchases</h2>
        <ul>
          <li>
            Credits are the virtual currency of the Platform. Each Tool displays its per-use
            credit cost on its detail page.
          </li>
          <li>
            Credits are sold in one-time packs (e.g., the &quot;Starter Credit Pack&quot; of 100
            credits for $4.99) via our payment provider. Prices are shown in USD.
          </li>
          <li>
            Purchased credits <b>never expire</b>. You may use them at your own pace, across any
            Tool currently or later available on the Platform.
          </li>
          <li>
            Credits are non-transferable and non-tradeable. You may not sell, barter, or gift
            credits to another account.
          </li>
          <li>
            New users receive a complimentary allotment of 5 credits upon account creation. This
            offer may be modified or discontinued at our sole discretion.
          </li>
        </ul>

        <h2>4. Refund Policy</h2>
        <p>
          All purchases of credits are <b>final and non-refundable</b>, except where required by
          applicable law or as follows:
        </p>
        <ul>
          <li>
            If your purchase fails to deliver any credits to your account within 24 hours of
            successful payment, please contact us at{" "}
            <a href="mailto:support@wangdadi.xyz">support@wangdadi.xyz</a>. We will either
            deliver the missing credits or issue a full refund.
          </li>
          <li>
            If you have purchased a credit pack but have <b>not used any credits</b> from it,
            you may request a full refund within 14 days of purchase (&quot;cooling-off
            period&quot;). Once any credits from the pack have been consumed, the purchase is
            considered a digital good that has been delivered and is non-refundable.
          </li>
          <li>
            To request a refund, email{" "}
            <a href="mailto:support@wangdadi.xyz">support@wangdadi.xyz</a> with your account
            email, transaction date, and reason. We aim to respond within 48 hours.
          </li>
        </ul>

        <h2>5. Acceptable Use</h2>
        <p>You agree <b>not</b> to use the Platform to:</p>
        <ul>
          <li>Generate content that violates intellectual property, privacy, or portrait rights;</li>
          <li>Create harmful, deceptive, or illegal content;</li>
          <li>Attempt to reverse-engineer, scrape, or abuse our systems;</li>
          <li>Use automated scripts to consume credits at scale without authorization;</li>
          <li>Interfere with or disrupt the Platform or its infrastructure.</li>
        </ul>
        <p>
          Violation of this section may result in immediate account suspension without refund of
          any remaining credits.
        </p>

        <h2>6. Intellectual Property</h2>
        <ul>
          <li>
            The Platform, including its design, code, branding, and tool prompts, is owned by
            100Tools and protected by copyright and other laws.
          </li>
          <li>
            Content you generate using the Tools is yours to use as you wish, subject to
            applicable law and the licenses of any underlying third-party AI model providers.
          </li>
          <li>
            We make no claim of ownership over the content you create.
          </li>
        </ul>

        <h2>7. Service Availability</h2>
        <p>
          We strive for high availability, but we do not guarantee uninterrupted access to the
          Platform. Downtime for maintenance, upgrades, or third-party failures may occur. We are
          not liable for any inconvenience or loss resulting from temporary unavailability.
        </p>

        <h2>8. Disclaimers</h2>
        <p>
          THE PLATFORM AND ALL TOOLS ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;
          WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
          WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
          We do not guarantee that AI-generated output will be accurate, complete, or suitable
          for any particular use case. You are solely responsible for verifying and refining any
          output before relying on it.
        </p>

        <h2>9. Limitation of Liability</h2>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL 100Tools BE LIABLE FOR ANY
          INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF
          PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA,
          USE, GOODWILL, OR OTHER INTANGIBLE LOSSES RESULTING FROM YOUR USE OF THE PLATFORM.
          Our total liability for any claim arising from or related to the Platform shall not
          exceed the amount you paid us in the twelve (12) months preceding the claim.
        </p>

        <h2>10. Termination</h2>
        <p>
          We may suspend or terminate your account immediately, without prior notice or liability,
          for any reason, including without limitation if you breach these Terms. Upon
          termination, your right to use the Platform ceases immediately. Unused credits are
          non-refundable upon termination for cause.
        </p>

        <h2>11. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. Changes will be posted on this page with
          an updated &quot;Last updated&quot; date. Continued use of the Platform after changes
          constitutes acceptance of the revised Terms.
        </p>

        <h2>12. Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of the
          jurisdiction in which 100Tools operates, without regard to conflict of law principles.
          Any disputes arising from these Terms or your use of the Platform shall be submitted to
          the exclusive jurisdiction of the competent courts in that jurisdiction.
        </p>

        <h2>13. Contact</h2>
        <p>
          If you have any questions about these Terms, please contact us at{" "}
          <a href="mailto:support@wangdadi.xyz">support@wangdadi.xyz</a>.
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-4 text-sm">
        <Link href="/privacy" className="text-indigo-600 dark:text-indigo-400 hover:underline">
          Read our Privacy Policy
        </Link>
        <Link href="/contact" className="text-indigo-600 dark:text-indigo-400 hover:underline">
          Contact support
        </Link>
      </div>
    </div>
  );
}
