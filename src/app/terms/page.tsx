import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | RENOS Dubai",
  description: "RENOS Dubai terms and conditions of sale — governing the use of our website and purchase of products.",
};

export default function TermsPage() {
  return (
    <main className="bg-ivory min-h-screen">
      <section className="bg-cream py-16 text-center border-b border-beige/50">
        <p className="text-gold uppercase tracking-[0.3em] text-xs font-jakarta mb-3">Legal</p>
        <h1 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">Terms &amp; Conditions</h1>
        <p className="text-charcoal/50 font-jakarta text-xs mt-4">Last updated: November 2026</p>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-16 space-y-10 font-jakarta text-sm text-charcoal/70 leading-relaxed">

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the RENOS Dubai website and placing an order, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">2. About Us</h2>
          <p>
            RENOS Dubai is a Dubai-based online retail business selling modest fashion, hijabs, abayas and accessories. All transactions are conducted in UAE Dirhams (AED) and are subject to UAE law.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">3. Products</h2>
          <p>
            We endeavour to display product colours, fabrics and dimensions as accurately as possible. However, the actual appearance may vary slightly due to your screen settings and device. Prices and product availability are subject to change without notice.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">4. Pricing & VAT</h2>
          <p>
            All prices are displayed in AED and include 5% UAE Value Added Tax (VAT) unless otherwise stated. We reserve the right to correct any pricing errors. If you have placed an order at an incorrect price, we will notify you and offer the option to proceed at the correct price or cancel the order.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">5. Orders</h2>
          <p>
            Placing an order constitutes an offer to purchase. We reserve the right to refuse or cancel any order. An order is confirmed when you receive an order confirmation email or WhatsApp message. For Cash on Delivery orders, confirmation is sent after our team verifies the order.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">6. Payment</h2>
          <p>
            Accepted payment methods are credit/debit cards (processed by our secure payment gateway) and Cash on Delivery. We do not store card details. For COD orders, payment must be made in full to the courier upon delivery.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">7. Delivery</h2>
          <p>
            Delivery timelines are estimates and may vary due to courier delays or circumstances beyond our control. We are not liable for delays caused by third-party delivery partners or events of force majeure. For full delivery terms, see our{" "}
            <a href="/shipping-policy" className="text-gold hover:underline">Shipping Policy</a>.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">8. Returns & Refunds</h2>
          <p>
            Returns and refunds are subject to our{" "}
            <a href="/return-policy" className="text-gold hover:underline">Return & Refund Policy</a>. By placing an order, you agree to its terms.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">9. Intellectual Property</h2>
          <p>
            All content on this website — including logos, images, text, design elements and product descriptions — is the intellectual property of RENOS Dubai and may not be reproduced, copied or used without prior written permission.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">10. Limitation of Liability</h2>
          <p>
            RENOS Dubai shall not be liable for any indirect, incidental or consequential damages arising from the use of our website or products. Our total liability shall not exceed the amount paid for the relevant order.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">11. Governing Law</h2>
          <p>
            These Terms and Conditions are governed by and construed in accordance with the laws of the United Arab Emirates. Any disputes shall be subject to the exclusive jurisdiction of the courts of Dubai.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">12. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms and Conditions at any time. Changes will be posted on this page with an updated date. Continued use of the website after changes constitutes acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">13. Contact</h2>
          <p>
            For any legal enquiries, contact us at{" "}
            <a href="mailto:hello@renosdubai.ae" className="text-gold hover:underline">hello@renosdubai.ae</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
