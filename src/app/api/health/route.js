import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      status: "ok",
      service: "shopping-solution-ai",
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}