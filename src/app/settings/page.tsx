import { ModulePageHeader } from "@/components/ModulePageHeader";
import { APP_MODULES } from "@/lib/domain/modules";
import { getSupabaseEnvStatus } from "@/lib/supabase/status";

export default function SettingsPage() {
  const mod = APP_MODULES.find((m) => m.id === "settings-integrations")!;
  const supabaseStatus = getSupabaseEnvStatus();
  const aiProvider = process.env.AI_PROVIDER ?? "mock";
  const aiKeyConfigured = Boolean(process.env.AI_API_KEY);

  return (
    <div className="space-y-6">
      <ModulePageHeader
        moduleNumber={mod.number}
        title={mod.name}
        description={mod.description}
        directorGuidance={mod.directorGuidance}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#e7e5e0] bg-white p-6">
          <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
            Supabase Database & Storage
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[#44403c]">
            <li>
              URL Configured:{" "}
              <strong>{supabaseStatus.urlConfigured ? "Yes" : "No"}</strong>
            </li>
            <li>
              Anon Key Configured:{" "}
              <strong>{supabaseStatus.anonKeyConfigured ? "Yes" : "No"}</strong>
            </li>
            <li>
              Service Role Key (Server Only):{" "}
              <strong>
                {supabaseStatus.serviceRoleConfigured ? "Yes" : "No"}
              </strong>
            </li>
          </ul>
          <p className="mt-4 text-xs text-[#78716c]">
            Configure variables in <code>.env.local</code> using{" "}
            <code>.env.example</code> as a template.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e7e5e0] bg-white p-6">
          <h2 className="font-editorial text-xl font-semibold text-[#18181b]">
            AI Provider Adapter
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[#44403c]">
            <li>
              Active Provider: <strong className="font-mono">{aiProvider}</strong>
            </li>
            <li>
              API Key Configured:{" "}
              <strong>{aiKeyConfigured ? "Yes" : "No (using mock adapter)"}</strong>
            </li>
          </ul>
          <p className="mt-4 text-xs text-[#78716c]">
            All AI calls run exclusively on the server via{" "}
            <code>src/lib/ai/registry.ts</code>. Keys are never sent to the
            browser.
          </p>
        </div>
      </div>
    </div>
  );
}
