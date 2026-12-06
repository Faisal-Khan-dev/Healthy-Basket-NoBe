import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

export async function POST(request: Request) {
  try {
    console.log("SUPABASE ENV CHECK:", {
      hasUrl: Boolean(process.env.SUPABASE_URL),
      hasSecretKey: Boolean(process.env.SUPABASE_SECRET_KEY),
    });
    if (!supabaseUrl || !supabaseSecretKey) {
      return NextResponse.json(
        { error: "Supabase environment variables are missing." },
        { status: 500 },
      );
    }

    const supabase = createClient(supabaseUrl, supabaseSecretKey);
    const order = await request.json();

    if (
      !order?.orderId ||
      !order?.customer ||
      !Array.isArray(order.items) ||
      order.items.length === 0
    ) {
      return NextResponse.json(
        { error: "Invalid order details." },
        { status: 400 },
      );
    }

    const customer = order.customer;

    const validItems = order.items.every(
      (item: any) =>
        typeof item.name === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        Number.isFinite(item.unitPrice) &&
        Number.isFinite(item.lineTotal),
    );

    if (!validItems) {
      return NextResponse.json(
        { error: "Invalid order items." },
        { status: 400 },
      );
    }

    const { data: savedOrderId, error } = await supabase.rpc(
      "create_order_with_items",
      {
        p_order: order,
      },
    );

    if (error) {
      console.error("Supabase order save error:", error);

      return NextResponse.json(
        { error: "Could not save order in Supabase." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      orderId: order.orderId,
      databaseId: savedOrderId,
      message: "Order saved in Supabase.",
    });
  } catch (error) {
    console.error("Order API error:", error);

    return NextResponse.json(
      { error: "Order submission failed." },
      { status: 500 },
    );
  }
}
