import { NextResponse } from "next/server";
import { getPaymentGatewayStatus } from "@/lib/payments/gateway";

export async function GET() {
  const status = getPaymentGatewayStatus();
  return NextResponse.json({
    provider: status.provider,
    isConfigured: status.isConfigured,
    displayName: status.displayName,
  });
}
