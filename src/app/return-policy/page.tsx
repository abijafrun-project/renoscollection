import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Return & Refund Policy | RENOS Dubai",
  description: "RENOS Dubai return and refund policy — 14-day returns, exchange process and refund timelines.",
};

export default function ReturnPolicyPage() {
  return (
    <main className="bg-ivory min-h-screen">
      <section className="bg-cream py-16 text-center border-b border-beige/50">
        <p className="text-gold uppercase tracking-[0.3em] text-xs font-jakarta mb-3">Policies</p>
        <h1 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">Return &amp; Refund Policy</h1>
        <p className="text-charcoal/50 font-jakarta text-xs mt-4">Last updated: November 2026</p>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-16 space-y-10 font-jakarta text-sm text-charcoal/70 leading-relaxed">

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">Return Window</h2>
          <p>
            We accept returns within <strong className="text-charcoal">14 days</strong> of the delivery date. Items must be unworn, unwashed, and in their original packaging with all tags attached. We reserve the right to refuse returns that do not meet these conditions.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">Non-Returnable Items</h2>
          <p>The following items are not eligible for return due to hygiene reasons or their nature:</p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li>Underscarves and bonnets</li>
            <li>Sale and clearance items</li>
            <li>Items marked as final sale at checkout</li>
            <li>Items that have been worn, washed or damaged after receipt</li>
          </ul>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">How to Return</h2>
          <ol className="list-decimal list-inside space-y-3">
            <li>Contact us via <a href="https://wa.me/971501234567" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">WhatsApp</a> or email at <a href="mailto:hello@renosdubai.ae" className="text-gold hover:underline">hello@renosdubai.ae</a> within 14 days of delivery.</li>
            <li>Provide your order number and the reason for the return.</li>
            <li>Our team will confirm eligibility and arrange collection or provide a return address.</li>
            <li>Repack the item securely in its original packaging.</li>
            <li>Once received and inspected, your refund or exchange will be processed.</li>
          </ol>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">Exchanges</h2>
          <p>
            Exchanges for a different colour or size are welcome, subject to availability. If the requested item is not available, a full refund will be issued. Contact us to initiate an exchange.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">Refunds</h2>
          <p>
            Refunds are processed within <strong className="text-charcoal">5–7 business days</strong> of receiving the returned item. Refunds are issued to the original payment method. Card refunds may take an additional 3–5 business days to appear on your statement depending on your bank.
          </p>
          <p className="mt-3">
            Cash on Delivery orders will be refunded via bank transfer. Please provide your IBAN and account name when requesting a refund for a COD order.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">Damaged or Incorrect Items</h2>
          <p>
            If you receive a damaged or incorrect item, please contact us within <strong className="text-charcoal">48 hours</strong> of delivery with a photo. We will arrange a replacement or full refund at no additional cost to you.
          </p>
        </section>

        <section>
          <h2 className="font-cormorant text-charcoal text-2xl mb-4">Return Shipping</h2>
          <p>
            For standard returns, the customer is responsible for return shipping costs. If the return is due to our error (wrong or damaged item), we will cover the return shipping cost.
          </p>
        </section>

        <div className="p-6 bg-cream border border-beige/50">
          <p className="text-charcoal font-medium font-cormorant text-xl mb-2">Need Help?</p>
          <p className="text-sm text-charcoal/65 mb-4">
            Contact our customer support team via WhatsApp or email for any return or refund queries.
          </p>
          <Link href="/contact" className="text-gold hover:underline text-sm">
            Go to Contact Page →
          </Link>
        </div>
      </div>
    </main>
  );
}
