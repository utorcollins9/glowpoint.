import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { orderRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const { success } = await orderRateLimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many order attempts. Please try again later." },
        { status: 429 },
      );
    }
  } catch {
    return NextResponse.json(
      {
        error:
          "Our service is temporarily unavailable. Please try again shortly.",
      },
      { status: 503 },
    );
  }
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !secretKey) {
      return NextResponse.json(
        { error: "Server configuration is missing." },
        { status: 500 },
      );
    }

    const supabase = createClient(supabaseUrl, secretKey);

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 },
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid request data." },
        { status: 400 },
      );
    }

    const { customerName, customerEmail, customerPhone, items } = body;

    // Validate customer details
    // Validate customer details
    if (
      typeof customerName !== "string" ||
      customerName.trim().length < 2 ||
      customerName.trim().length > 100 ||
      typeof customerEmail !== "string" ||
      customerEmail.trim().length > 254 ||
      !customerEmail.trim() ||
      typeof customerPhone !== "string" ||
      customerPhone.trim().length < 7 ||
      customerPhone.trim().length > 20
    ) {
      return NextResponse.json(
        { error: "Please provide all customer details." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    // Validate order items
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return NextResponse.json(
        { error: "Your cart is empty." },
        { status: 400 },
      );
    }

    const validItems = items.every(
      (item) =>
        item &&
        typeof item.id === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99,
    );

    if (!validItems) {
      return NextResponse.json(
        { error: "Invalid order items." },
        { status: 400 },
      );
    }

    const productIds = items.map((item) => item.id);

    if (new Set(productIds).size !== productIds.length) {
      return NextResponse.json(
        { error: "Duplicate products were found in your cart." },
        { status: 400 },
      );
    }

    // Fetch trusted product information from Supabase
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, name, price, stock, is_active")
      .in("id", productIds);

    if (productsError || !products) {
      return NextResponse.json(
        { error: "Could not verify your products." },
        { status: 500 },
      );
    }

    if (products.length !== items.length) {
      return NextResponse.json(
        { error: "One or more products could not be found." },
        { status: 400 },
      );
    }

    const orderItems = [];

    for (const item of items) {
      const product = products.find((p) => p.id === item.id);

      if (!product || !product.is_active) {
        return NextResponse.json(
          { error: "A product in your cart is unavailable." },
          { status: 400 },
        );
      }

      if (product.stock < item.quantity) {
        return NextResponse.json(
          { error: `${product.name} does not have enough stock.` },
          { status: 400 },
        );
      }

      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        quantity: item.quantity,
        unit_price: product.price,
      });
    }

    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.unit_price * item.quantity,
      0,
    );

    // Save the main order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name: customerName.trim(),
        email: customerEmail.trim(),
        phone: customerPhone.trim(),
        total_amount: totalAmount,
        status: "pending",
        payment_status: "unpaid",
      })
      .select("id")
      .single();

    if (orderError || !order) {
      return NextResponse.json(
        { error: "Could not save your order." },
        { status: 500 },
      );
    }

    // Save individual products belonging to the order
    const itemsToInsert = orderItems.map((item) => ({
      ...item,
      order_id: order.id,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(itemsToInsert);

    if (itemsError) {
      // Remove the incomplete order if its items could not be saved
      await supabase.from("orders").delete().eq("id", order.id);

      return NextResponse.json(
        { error: "Could not save the products in your order." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        message: "Order saved successfully.",
        orderId: order.id,
        totalAmount,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while processing your order." },
      { status: 500 },
    );
  }
}
