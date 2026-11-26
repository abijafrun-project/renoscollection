import { notFound, redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { readStore } from "@/lib/data/store";
import { formatAed } from "@/lib/uae";
import { PrintInvoiceButton } from "@/components/admin/PrintInvoiceButton";

export const dynamic = "force-dynamic";

export default async function AdminInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== "admin") {
    redirect("/auth/login");
  }

  const { id } = await params;
  const db = await readStore();
  const order = db.orders.find((o) => o.id === id || o.orderNumber === id);
  if (!order) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-white my-8 border border-beige">
      <div className="flex items-start justify-between border-b border-beige pb-6 mb-6">
        <div>
          <h1 className="font-serif text-3xl tracking-[0.2em] uppercase text-charcoal">
            RENOS DUBAI
          </h1>
          <p className="text-xs text-charcoal/70 mt-1">
            Tax Invoice · Dubai, United Arab Emirates
          </p>
          <p className="text-xs text-charcoal/60">{db.settings.supportEmail}</p>
        </div>

        <div className="text-end space-y-1">
          <p className="text-xs uppercase tracking-wider text-charcoal/60">Invoice No.</p>
          <p className="font-medium text-charcoal">{order.orderNumber}</p>
          <p className="text-xs text-charcoal/65">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
          <div className="pt-2 no-print">
            <PrintInvoiceButton />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 text-sm mb-8">
        <div>
          <p className="text-xs uppercase tracking-wider text-charcoal/60 mb-1">Bill / Ship To</p>
          <p className="font-medium">{order.customerName}</p>
          <p className="text-charcoal/80">{order.customerEmail}</p>
          <p className="text-charcoal/80">{order.customerPhone}</p>
          <p className="text-charcoal/80 mt-1">
            {order.apartmentOrVilla}, {order.buildingName}, {order.area}, {order.emirate}, UAE
          </p>
        </div>
        <div className="text-end">
          <p className="text-xs uppercase tracking-wider text-charcoal/60 mb-1">Payment</p>
          <p>{order.paymentMethod === "cod" ? "Cash on Delivery" : "Card Payment"}</p>
          <p className="capitalize text-xs text-charcoal/75">
            Status: {order.paymentStatus.replace("_", " ")}
          </p>
        </div>
      </div>

      <table className="w-full text-sm border-collapse mb-8">
        <thead>
          <tr className="border-b border-charcoal text-xs uppercase tracking-wider text-left">
            <th className="py-2">Piece</th>
            <th className="py-2">SKU</th>
            <th className="py-2 text-right">Qty</th>
            <th className="py-2 text-right">Unit (AED)</th>
            <th className="py-2 text-right">Total (AED)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-beige">
          {order.items.map((item) => (
            <tr key={item.id}>
              <td className="py-3">
                <p className="font-medium">{item.productNameEn}</p>
                <p className="text-xs text-charcoal/65">{item.variantLabel}</p>
              </td>
              <td className="py-3 text-xs text-charcoal/70">{item.sku}</td>
              <td className="py-3 text-right tabular-nums">{item.quantity}</td>
              <td className="py-3 text-right tabular-nums">{formatAed(item.unitPriceAed)}</td>
              <td className="py-3 text-right tabular-nums">{formatAed(item.lineTotalAed)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="max-w-xs ms-auto space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatAed(order.subtotalAed)}</span>
        </div>
        {order.discountAed > 0 && (
          <div className="flex justify-between">
            <span>Discount ({order.couponCode})</span>
            <span className="tabular-nums">-{formatAed(order.discountAed)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Shipping ({order.emirate})</span>
          <span className="tabular-nums">{formatAed(order.shippingFeeAed)}</span>
        </div>
        <div className="flex justify-between text-xs text-charcoal/70">
          <span>UAE VAT ({order.vatRate}%)</span>
          <span className="tabular-nums">{formatAed(order.vatAed)}</span>
        </div>
        <div className="flex justify-between font-medium text-base pt-2 border-t border-charcoal">
          <span>Total (AED)</span>
          <span className="tabular-nums">{formatAed(order.totalAed)}</span>
        </div>
      </div>
    </div>
  );
}
