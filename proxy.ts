import { parseStatus } from "@/lib/definitions";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export const config = {
  matcher: [
    {
      source: "/form/:slug",
      has: [{ type: "query", key: "response_status" }],
    },
  ],
};

/** Password managers read the status of the page after a submit */
export default function proxy({ nextUrl }: NextRequest) {
  const status = parseStatus(nextUrl.searchParams.get("response_status"));
  return NextResponse.rewrite(nextUrl, { status });
}
