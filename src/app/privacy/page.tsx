import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Wipe AI",
  description: "Privacy Policy for Wipe AI mobile application.",
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen" style={{ background: "#FBF8F4" }}>
      <div style={{ maxWidth: "672px", marginLeft: "auto", marginRight: "auto", paddingLeft: "20px", paddingRight: "20px", paddingTop: "80px", paddingBottom: "80px" }}>

        {/* Logo */}
        <div className="flex justify-center" style={{ marginBottom: "40px" }}>
          <a href="/" className="logo-link">
            <Image
              src="/assets/Logomark.png"
              alt="Wipe AI"
              width={72}
              height={72}
              className="rounded-2xl"
            />
          </a>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-normal text-[var(--foreground)] tracking-tight" style={{ marginBottom: "12px" }}>
          Privacy Policy for Wipe AI
        </h1>

        {/* Last updated */}
        <p style={{ marginBottom: "48px" }} className="text-sm text-[var(--foreground)]">
          <strong>Last Updated:</strong> March 26, 2026
        </p>

        {/* Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

          {/* 1 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              1. Introduction
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              Wipe AI (&quot;Wipe,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is an AI-powered mental clarity and thought organization application. This Privacy Policy describes how we collect, use, store, and protect information when you use the Wipe AI mobile application (the &quot;App&quot;).
            </p>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              We are committed to protecting your privacy and being transparent about the data we collect and how it is used. By using the App, you agree to the collection and use of information in accordance with this Privacy Policy.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              2. Information we collect
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              We collect information in the following categories to provide, maintain, and improve the App:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}><strong>Information you provide directly</strong> — including messages, text, and content you write within the App.</li>
              <li style={{ marginBottom: "4px" }}><strong>Automatically collected information</strong> — including device data, usage analytics, and crash reports.</li>
              <li style={{ marginBottom: "4px" }}><strong>AI-processed data</strong> — messages processed by artificial intelligence services to generate responses.</li>
              <li><strong>Subscription and payment data</strong> — subscription status and transaction records managed through the Apple App Store and RevenueCat.</li>
            </ul>
          </section>

          {/* 3 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              3. Information you provide
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              When you use the App, you may provide the following types of information:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Messages, thoughts, and text content you write and submit within the App.</li>
              <li style={{ marginBottom: "4px" }}>Conversation history and chat records created during your use of the App.</li>
              <li style={{ marginBottom: "4px" }}>Feedback, support requests, or communications you send to us.</li>
              <li style={{ marginBottom: "4px" }}>Onboarding preferences or selections, if applicable.</li>
              <li style={{ marginBottom: "4px" }}>Account identifiers used to associate your data with your account.</li>
              <li>Subscription status and plan information.</li>
            </ul>
          </section>

          {/* 4 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              4. Automatically collected information
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              When you use the App, certain information may be collected automatically, including:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Device type, model, and manufacturer.</li>
              <li style={{ marginBottom: "4px" }}>Operating system and version.</li>
              <li style={{ marginBottom: "4px" }}>App version and build number.</li>
              <li style={{ marginBottom: "4px" }}>Usage analytics, including feature usage patterns and session duration.</li>
              <li style={{ marginBottom: "4px" }}>Crash logs and error reports for debugging and stability improvements.</li>
              <li>Anonymous or pseudonymous identifiers for analytics purposes.</li>
            </ul>
          </section>

          {/* 5 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              5. AI data processing
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              Wipe AI uses artificial intelligence services to analyze the messages you write and generate responses designed to help you organize your thoughts and gain clarity. Please be aware of the following:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Messages you write within the App may be transmitted to and processed by third-party AI service providers to generate responses.</li>
              <li style={{ marginBottom: "4px" }}>AI processing is used solely for the purpose of providing you with relevant, helpful responses within the App.</li>
              <li style={{ marginBottom: "4px" }}>Your data is not sold to any third party.</li>
              <li style={{ marginBottom: "4px" }}>Your data is not used for advertising or marketing purposes by us or our AI providers.</li>
              <li>Data may be temporarily processed by AI service providers in accordance with their respective data handling policies. We select providers with strong privacy and security commitments.</li>
            </ul>
          </section>

          {/* 6 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              6. How we use information
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>To provide AI-generated responses based on your messages and input.</li>
              <li style={{ marginBottom: "4px" }}>To store and display your conversation history within the App.</li>
              <li style={{ marginBottom: "4px" }}>To improve App performance, reliability, and user experience.</li>
              <li style={{ marginBottom: "4px" }}>To analyze usage patterns and trends for product development.</li>
              <li style={{ marginBottom: "4px" }}>To identify and fix bugs, crashes, and technical issues.</li>
              <li style={{ marginBottom: "4px" }}>To manage subscriptions, billing, and account status.</li>
              <li style={{ marginBottom: "4px" }}>To respond to customer support requests and inquiries.</li>
              <li>To maintain the security and integrity of the App and prevent fraud.</li>
            </ul>
          </section>

          {/* 7 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              7. Third-party services
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              The App integrates with the following third-party services to deliver its functionality. Each third-party service operates under its own privacy policy, which we encourage you to review:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}><strong>RevenueCat</strong> — Used for subscription management, entitlement tracking, and purchase verification.</li>
              <li style={{ marginBottom: "4px" }}><strong>Apple App Store</strong> — Used for processing payments, managing subscriptions, and handling in-app purchases. Payment information is handled directly by Apple and is not accessible to us.</li>
              <li style={{ marginBottom: "4px" }}><strong>AI Service Provider (e.g., OpenAI)</strong> — Used to process user messages and generate AI-powered responses.</li>
              <li style={{ marginBottom: "4px" }}><strong>Analytics Provider (e.g., PostHog, Firebase Analytics)</strong> — Used to collect anonymous usage data to understand how the App is used and identify areas for improvement.</li>
              <li style={{ marginBottom: "4px" }}><strong>Crash Reporting (e.g., Sentry)</strong> — Used to collect crash logs and error reports for debugging and improving App stability.</li>
              <li><strong>Database Backend (e.g., Supabase)</strong> — Used for securely storing user data, conversation history, and account information.</li>
            </ul>
          </section>

          {/* 8 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              8. Data storage and retention
            </h2>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Your data, including messages and conversation history, is stored securely while you actively use the App.</li>
              <li style={{ marginBottom: "4px" }}>You may request deletion of your data at any time by contacting us at the email address provided below.</li>
              <li style={{ marginBottom: "4px" }}>Certain data may be stored locally on your device in addition to remote servers.</li>
              <li style={{ marginBottom: "4px" }}>We retain data only for as long as it is necessary to provide you with the App&apos;s services, comply with legal obligations, resolve disputes, or enforce our agreements.</li>
              <li>Upon account deletion or a valid data deletion request, we will remove your personal data from our active systems within a reasonable timeframe, subject to any legal retention requirements.</li>
            </ul>
          </section>

          {/* 9 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              9. Data security
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              We take the security of your data seriously and implement appropriate technical and organizational measures to protect it, including:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Encryption of data in transit using industry-standard protocols (e.g., TLS/SSL).</li>
              <li style={{ marginBottom: "4px" }}>Secure storage of data on protected servers with access controls.</li>
              <li style={{ marginBottom: "4px" }}>Limited access to personal data, restricted to authorized personnel and systems.</li>
              <li>Regular review and updating of security practices.</li>
            </ul>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginTop: "10px" }}>
              However, no method of electronic transmission or storage is completely secure. While we strive to protect your data, we cannot guarantee absolute security against all threats.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              10. Your rights
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              Depending on your jurisdiction, you may have the following rights regarding your personal data:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}><strong>Access</strong> — You have the right to request access to the personal data we hold about you.</li>
              <li style={{ marginBottom: "4px" }}><strong>Correction</strong> — You have the right to request correction of inaccurate or incomplete personal data.</li>
              <li style={{ marginBottom: "4px" }}><strong>Deletion</strong> — You have the right to request deletion of your personal data.</li>
              <li style={{ marginBottom: "4px" }}><strong>Export</strong> — You have the right to request a copy of your data in a portable format.</li>
              <li><strong>Withdrawal of Consent</strong> — You have the right to withdraw your consent to data processing at any time, where consent is the legal basis for processing.</li>
            </ul>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginTop: "10px" }}>
              To exercise any of these rights, please contact us at the email address provided in the Contact Information section below.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              11. Children&apos;s privacy
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              The App is not intended for use by children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have inadvertently collected personal data from a child under 13, we will take steps to delete such data promptly.
            </p>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              If you are a parent or guardian and believe that your child has provided us with personal information, please contact us immediately so that we can take appropriate action.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              12. Changes to this Privacy Policy
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, legal requirements, or other factors. When we make material changes, we will notify you by updating the &quot;Last updated&quot; date at the top of this page and, where appropriate, by providing notice within the App.
            </p>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information. Your continued use of the App after any changes constitutes your acceptance of the updated terms.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              13. Contact information
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
            </p>
            <ul className="list-none text-sm text-[var(--foreground)]" style={{ lineHeight: 1.8 }}>
              <li><strong>App:</strong> Wipe AI</li>
              <li><strong>Email:</strong> abir.hadar.15@gmail.com</li>
              <li><strong>Developer:</strong> Abir Hadar</li>
            </ul>
          </section>

        </div>
      </div>
    </main>
  );
}
