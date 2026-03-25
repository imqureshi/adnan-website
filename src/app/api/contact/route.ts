import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  if (!process.env.WEB3FORMS_KEY) {
    return NextResponse.json(
      { error: "WEB3FORMS_KEY is not configured" },
      { status: 500 },
    );
  }

  const body = await req.json();
  console.log("Received contact form submission:", process.env.WEB3FORMS_KEY);
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: process.env.WEB3FORMS_KEY,
      name: body.name,
      email: body.email,
      message: body.message,
      subject: `Portfolio Contact: ${body.name}`,
    }),
  });

  const text = await res.text();
  console.log("Web3Forms response:", text);
  let data: { success?: boolean };
  try {
    data = JSON.parse(text);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Invalid response from mail service" },
      { status: 500 },
    );
  }

  if (!res.ok || !data.success) {
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}
