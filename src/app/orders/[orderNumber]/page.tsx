import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { readStore } from "@/lib/data/store";
import { buildWhatsAppUrl, formatAed } from "@/lib/uae";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const db = await readStore();
  const order = db.orders.find((o) => o.orderNumber === orderNumber);

  if (!order) notFound();

  const whatsappUrl = buildWhatsAppUrl(
    db.settings.whatsappBusinessNumber,
    `Hello RENOS Dubai Concierge, I am enquiring about order ${order.orderNumber}.`
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
      <div className="border border-beige bg-white p-8 sm:p-10 space-y-6">
        <div className="flex items-start gap-4 border-b border-beige pb-6">
          <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0 mt-1" />
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold-dark">
              RENOS DUBAI · ORDER RECORDED
            </p>
            <h1 className="font-serif text-3xl text-charcoal mt-1">
              Thank You, {order.customerName}
            </h1>
            <p className="text-sm text-charcoal/75 mt-1">
              Order Number: <strong className="text-charcoal">{order.orderNumber}</strong>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-charcoal/60">
              Delivery Address
            </p>
            <p className="font-medium text-charcoal">{order.customerName}</p>
            <p className="text-charcoal/80">
              {order.apartmentOrVilla}, {order.buildingName}
            </p>
            <p className="text-charcoal/80">
              {order.area}, {order.emirate}, UAE
            </p>
            <p className="text-charcoal/80">{order.customerPhone}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-charcoal/60">
              Payment & Status
            </p>
            <p className="text-charcoal">
              Method: {order.paymentMethod === "cod" ? "Cash on Delivery" : "Card Payment"}
            </p>
            <p className="text-charcoal capitalize">
              Payment Status: {order.paymentStatus.replace("_", " ")}
            </p>
            <p className="text-charcoal capitalize">
              Order Status: {order.orderStatus}
            </p>
          </div>
        </div>

        <div className="border-t border-b border-beige py-4 divide-y divide-beige/60">
          {order.items.map((item) => (
            <div key={item.id} className="py-2.5 flex justify-between text-sm">
              <div>
                <p className="font-medium text-charcoal">{item.productNameEn}</p>
                <p className="text-xs text-charcoal/65">
                  {item.variantLabel} × {item.quantity}
                </p>
              </div>
              <p className="tabular-nums font-medium">{formatAed(item.lineTotalAed)}</p>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-charcoal/75">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatAed(order.subtotalAed)}</span>
          </div>
          {order.discountAed > 0 && (
            <div className="flex justify-between text-emerald-800">
              <span>Discount ({order.couponCode})</span>
              <span className="tabular-nums">-{formatAed(order.discountAed)}</span>
            </div>
          )}
          <div className="flex justify-between text-charcoal/75">
            <span>UAE Shipping ({order.emirate})</span>
            <span className="tabular-nums">
              {order.shippingFeeAed === 0 ? "Complimentary" : formatAed(order.shippingFeeAed)}
            </span>
          </div>
          <div className="flex justify-between text-xs text-charcoal/65">
            <span>UAE VAT ({order.vatRate}%)</span>
            <span className="tabular-nums">{formatAed(order.vatAed)}</span>
          </div>
          <div className="flex justify-between font-medium text-base pt-2 border-t border-beige">
            <span>Total Paid / Due</span>
            <span className="tabular-nums">{formatAed(order.totalAed)}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            href="/collections"
            className="px-6 py-3 bg-charcoal text-ivory text-xs tracking-[0.16em] uppercase hover:bg-gold-dark transition-colors"
          >
            Continue Shopping
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-beige hover:border-charcoal text-xs tracking-[0.16em] uppercase inline-flex items-center gap-2 text-charcoal"
          >
            <MessageCircle className="w-4 h-4 text-gold-dark" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
