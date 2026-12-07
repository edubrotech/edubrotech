import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, topic, timeline, message, type } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required fields." },
        { status: 400 }
      );
    }

    // In a live production environment with Resend API key configured:
    // const resendApiKey = process.env.RESEND_API_KEY;
    // await resend.emails.send(...)

    // Log simulated lead / inquiry
    console.log("[INQUIRY_RECEIVED]", {
      type: type || "1on1",
      name,
      email,
      company: company || "N/A",
      timeline: timeline || "immediate",
      topic: topic || "General",
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry received successfully. Our engineering lead will reach out soon.",
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json(
      { error: "Failed to process inquiry.", details: errorMessage },
      { status: 500 }
    );
  }
}
