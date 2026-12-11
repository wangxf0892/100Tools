import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy · 100Tools",
  description:
    "Privacy Policy for 100Tools — how we collect, use, and protect your personal data. GDPR and CCPA compliant.",
  alternates: { canonical: "/privacy" },
};

/**
 * 符合 GDPR / CCPA 的隐私协议
 * 英文，出海合规标准
 */
export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Last updated: {lastUpdated}
        </p>
      </div>

      <div className="prose prose-zinc dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-xl prose-h2:mt-10 prose-h3:text-base prose-p:text-sm prose-p:leading-relaxed prose-a:text-indigo-600 dark:prose-a:text-indigo-400 max-w-none text-zinc-700 dark:text-zinc-300">
        <p>
          At 100Tools (&quot;the Platform&quot;), we take your privacy seriously. This Privacy
          Policy explains what information we collect, how we use it, and the rights you have
          over your data. We are committed to complying with the General Data Protection
          Regulation (GDPR) and the California Consumer Privacy Act (CCPA), as applicable.
        </p>

        <h2>1. Who We Are</h2>
        <p>
          100Tools is operated by Wang&apos;s AI Toolbox. For privacy-related inquiries, you may
          contact us at{" "}
          <a href="mailto:support@wangdadi.xyz">support@wangdadi.xyz</a>.
        </p>

        <h2>2. What Data We Collect</h2>
        <p>
          We collect only the minimum data necessary to provide and improve our services.
        </p>

        <h3>2.1 Data You Provide</h3>
        <ul>
          <li>
            <b>Account information</b>: When you sign up via Google OAuth, we receive your name,
            email address, and profile picture from the provider. We store your email as your
            account identifier.
          </li>
          <li>
            <b>Credit balance</b>: Your current usage credit count is stored in our database to
            enable Tool usage. No credit card details are stored by us.
          </li>
          <li>
            <b>Newsletter subscription</b>: If you subscribe to our newsletter, we store your
            email address. You may unsubscribe at any time.
          </li>
          <li>
            <b>Tool inputs</b>: When you use a Tool, the text or image you submit is sent to our
            AI processing provider. We do <b>not</b> store your inputs or the generated outputs
            on our servers after processing is complete.
          </li>
        </ul>

        <h3>2.2 Data Collected Automatically</h3>
        <ul>
          <li>
            <b>Usage data</b>: We collect basic anonymized analytics such as which tools are used,
            approximate country/region derived from IP address, and referral source. This helps
            us understand how the Platform is used and where to focus improvements.
          </li>
          <li>
            <b>Cookies and similar technologies</b>: We use essential cookies for authentication
            and session persistence. We do not use advertising or tracking cookies.
          </li>
        </ul>

        <h3>2.3 Data We Do NOT Collect</h3>
        <ul>
          <li>We do <b>not</b> see or store your payment card details — all payments are handled securely by Creem.</li>
          <li>We do <b>not</b> sell your personal information to third parties.</li>
          <li>We do <b>not</b> store the AI content you generate beyond the immediate processing session.</li>
        </ul>

        <h2>3. How We Use Your Data</h2>
        <p>We use your information for the following purposes:</p>
        <ul>
          <li>To create, maintain, and secure your account;</li>
          <li>To process credit purchases and deliver credits to your account;</li>
          <li>To operate and improve the Platform (e.g., debugging, performance monitoring);</li>
          <li>To send you service-related emails (e.g., purchase receipts, security notices);</li>
          <li>To send you newsletter updates (only if you explicitly subscribed);</li>
          <li>To comply with legal obligations.</li>
        </ul>

        <h2>4. How We Store &amp; Protect Your Data</h2>
        <ul>
          <li>
            Your data is stored on secure cloud servers operated by Supabase. Communications
            between your browser and our servers are encrypted in transit via TLS 1.2+.
          </li>
          <li>
            Access to personal data is strictly limited to authorized personnel who require it to
            operate the Platform. We do not share personal data with third parties for their own
            purposes.
          </li>
          <li>
            We implement Row Level Security (RLS) at the database level so that each user can
            only read and modify their own profile and credit information.
          </li>
        </ul>

        <h2>5. Who We Share Data With</h2>
        <p>We share data only as necessary with the following service providers:</p>
        <ul>
          <li>
            <b>Supabase</b>: Our backend and database provider. Processes authentication, stores
            your account profile and credit balance.
          </li>
          <li>
            <b>Creem</b>: Our payment processor. Handles credit card transactions. Creem has its
            own privacy policy and processes your data only to complete your purchase.
          </li>
          <li>
            <b>AI model providers</b>: When you use a Tool, your prompt/input is forwarded to the
            relevant AI provider for processing. Providers receive only what is necessary to
            generate output and are bound by their own data processing agreements.
          </li>
        </ul>
        <p>
          Under no circumstances do we sell your personal information to advertisers or data
          brokers.
        </p>

        <h2>6. Your Rights</h2>
        <p>Depending on your location, you may have the following rights:</p>

        <h3>GDPR (European Union / European Economic Area)</h3>
        <ul>
          <li><b>Right of access</b>: You can request a copy of all personal data we hold about you.</li>
          <li><b>Right to rectification</b>: You can ask us to correct inaccurate data.</li>
          <li><b>Right to erasure</b> (&quot;right to be forgotten&quot;): You can request deletion of your personal data.</li>
          <li><b>Right to data portability</b>: You can request your data in a structured, machine-readable format.</li>
          <li><b>Right to object</b>: You can object to certain processing activities.</li>
          <li><b>Right to restrict processing</b>: You can limit how we use your data.</li>
        </ul>

        <h3>CCPA (California, United States)</h3>
        <ul>
          <li><b>Right to know</b>: You can request to know what personal information we have collected.</li>
          <li><b>Right to delete</b>: You can request deletion of your personal information.</li>
          <li><b>Right to opt out of sales</b>: We do not sell personal information, so no opt-out is needed.</li>
          <li><b>Right to non-discrimination</b>: We will not treat you differently for exercising your privacy rights.</li>
        </ul>

        <h3>Exercising Your Rights</h3>
        <p>
          To exercise any of these rights, email us at{" "}
          <a href="mailto:support@wangdadi.xyz">support@wangdadi.xyz</a> with the subject line
          &quot;Privacy Request&quot;. We will respond within 30 days (or 45 days for complex
          requests) as required by applicable law. We may verify your identity before fulfilling
          a request.
        </p>

        <h2>7. Data Retention</h2>
        <p>
          We retain your personal data for as long as necessary to provide you with our services
          and to comply with legal obligations. Specifically:
        </p>
        <ul>
          <li>
            Account data (email, credit balance) is retained as long as your account is active.
            If you close your account, we delete or anonymize your data within 30 days, unless
            longer retention is required for tax or legal purposes.
          </li>
          <li>
            Newsletter subscriptions are retained until you unsubscribe or request deletion.
          </li>
          <li>
            Payment transaction records are retained for at least 24 months for tax and fraud
            prevention purposes, in accordance with our payment processor&apos;s requirements.
          </li>
        </ul>

        <h2>8. International Transfers</h2>
        <p>
          Your data may be processed in countries other than your own, including the United States
          (where our cloud providers operate). By using the Platform, you consent to the
          transfer and processing of your information in these countries, and we will take
          appropriate measures to ensure your data receives an adequate level of protection.
        </p>

        <h2>9. Children&apos;s Privacy</h2>
        <p>
          The Platform is not intended for children under 13 years of age. We do not knowingly
          collect personal information from children under 13. If we become aware that a child
          under 13 has provided us with personal data, we will take steps to delete such
          information promptly.
        </p>

        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any material
          changes via email (if you have an account) or by prominently posting a notice on our
          website. The &quot;Last updated&quot; date at the top of this page will be revised.
        </p>

        <h2>11. Contact</h2>
        <p>
          If you have any questions, concerns, or requests regarding this Privacy Policy or our
          data practices, please contact us at:
        </p>
        <ul>
          <li>Email: <a href="mailto:support@wangdadi.xyz">support@wangdadi.xyz</a></li>
          <li>Response time: Within 48 hours</li>
        </ul>
        <p>
          You also have the right to lodge a complaint with a data protection authority in your
          country of residence.
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-4 text-sm">
        <Link href="/terms" className="text-indigo-600 dark:text-indigo-400 hover:underline">
          Read our Terms of Service
        </Link>
        <Link href="/contact" className="text-indigo-600 dark:text-indigo-400 hover:underline">
          Contact support
        </Link>
      </div>
    </div>
  );
}
