import Stripe from "stripe";

export type PaymentGatewayProvider = "stripe" | "network_international" | "telr" | "unconfigured";

export interface GatewayStatus {
  provider: PaymentGatewayProvider;
  isConfigured: boolean;
  displayName: string;
  missingVars: string[];
}

export function getPaymentGatewayStatus(): GatewayStatus {
  const configuredProvider = (process.env.PAYMENT_GATEWAY_PROVIDER || "unconfigured") as PaymentGatewayProvider;

  if (configuredProvider === "stripe") {
    const missing: string[] = [];
    if (!process.env.STRIPE_SECRET_KEY) missing.push("STRIPE_SECRET_KEY");
    if (!process.env.STRIPE_WEBHOOK_SECRET) missing.push("STRIPE_WEBHOOK_SECRET");
    return {
      provider: "stripe",
      isConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
      displayName: "Stripe UAE (AED)",
      missingVars: missing,
    };
  }

  if (configuredProvider === "network_international") {
    const missing: string[] = [];
    if (!process.env.NGENIUS_API_KEY) missing.push("NGENIUS_API_KEY");
    if (!process.env.NGENIUS_OUTLET_REF) missing.push("NGENIUS_OUTLET_REF");
    return {
      provider: "network_international",
      isConfigured: missing.length === 0,
      displayName: "Network International (N-Genius UAE)",
      missingVars: missing,
    };
  }

  if (configuredProvider === "telr") {
    const missing: string[] = [];
    if (!process.env.TELR_STORE_ID) missing.push("TELR_STORE_ID");
    if (!process.env.TELR_AUTH_KEY) missing.push("TELR_AUTH_KEY");
    return {
      provider: "telr",
      isConfigured: missing.length === 0,
      displayName: "Telr UAE Payment Gateway",
      missingVars: missing,
    };
  }

  return {
    provider: "unconfigured",
    isConfigured: false,
    displayName: "UAE Card Gateway (Pending Merchant Credentials)",
    missingVars: ["PAYMENT_GATEWAY_PROVIDER", "STRIPE_SECRET_KEY (or NGENIUS / TELR keys)"],
  };
}

export interface CreateCardSessionInput {
  orderNumber: string;
  amountAed: number;
  customerEmail: string;
  customerName: string;
  siteUrl: string;
  items: { name: string; unitAmountAed: number; quantity: number }[];
}

export type CardSessionResult =
  | {
      ok: true;
      provider: PaymentGatewayProvider;
      checkoutUrl: string;
      referenceId: string;
    }
  | {
      ok: false;
      code: "GATEWAY_NOT_CONFIGURED" | "GATEWAY_ERROR";
      message: string;
      missingVars: string[];
    };

/**
 * Initiates a server-side UAE card payment session.
 * Never stores raw card details and never simulates successful card payments.
 */
export async function createServerCardCheckoutSession(
  input: CreateCardSessionInput
): Promise<CardSessionResult> {
  const status = getPaymentGatewayStatus();

  if (!status.isConfigured) {
    return {
      ok: false,
      code: "GATEWAY_NOT_CONFIGURED",
      message: `Card gateway (${status.displayName}) is not configured yet. Configure ${status.missingVars.join(
        ", "
      )} in .env.local or choose Cash on Delivery when enabled.`,
      missingVars: status.missingVars,
    };
  }

  if (status.provider === "stripe" && process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        customer_email: input.customerEmail,
        client_reference_id: input.orderNumber,
        metadata: {
          orderNumber: input.orderNumber,
          customerName: input.customerName,
          market: "UAE",
        },
        line_items: input.items.map((item) => ({
          quantity: item.quantity,
          price_data: {
            currency: "aed",
            unit_amount: Math.round(item.unitAmountAed * 100),
            product_data: { name: item.name },
          },
        })),
        success_url: `${input.siteUrl}/orders/${encodeURIComponent(
          input.orderNumber
        )}?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${input.siteUrl}/checkout?cancelled=1`,
      });

      if (!session.url) {
        return {
          ok: false,
          code: "GATEWAY_ERROR",
          message: "Payment provider did not return a hosted checkout URL.",
          missingVars: [],
        };
      }

      return {
        ok: true,
        provider: "stripe",
        checkoutUrl: session.url,
        referenceId: session.id,
      };
    } catch (err) {
      return {
        ok: false,
        code: "GATEWAY_ERROR",
        message: err instanceof Error ? err.message : "Failed to create Stripe AED session.",
        missingVars: [],
      };
    }
  }

  return {
    ok: false,
    code: "GATEWAY_NOT_CONFIGURED",
    message: `Provider ${status.displayName} adapter requires live merchant API endpoint activation.`,
    missingVars: status.missingVars,
  };
}
