import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | RENOS Dubai",
  description: "RENOS Dubai privacy policy — how we collect, use and protect your personal data in accordance with UAE data protection regulations.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-ivory min-h-screen">
      <section className="bg-cream py-16 text-center border-b border-beige/50">
        <p className="text-gold uppercase tracking-[0.3em] text-xs font-jakarta mb-3">Legal</p>
        <h1 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">Privacy Policy</h1>
        <p className="text-charcoal/50 font-jakarta text-xs mt-4">Last updated: November 2026</p>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-16 space-y-10 font-jakarta text-sm text-charcoal/70 leading-relaxed">

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">1. Introduction</h2>
          <p>
            RENOS Dubai (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose and safeguard your personal information when you visit our website or place an order with us. By using our website, you consent to the practices described in this policy.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">2. Information We Collect</h2>
          <p>We may collect the following types of personal information:</p>
          <ul className="list-disc list-inside mt-3 space-y-2">
            <li><strong className="text-charcoal">Account information:</strong> Name, email address, password (hashed).</li>
            <li><strong className="text-charcoal">Order information:</strong> Delivery address, Emirates, mobile number, order history.</li>
            <li><strong className="text-charcoal">Payment information:</strong> We do not store card numbers. Payments are processed by our PCI-compliant payment partner.</li>
            <li><strong className="text-charcoal">Usage data:</strong> Pages visited, browser type, IP address, device type (collected via analytics).</li>
            <li><strong className="text-charcoal">Communications:</strong> Enquiries sent via email, WhatsApp or our contact form.</li>
            <li><strong className="text-charcoal">Newsletter:</strong> Email address if you subscribe to our newsletter.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">3. How We Use Your Information</h2>
          <p>We use your personal information to:</p>
          <ul className="list-disc list-inside mt-3 space-y-2">
            <li>Process and fulfil your orders.</li>
            <li>Send order confirmations, shipping updates and invoices.</li>
            <li>Manage your customer account and saved addresses.</li>
            <li>Respond to your enquiries and provide customer support.</li>
            <li>Send promotional emails and newsletters (with your consent).</li>
            <li>Improve our website and product offerings.</li>
            <li>Comply with UAE legal and regulatory requirements.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">4. Data Sharing</h2>
          <p>
            We do not sell or rent your personal data to third parties. We may share your data with trusted service providers who assist us in operating our website and fulfilling orders (e.g. delivery partners, payment processors), bound by strict confidentiality agreements. We may also disclose information if required by UAE law or regulatory authority.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">5. Data Retention</h2>
          <p>
            We retain your personal data for as long as necessary to fulfil the purposes described in this policy, comply with legal obligations and resolve disputes. Order records are retained for a minimum of 5 years in accordance with UAE commercial regulations.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc list-inside mt-3 space-y-2">
            <li>Access the personal data we hold about you.</li>
            <li>Request correction of inaccurate data.</li>
            <li>Request deletion of your data (subject to legal requirements).</li>
            <li>Withdraw consent for marketing communications at any time.</li>
            <li>Lodge a complaint with the relevant UAE authority.</li>
          </ul>
          <p className="mt-3">
            To exercise any of these rights, please contact us at{" "}
            <a href="mailto:privacy@renosdubai.ae" className="text-gold hover:underline">privacy@renosdubai.ae</a>.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">7. Cookies</h2>
          <p>
            Our website uses cookies to enhance your browsing experience, remember your preferences (such as language and cart contents), and analyse site traffic. Essential cookies are required for the website to function. You may adjust cookie preferences through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">8. Security</h2>
          <p>
            We implement industry-standard security measures including HTTPS encryption, secure session management and access controls. Card payments are processed by our PCI-DSS compliant payment partner. No method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">9. Children&rsquo;s Privacy</h2>
          <p>
            Our website is not intended for users under the age of 18. We do not knowingly collect personal information from minors.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated date. Continued use of our website after changes constitutes acceptance of the revised policy.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">11. Contact</h2>
          <p>
            For any privacy-related enquiries, contact us at{" "}
            <a href="mailto:privacy@renosdubai.ae" className="text-gold hover:underline">privacy@renosdubai.ae</a> or via WhatsApp.
          </p>
        </section>
      </div>
    </main>
  );
}
