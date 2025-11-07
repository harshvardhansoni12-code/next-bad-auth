import { NextRequest, NextResponse } from "next/server";

export function GET(req: Request) {
  return NextResponse.json({ message: "Profile route is working" });
}
