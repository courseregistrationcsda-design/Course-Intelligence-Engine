import type { CampaignRecord } from "@/lib/domain/campaign";

/**
 * In-memory campaign list used ONLY when Supabase env vars are not configured.
 * Starts completely empty — never fabricates institutional data.
 */
const globalForCampaigns = globalThis as unknown as {
  __csdaLocalCampaigns?: CampaignRecord[];
};

export function getLocalCampaigns(): CampaignRecord[] {
  if (!globalForCampaigns.__csdaLocalCampaigns) {
    globalForCampaigns.__csdaLocalCampaigns = [];
  }
  return globalForCampaigns.__csdaLocalCampaigns;
}

export function addLocalCampaign(record: CampaignRecord): CampaignRecord {
  const list = getLocalCampaigns();
  list.unshift(record);
  return record;
}

export function findLocalCampaign(id: string): CampaignRecord | undefined {
  return getLocalCampaigns().find((c) => c.id === id);
}
