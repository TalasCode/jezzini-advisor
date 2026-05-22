import { NextResponse } from "next/server";

type ContactPayload = {
  locale?: "en" | "ar";
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

const responses = {
  en: {
    required: "All fields are required.",
    email: "Please provide a valid email address.",
    detail: "Please provide a little more detail in your message.",
    success:
      "Thank you. Your inquiry has been received and will be reviewed shortly.",
  },
  ar: {
    required: "يرجى تعبئة جميع الحقول المطلوبة.",
    email: "يرجى إدخال بريد إلكتروني صحيح.",
    detail: "يرجى إضافة تفاصيل أكثر قليلاً في رسالتك.",
    success: "شكراً لك. تم استلام طلبك وسيتم مراجعته في أقرب وقت.",
  },
} as const;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const locale = payload.locale === "ar" ? "ar" : "en";
  const copy = responses[locale];

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const phone = payload.phone?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (!name || !email || !phone || !message) {
    return NextResponse.json({ message: copy.required }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ message: copy.email }, { status: 400 });
  }

  if (message.length < 12) {
    return NextResponse.json({ message: copy.detail }, { status: 400 });
  }

  return NextResponse.json({ message: copy.success });
}
