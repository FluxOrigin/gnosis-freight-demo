// app/api/containers/route.ts
import { NextResponse } from "next/server";
import { store, randomUpdate, markDelivered } from "../../../lib/store";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ data: store.containers });
}

export async function POST() {
  randomUpdate();
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => ({} as { id?: string; action?: string }));
  if (body.action === "deliver" && typeof body.id === "string") {
    markDelivered(body.id);
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false, error: "invalid request" }, { status: 400 });
}