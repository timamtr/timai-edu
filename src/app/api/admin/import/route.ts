import { NextResponse } from "next/server";
import { requireAdminApi } from "@/features/auth/api-guard";
import { bulkImportPayloadSchema } from "@/lib/validations/admin";

export async function POST(request: Request) {
  const guard = await requireAdminApi();
  if ("errorResponse" in guard) return guard.errorResponse;

  const body = await request.json();
  const parsed = bulkImportPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Импорт деректері қате" },
      { status: 400 }
    );
  }

  const { data, error } = await guard.supabase.rpc(
    "admin_bulk_import_into_tests",
    {
      p_items: parsed.data.items,
      p_attach: parsed.data.attachToTests,
    }
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const result = (data ?? {}) as {
    imported?: number;
    tests?: Record<string, number>;
  };

  return NextResponse.json({
    importedCount: result.imported ?? 0,
    tests: result.tests ?? {},
  });
}
