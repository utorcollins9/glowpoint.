import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { contactRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const { success } = await contactRateLimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many contact submissions. Please try again later." },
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
        { error: "Invalid message data." },
        { status: 400 },
      );
    }

    const { fullName, email, subject, message } = body;

    if (
      typeof fullName !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !fullName.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (
      fullName.trim().length > 100 ||
      email.trim().length > 254 ||
      message.trim().length > 5000 ||
      (subject !== undefined &&
        subject !== null &&
        typeof subject !== "string") ||
      (typeof subject === "string" && subject.trim().length > 150)
    ) {
      return NextResponse.json(
        { error: "One or more fields are too long." },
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

    const supabase = createClient(supabaseUrl, secretKey);

    const { error } = await supabase.from("contact_messages").insert({
      full_name: fullName.trim(),
      email: email.trim(),
      subject: subject?.trim() || null,
      message: message.trim(),
      is_read: false,
    });

    if (error) {
      console.error("Contact message error:", error);

      return NextResponse.json(
        { error: "Could not save your message." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { message: "Your message was sent successfully." },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
