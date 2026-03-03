import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimiter";
import { removeImageBackground } from "@/lib/removeBgService";
import { validateImageFile } from "@/lib/validation";

export async function POST(request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "local";
    const rateLimit = checkRateLimit(`remove-bg:${ip}`, { limit: 12, windowMs: 60_000 });

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: "Rate limit exceeded. Please try again in a minute." },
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

    const processed = await removeImageBackground(file);
    const imageUrl = `data:image/png;base64,${processed.toString("base64")}`;

    return NextResponse.json({ success: true, imageUrl });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Background removal failed." },
      { status: 500 },
    );
  }
}