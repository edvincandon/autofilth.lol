import { findForm, parseStatus } from "@/lib/definitions";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const status = parseStatus(formData.get("status"));
  const mode = formData.get("mode") ?? "form_submit:action";

  if (mode === "form_submit:action") {
    const form = findForm(formData.get("form"));
    if (!form) return new NextResponse(null, { status: 404 });

    const next = status === 200 ? form.next : undefined;
    const shadow = formData.get("shadow");
    const params = new URLSearchParams();
    if (shadow) params.set("shadow", String(shadow));
    if (!next) params.set("response_status", String(status));

    /* relative: `req.nextUrl` is on localhost when served behind a proxy */
    return new NextResponse(null, {
      status: 302,
      headers: { Location: `/form/${next ?? form.slug}?${params}` },
    });
  }

  return NextResponse.json({ ok: status === 200 }, { status });
}
