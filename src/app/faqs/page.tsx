import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | RENOS Dubai",
  description: "Frequently asked questions about RENOS Dubai — shipping, returns, fabrics, hijab care, payment methods and more.",
};

const faqs: { category: string; questions: { q: string; a: string }[] }[] = [
  {
    category: "Orders & Delivery",
    questions: [
      {
        q: "How long does delivery take?",
        a: "Standard delivery across the UAE takes 2–4 business days. Dubai orders may arrive within 1–2 business days. Express same-day or next-day options are available at checkout depending on your emirate.",
      },
      {
        q: "What are the delivery fees?",
        a: "Standard delivery is AED 20 across all Emirates. Orders above AED 250 qualify for free delivery. Fees and thresholds are subject to promotional changes — check the announcement bar at the top of the site for the latest offer.",
      },
      {
        q: "Which Emirates do you deliver to?",
        a: "We deliver to all seven Emirates: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain.",
      },
      {
        q: "Can I track my order?",
        a: "Yes. Once your order is dispatched, you will receive a tracking number via email or WhatsApp. You can also log in to your account and view your order history and status.",
      },
      {
        q: "Do you offer Cash on Delivery?",
        a: "Yes, Cash on Delivery (COD) is available across the UAE. Please have the exact amount ready for the courier. COD orders are confirmed before dispatch.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What is your return policy?",
        a: "We accept returns within 14 days of delivery, provided the item is unworn, unwashed and in its original packaging with all tags attached. Sale items and underscarves cannot be returned for hygiene reasons.",
      },
      {
        q: "How do I return an item?",
        a: "Contact our team via WhatsApp or email at hello@renosdubai.ae within 14 days of receiving your order. We will arrange a collection or provide a return drop-off address. Refunds are processed within 5–7 business days of receiving the return.",
      },
      {
        q: "Can I exchange an item?",
        a: "Yes, exchanges for a different colour or size are welcome subject to availability. Contact us and we will guide you through the process.",
      },
    ],
  },
  {
    category: "Fabrics & Products",
    questions: [
      {
        q: "What fabrics do you use?",
        a: "Our hijabs are available in silk chiffon, jersey, cotton, modal, and mulberry silk. Each product page includes a full fabric breakdown so you can choose the best option for your lifestyle and climate.",
      },
      {
        q: "How do I care for my hijab?",
        a: "Most of our hijabs should be hand-washed in cold water or machine-washed on a gentle cycle at 30°C. Silk hijabs should be hand-washed and air-dried flat. Avoid tumble drying. Full care instructions are on each product page and label.",
      },
      {
        q: "Are your abayas true to size?",
        a: "Our abayas are designed with a relaxed, modest silhouette. We provide a detailed size guide on each product page. If you are between sizes, we recommend sizing up for a more comfortable modest fit.",
      },
      {
        q: "Do your products come in limited colours?",
        a: "Each product is available in a curated selection of colours chosen for the UAE lifestyle. New colourways are added seasonally. Sign up to our newsletter to be the first to know.",
      },
    ],
  },
  {
    category: "Payment & Pricing",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept credit and debit cards (Visa, Mastercard) via our secure payment gateway, as well as Cash on Delivery (COD). All prices are displayed in UAE Dirhams (AED).",
      },
      {
        q: "Are prices inclusive of VAT?",
        a: "Yes. All displayed prices include 5% UAE VAT. Your invoice will show the VAT breakdown.",
      },
      {
        q: "Do you offer discount codes?",
        a: "Yes. Subscribe to our newsletter to receive exclusive discount codes. We also run seasonal promotions during Ramadan, Eid and UAE National Day. Codes can be applied at checkout.",
      },
    ],
  },
  {
    category: "Account & Privacy",
    questions: [
      {
        q: "Do I need an account to order?",
        a: "No, you can complete a guest checkout. However, creating an account lets you track orders, save delivery addresses and manage your wishlist.",
      },
      {
        q: "How do I reset my password?",
        a: "Click 'Forgot Password' on the login page and enter your email address. You will receive a reset link within a few minutes.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes. We do not store any card details on our servers. All card payments are processed through our PCI-compliant payment gateway with industry-standard encryption.",
      },
    ],
  },
];

export default function FAQsPage() {
  return (
    <main className="bg-ivory min-h-screen">
      {/* Page Header */}
      <section className="bg-cream py-16 text-center border-b border-beige/50">
        <p className="text-gold uppercase tracking-[0.3em] text-xs font-jakarta mb-3">Help Centre</p>
        <h1 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">
          Frequently Asked Questions
        </h1>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-16">
        {faqs.map((section) => (
          <div key={section.category} className="mb-14">
            <h2 className="font-cormorant text-charcoal text-2xl mb-6 pb-3 border-b border-beige">
              {section.category}
            </h2>
            <div className="space-y-6">
              {section.questions.map((item) => (
                <details
                  key={item.q}
                  className="group border border-beige/60 open:border-gold/40 transition-colors"
                >
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none hover:bg-cream/50 transition-colors">
                    <span className="font-jakarta text-charcoal text-sm font-medium">{item.q}</span>
                    <span className="flex-shrink-0 w-5 h-5 text-gold group-open:rotate-45 transition-transform duration-200 text-lg leading-none">
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-5 pt-2 text-charcoal/65 font-jakarta text-sm leading-relaxed border-t border-beige/40">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}

        {/* Still have questions */}
        <div className="mt-10 p-8 bg-cream border border-beige/50 text-center">
          <h3 className="font-cormorant text-charcoal text-2xl mb-3">Still Have a Question?</h3>
          <p className="text-charcoal/65 font-jakarta text-sm mb-6">
            Our team is happy to help. Reach us on WhatsApp or email.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971501234567"}?text=${encodeURIComponent("Hello, I have a question.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#25D366] text-white font-jakarta text-xs uppercase tracking-widest hover:bg-[#1ebe59] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="mailto:hello@renosdubai.ae"
              className="px-6 py-3 border border-charcoal text-charcoal font-jakarta text-xs uppercase tracking-widest hover:bg-charcoal hover:text-ivory transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
