import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { bookingRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const { success } = await bookingRateLimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many booking attempts. Please try again later." },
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
        { error: "Invalid booking data." },
        { status: 400 },
      );
    }

    const { customer_name, email, phone, service, booking_date, booking_time } =
      body;

    if (
      typeof customer_name !== "string" ||
      !customer_name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof phone !== "string" ||
      !phone.trim() ||
      typeof service !== "string" ||
      !service.trim() ||
      typeof booking_date !== "string" ||
      !booking_date.trim() ||
      typeof booking_time !== "string" ||
      !booking_time.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (
      typeof customer_name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof service !== "string" ||
      typeof booking_date !== "string" ||
      typeof booking_time !== "string" ||
      customer_name.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      service.trim().length > 150 ||
      customer_name.trim().length > 100 ||
      email.trim().length > 254 ||
      phone.trim().length > 30
    ) {
      return NextResponse.json(
        { error: "Invalid booking details." },
        { status: 400 },
      );
    }
    //Add Email validation here
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(booking_date) ||
      !/^\d{2}:\d{2}$/.test(booking_time)
    ) {
      return NextResponse.json(
        { error: "Invalid booking date or time." },
        { status: 400 },
      );
    }

    const [year, month, day] = booking_date.split("-").map(Number);

    const parsedDate = new Date(Date.UTC(year, month - 1, day));

    const [hours, minutes] = booking_time.split(":").map(Number);

    if (
      parsedDate.getUTCFullYear() !== year ||
      parsedDate.getUTCMonth() !== month - 1 ||
      parsedDate.getUTCDate() !== day ||
      hours > 23 ||
      minutes > 59
    ) {
      return NextResponse.json(
        { error: "Please provide a valid booking date and time." },
        { status: 400 },
      );
    }

    const bookingDateTime = new Date(
      `${booking_date}T${booking_time}:00+01:00`,
    );

    if (bookingDateTime.getTime() < Date.now()) {
      return NextResponse.json(
        { error: "Please select a future booking date and time." },
        { status: 400 },
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !secretKey) {
      return NextResponse.json(
        { error: "Server configuration is missing." },
        { status: 500 },
      );
    }

    const supabase = createClient(supabaseUrl, secretKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        customer_name: customer_name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        service: service.trim(),
        booking_date,
        booking_time,
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      console.error("Booking save error:", error);

      return NextResponse.json(
        { error: "Could not save your booking. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { message: "Booking saved successfully.", booking: data },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please try again." },
      { status: 400 },
    );
  }
}
