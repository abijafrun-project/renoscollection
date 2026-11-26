import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shipping Policy | RENOS Dubai",
  description: "RENOS Dubai delivery information — shipping fees, delivery times across all 7 UAE Emirates, free delivery threshold and international shipping.",
};

export default function ShippingPolicyPage() {
  return (
    <main className="bg-ivory min-h-screen">
      <section className="bg-cream py-16 text-center border-b border-beige/50">
        <p className="text-gold uppercase tracking-[0.3em] text-xs font-jakarta mb-3">Policies</p>
        <h1 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">Shipping Policy</h1>
        <p className="text-charcoal/50 font-jakarta text-xs mt-4">Last updated: November 2026</p>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-16 prose-renos">
        <div className="space-y-10 font-jakarta text-sm text-charcoal/70 leading-relaxed">

          <section>
            <h2 className="font-cormorant text-charcoal text-2xl mb-4">Delivery Coverage</h2>
            <p>
              RENOS Dubai delivers across all seven Emirates of the United Arab Emirates. We currently do not offer international shipping. If you are outside the UAE and wish to place an order, please contact us via WhatsApp or email.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-charcoal text-2xl mb-4">Delivery Fees</h2>
            <div className="border border-beige overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-cream">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-charcoal">Emirate</th>
                    <th className="text-left px-4 py-3 font-medium text-charcoal">Standard Fee</th>
                    <th className="text-left px-4 py-3 font-medium text-charcoal">Delivery Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige/50">
                  {[
                    ["Dubai", "AED 15", "1–2 business days"],
                    ["Sharjah", "AED 20", "1–2 business days"],
                    ["Ajman", "AED 20", "2–3 business days"],
                    ["Abu Dhabi", "AED 25", "2–3 business days"],
                    ["Ras Al Khaimah", "AED 25", "2–4 business days"],
                    ["Fujairah", "AED 30", "2–4 business days"],
                    ["Umm Al Quwain", "AED 25", "2–4 business days"],
                  ].map(([emirate, fee, time]) => (
                    <tr key={emirate} className="hover:bg-cream/40 transition-colors">
                      <td className="px-4 py-3">{emirate}</td>
                      <td className="px-4 py-3">{fee}</td>
                      <td className="px-4 py-3">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-charcoal/50">
              * Delivery fees and times are subject to change. Free delivery is available on qualifying orders — see the announcement bar for the current threshold.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-charcoal text-2xl mb-4">Free Delivery</h2>
            <p>
              Orders above the free delivery threshold qualify for complimentary standard delivery across the UAE. The current threshold is displayed in the announcement bar at the top of every page. This threshold may change during promotional periods.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-charcoal text-2xl mb-4">Order Processing</h2>
            <p>
              Orders are processed within 1–2 business days (Sunday to Thursday). Orders placed on Friday or Saturday or on UAE public holidays will be processed the following business day. You will receive a WhatsApp or email notification once your order is dispatched.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-charcoal text-2xl mb-4">Order Tracking</h2>
            <p>
              Once dispatched, you will receive a tracking number. You can also view your order status by logging into your{" "}
              <Link href="/account" className="text-gold hover:underline">account</Link>.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-charcoal text-2xl mb-4">Cash on Delivery (COD)</h2>
            <p>
              Cash on Delivery is available across all Emirates. Please have the exact amount ready for the courier. COD orders are confirmed by our team before dispatch.
            </p>
          </section>

          <section>
            <h2 className="font-cormorant text-charcoal text-2xl mb-4">Delivery Issues</h2>
            <p>
              If your order has not arrived within the stated delivery window, please contact us on WhatsApp or at{" "}
              <a href="mailto:hello@renosdubai.ae" className="text-gold hover:underline">hello@renosdubai.ae</a>. We will investigate and resolve the issue as quickly as possible.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
