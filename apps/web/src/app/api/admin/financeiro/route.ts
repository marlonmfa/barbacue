import { NextResponse } from "next/server";
import { withRole } from "@/lib/admin-auth";
import { loadFinanceiro } from "@/lib/financeiro/queries";

export const GET = withRole("admin", async () =>
  NextResponse.json(await loadFinanceiro(), { headers: { "Cache-Control": "no-store" } })
);
