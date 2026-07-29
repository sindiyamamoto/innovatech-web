import { contactSchema } from "@/components/contact-form";
import { sendContactEmail } from "@/lib/email";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.json();

  const pageOrigin = req.headers.get("referer") ?? "Não identificado";

  try {
    await sendContactEmail({ ...formData, pageOrigin });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("EmailJS error:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
