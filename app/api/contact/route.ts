import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  reason?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as ContactPayload;
  const { name, email, phone, reason, message } = body;

  if (!name || !email || !phone || !reason || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  // No email provider is configured yet, so submissions are logged here.
  // Wire this up to an email service (e.g. Resend, SendGrid, SES) using an
  // env var before launch so the office actually receives these requests.
  console.log("New contact form submission:", { name, email, phone, reason, message });

  return NextResponse.json({ ok: true });
}
