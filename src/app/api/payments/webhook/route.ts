import { NextResponse } from "next/server";
import Stripe from "stripe";
import { updateStore } from "@/lib/data/store";

export async function POST(req: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    return NextResponse.json(
      { error: "Payment webhook not configured." },
      { status: 503 }
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  try {
    const rawBody = await req.text();
    const stripe = new Stripe(secretKey);
    const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderNumber = session.client_reference_id;
      if (orderNumber) {
        await updateStore((db) => {
          const order = db.orders.find((o) => o.orderNumber === orderNumber);
          if (order) {
            order.paymentStatus = "paid";
            order.orderStatus = "confirmed";
            order.paymentReference = session.id;
          }
          return db;
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Webhook verification failed." },
      { status: 400 }
    );
  }
}
