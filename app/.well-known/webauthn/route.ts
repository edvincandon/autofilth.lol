import { HOSTS } from "@/lib/hosts";
import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ origins: HOSTS.map((host) => `https://${host}`) });
}
