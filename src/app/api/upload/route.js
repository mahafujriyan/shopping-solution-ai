import { NextResponse } from "next/server";
import { validateImageFile } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimiter";

export async function POST(request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "local";
    const rateLimit = checkRateLimit(`upload:${ip}`, { limit: 30, windowMs: 60_000 });

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many requests." },
        { status: 429 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("image");

    const validationError = validateImageFile(file);
    if (validationError) {
      return NextResponse.json(
        { success: false, error: validationError },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Upload failed." },
      { status: 500 },
    );
  }
}