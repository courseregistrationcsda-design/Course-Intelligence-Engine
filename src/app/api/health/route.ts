import { NextResponse } from "next/server";
import { getSupabaseEnvStatus } from "@/lib/supabase/status";

/**
 * Safe server-side health check endpoint.
 * Never returns secrets, keys, or credential values.
 */
export async function GET() {
  const supabase = getSupabaseEnvStatus();
  const aiProvider = process.env.AI_PROVIDER ?? "mock";
  const aiKeyConfigured = Boolean(process.env.AI_API_KEY);

  return NextResponse.json({
    status: "ok",
    application: "CSDA Course Intelligence Engine",
    phase: "Phase 0 — Initialization & Architecture",
    timestamp: new Date().toISOString(),
    environment: {
      supabaseConfigured: supabase.readyForLiveDb,
      aiProvider,
      aiKeyConfigured,
    },
  });
}
