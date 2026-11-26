import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | RENOS Dubai",
  description:
    "Get in touch with RENOS Dubai. We're available via WhatsApp, email and our social channels for product enquiries, order support and styling advice.",
};

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971501234567";

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello, I have an enquiry about RENOS Dubai."
  )}`;

  return (
    <main className="bg-ivory min-h-screen">
      {/* Page Header */}
      <section className="bg-cream py-16 text-center border-b border-beige/50">
        <p className="text-gold uppercase tracking-[0.3em] text-xs font-jakarta mb-3">Get in Touch</p>
        <h1 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">Contact Us</h1>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Contact Details */}
        <div>
          <h2 className="font-cormorant text-charcoal text-2xl mb-8">We&rsquo;d Love to Hear From You</h2>
          <div className="space-y-6 text-charcoal/70 font-jakarta text-sm leading-relaxed">
            <p>
              Whether you have a question about an order, need styling advice, or would like to know more about our collections — our team is here to help.
            </p>

            <div className="space-y-5 pt-4">
              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-charcoal/5 flex items-center justify-center rounded-sm flex-shrink-0">
                  <svg className="w-5 h-5 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="text-charcoal font-medium text-sm mb-1">WhatsApp</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:underline"
                  >
                    Chat with us on WhatsApp
                  </a>
                  <p className="text-charcoal/50 text-xs mt-1">Available Sat–Thu, 9am–9pm GST</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-charcoal/5 flex items-center justify-center rounded-sm flex-shrink-0">
                  <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-charcoal font-medium text-sm mb-1">Email</p>
                  <a href="mailto:hello@renosdubai.ae" className="text-gold hover:underline">
                    hello@renosdubai.ae
                  </a>
                  <p className="text-charcoal/50 text-xs mt-1">We reply within 24 hours</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-charcoal/5 flex items-center justify-center rounded-sm flex-shrink-0">
                  <svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-charcoal font-medium text-sm mb-1">Location</p>
                  <p className="text-charcoal/65">Dubai, United Arab Emirates</p>
                  <p className="text-charcoal/50 text-xs mt-1">Online-first. Nationwide delivery.</p>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-charcoal/5 flex items-center justify-center rounded-sm flex-shrink-0">
                  <svg className="w-5 h-5 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
                <div>
                  <p className="text-charcoal font-medium text-sm mb-1">Instagram</p>
                  <a
                    href="https://instagram.com/renosdubai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:underline"
                  >
                    @renosdubai
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="font-cormorant text-charcoal text-2xl mb-8">Quick Help</h2>
          <div className="space-y-4">
            {[
              { label: "Track your order", href: "/account", desc: "Log in to view your order history and status." },
              { label: "Shipping & delivery", href: "/shipping-policy", desc: "Delivery times and fees across all 7 Emirates." },
              { label: "Returns & refunds", href: "/return-policy", desc: "14-day return policy on eligible items." },
              { label: "FAQs", href: "/faqs", desc: "Answers to our most commonly asked questions." },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block p-5 border border-beige hover:border-gold transition-colors group"
              >
                <p className="font-jakarta text-charcoal text-sm font-medium group-hover:text-gold transition-colors mb-1">
                  {item.label} →
                </p>
                <p className="text-charcoal/55 text-xs font-jakarta">{item.desc}</p>
              </Link>
            ))}
          </div>

          <div className="mt-10 p-6 bg-cream border border-beige/50">
            <p className="font-cormorant text-charcoal text-xl mb-3">Need Styling Advice?</p>
            <p className="text-charcoal/65 font-jakarta text-sm leading-relaxed mb-5">
              Our team is happy to help you choose the right hijab fabric, colour or abaya style for your occasion.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-jakarta text-xs uppercase tracking-widest hover:bg-[#1ebe59] transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
