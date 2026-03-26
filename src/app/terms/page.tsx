import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use — Wipe AI",
  description: "Terms of Use for Wipe AI mobile application.",
};

export default function TermsOfUse() {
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
          Terms of use for Wipe AI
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
              1. Acceptance of terms
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              These Terms of Use (&quot;Terms&quot;) constitute a legally binding agreement between you and Wipe AI (&quot;we,&quot; &quot;us,&quot; &quot;our,&quot; or &quot;Developer&quot;) regarding your use of the Wipe AI mobile application (&quot;App&quot;). By downloading, installing, accessing, or using the App, you agree to be bound by these Terms. If you do not agree to these Terms, do not use the App.
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              2. Description of service
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              Wipe AI is an AI-powered mental clarity and thought organization application that provides:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Users can write and submit thoughts, emotions, problems, decisions, and other text-based content.</li>
              <li style={{ marginBottom: "4px" }}>AI-generated responses designed to help users organize their thinking, process emotions, and gain clarity.</li>
              <li style={{ marginBottom: "4px" }}>Conversation history so users can review and reflect on past interactions.</li>
              <li style={{ marginBottom: "4px" }}>Premium subscription features for expanded access and usage.</li>
            </ul>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginTop: "10px" }}>
              Wipe AI is a self-reflection and thought organization tool. It is not a medical service, therapy service, mental health treatment, counseling platform, or crisis intervention tool.
            </p>
          </section>

          {/* 3 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              3. Eligibility
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              You must be at least 13 years of age (or the applicable age of digital consent in your jurisdiction) to use this App. By using the App, you represent and warrant that you meet this age requirement. If you are under 18, you represent that you have obtained parental or guardian consent to use this App.
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              4. License to use the App
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, non-sublicensable, revocable license to download, install, and use the App on a compatible device that you own or control, solely for your personal, non-commercial use. This license does not grant you any ownership interest in the App or its content, and all rights not expressly granted herein are reserved by us.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              5. Restrictions
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              You agree that you will not, and will not permit any third party to:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Reverse engineer, decompile, disassemble, or otherwise attempt to derive the source code of the App.</li>
              <li style={{ marginBottom: "4px" }}>Copy, reproduce, distribute, or create derivative works of the App or any part thereof.</li>
              <li style={{ marginBottom: "4px" }}>Use the App for any unlawful, harmful, fraudulent, or prohibited purpose.</li>
              <li style={{ marginBottom: "4px" }}>Attempt to gain unauthorized access to the App, its servers, databases, or any related systems or networks.</li>
              <li style={{ marginBottom: "4px" }}>Use bots, scripts, automated tools, or any other means to access or interact with the App in an unauthorized manner.</li>
              <li style={{ marginBottom: "4px" }}>Redistribute, sublicense, lease, sell, or otherwise transfer the App or access thereto to any third party.</li>
              <li style={{ marginBottom: "4px" }}>Interfere with or disrupt the operation, security, or integrity of the App or its infrastructure.</li>
              <li>Use the App to generate content that is illegal, abusive, harassing, or otherwise objectionable.</li>
            </ul>
          </section>

          {/* 6 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              6. User content
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              You retain ownership of all content, messages, and text that you create and submit within the App (&quot;User Content&quot;). By submitting User Content, you grant us a limited, non-exclusive, worldwide, royalty-free license to store, process, and transmit your User Content solely for the purpose of operating the App and providing its services to you.
            </p>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              This license includes the right to transmit your User Content to third-party AI service providers for the purpose of generating AI responses. We will not sell, publish, or otherwise distribute your User Content to third parties for purposes unrelated to the operation of the App.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              7. Premium subscriptions
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              The App may offer premium subscription plans that provide access to additional features and expanded usage limits. By purchasing a subscription, you agree to the following:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}><strong>Payment.</strong> All payments for subscriptions are processed through the Apple App Store. You agree to pay the applicable subscription fees as displayed at the time of purchase.</li>
              <li style={{ marginBottom: "4px" }}><strong>Auto-Renewal.</strong> Subscriptions automatically renew at the end of each billing period unless you cancel at least 24 hours before the end of the current period.</li>
              <li style={{ marginBottom: "4px" }}><strong>Free Trial.</strong> We may offer free trial periods for premium subscriptions. If you do not cancel before the free trial ends, your subscription will automatically convert to a paid subscription.</li>
              <li style={{ marginBottom: "4px" }}><strong>Cancellation.</strong> You may cancel your subscription at any time through your Apple App Store account settings. Cancellation takes effect at the end of the current billing period. No refunds are provided for partial billing periods.</li>
              <li><strong>Price Changes.</strong> We reserve the right to change subscription pricing at any time. Price changes will take effect at the start of the next billing period following notice of the change.</li>
            </ul>
          </section>

          {/* 8 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              8. AI disclaimer
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              Please read this section carefully. By using the App, you acknowledge and agree to the following:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>All AI-generated responses within the App are produced automatically by artificial intelligence systems and are not reviewed, verified, or endorsed by any human professional.</li>
              <li style={{ marginBottom: "4px" }}>AI responses may contain inaccuracies, errors, or information that is incomplete, outdated, or otherwise unreliable.</li>
              <li style={{ marginBottom: "4px" }}>AI responses do not constitute professional advice of any kind, including but not limited to medical, psychological, psychiatric, therapeutic, legal, financial, or career advice.</li>
              <li style={{ marginBottom: "4px" }}>You should not rely on AI responses as a substitute for professional judgment or guidance.</li>
              <li>We make no warranties or representations regarding the accuracy, reliability, completeness, or suitability of any AI-generated content.</li>
            </ul>
          </section>

          {/* 9 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              9. Mental health disclaimer
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              Wipe AI is a self-reflection and thought organization tool. It is important that you understand the following:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>The App is <strong>not</strong> a substitute for professional therapy, counseling, or mental health treatment.</li>
              <li style={{ marginBottom: "4px" }}>The App is <strong>not</strong> a mental health service and does not provide clinical diagnoses or treatment plans.</li>
              <li style={{ marginBottom: "4px" }}>The App is <strong>not</strong> a crisis support service and is not designed to address mental health emergencies.</li>
              <li>If you are experiencing a mental health crisis, suicidal thoughts, or any emergency situation, please immediately contact a qualified mental health professional, call your local emergency services, or contact a crisis helpline in your area.</li>
            </ul>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginTop: "10px" }}>
              <strong>Emergency resources:</strong> In the United States, you can contact the 988 Suicide &amp; Crisis Lifeline by calling or texting 988. For emergencies, call 911.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              10. Disclaimer of warranties
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              The App is provided on an &quot;as is&quot; and &quot;as available&quot; basis, without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement. We do not warrant that the App will be uninterrupted, error-free, secure, or free of viruses or other harmful components. Your use of the App is at your sole risk.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              11. Limitation of liability
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "10px" }}>
              To the maximum extent permitted by applicable law, in no event shall Wipe AI, its officers, directors, employees, agents, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, use, goodwill, or other intangible losses, arising out of or related to:
            </p>
            <ul className="list-disc pl-6 text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              <li style={{ marginBottom: "4px" }}>Your use of or inability to use the App.</li>
              <li style={{ marginBottom: "4px" }}>Any decisions you make or actions you take based on AI-generated responses or any other content provided through the App.</li>
              <li style={{ marginBottom: "4px" }}>Any emotional, psychological, or other personal outcomes resulting from your use of the App.</li>
              <li style={{ marginBottom: "4px" }}>Any loss of data or content, including User Content.</li>
              <li style={{ marginBottom: "4px" }}>Any interruption, suspension, or termination of the App or its services.</li>
              <li style={{ marginBottom: "4px" }}>Any actions, omissions, or conduct of third-party service providers integrated with the App.</li>
              <li>Any unauthorized access to or alteration of your data or transmissions.</li>
            </ul>
          </section>

          {/* 12 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              12. Termination
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              You may stop using the App at any time by uninstalling it from your device and, if applicable, canceling any active subscriptions through your Apple App Store account settings.
            </p>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              We reserve the right to suspend or terminate your access to the App, in whole or in part, at any time and without prior notice, if we reasonably believe that you have violated these Terms or if we are required to do so by law. Upon termination, your right to use the App ceases immediately.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              13. Changes to these terms
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7 }}>
              We may update or modify these Terms from time to time at our sole discretion. When we make material changes, we will update the &quot;Last updated&quot; date at the top of this page and, where appropriate, provide notice within the App. Your continued use of the App after any changes to these Terms constitutes your acceptance of the revised Terms.
            </p>
          </section>

          {/* 14 */}
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]" style={{ marginBottom: "12px" }}>
              14. Contact information
            </h2>
            <p className="text-sm text-[var(--foreground)]" style={{ lineHeight: 1.7, marginBottom: "8px" }}>
              If you have any questions, concerns, or requests regarding these Terms of Use, please contact us:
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
