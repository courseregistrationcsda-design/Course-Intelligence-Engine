import type { KnowledgeItem } from "@/lib/domain/knowledge";

/**
 * In-memory Knowledge Base store used ONLY when Supabase env vars are not
 * configured. Starts completely empty — never invents CSDA institutional data.
 */
const globalForKb = globalThis as unknown as {
  __csdaKnowledgeItems?: KnowledgeItem[];
};

export function getKnowledgeItems(): KnowledgeItem[] {
  if (!globalForKb.__csdaKnowledgeItems) {
    globalForKb.__csdaKnowledgeItems = [];
  }
  return globalForKb.__csdaKnowledgeItems;
}

export function addKnowledgeItem(item: KnowledgeItem): KnowledgeItem {
  const list = getKnowledgeItems();
  list.unshift(item);
  return item;
}

export function findKnowledgeItem(id: string): KnowledgeItem | undefined {
  return getKnowledgeItems().find((k) => k.id === id);
}

export function updateKnowledgeItem(
  id: string,
  updater: (current: KnowledgeItem) => KnowledgeItem
): KnowledgeItem | undefined {
  const list = getKnowledgeItems();
  const idx = list.findIndex((k) => k.id === id);
  if (idx === -1) return undefined;
  const updated = updater(list[idx]);
  list[idx] = updated;
  return updated;
}

export function bumpMinorVersion(version: string): string {
  const parts = version.split(".").map((n) => Number(n));
  if (parts.length !== 3 || parts.some(Number.isNaN)) return "1.1.0";
  return `${parts[0]}.${parts[1] + 1}.0`;
}
