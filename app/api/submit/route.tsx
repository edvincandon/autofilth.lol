import { parseStatus } from "@/lib/definitions";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const status = parseStatus(formData.get("status"));
  const mode = (formData.get("mode") as string | null) ?? "form_submit:action";
  const next = formData.get("next") as string | null;
  const definition = formData.get("definition") as string | null;
  const shadow = formData.get("shadow") as string | null;

  if (mode === "form_submit:action") {
    const params = new URLSearchParams();
    if (shadow) params.append("shadow", shadow);

    if (next && status === 200) params.append("definition", next);
    else {
      params.append("response_status", String(status));
      params.append("definition", definition ?? "");
    }

    /* relative: `req.nextUrl` is on localhost when served behind a proxy */
    return new NextResponse(null, {
      status: 302,
      headers: { Location: `/form?${params}` },
    });
  }

  return NextResponse.json({ ok: status === 200 }, { status });
}
