import { MockAIProviderAdapter } from "./mock-adapter";
import type { AIProviderAdapter } from "./types";

/**
 * Server-side AI adapter factory.
 * Reads AI_PROVIDER from process.env and falls back safely to MockAIProviderAdapter
 * when no live provider credentials are configured.
 */
export function getAIProviderAdapter(): AIProviderAdapter {
  const configuredProvider = process.env.AI_PROVIDER ?? "mock";

  // Live adapters (openai, anthropic, google) will be plugged in during Phase 2+
  // without coupling the rest of the application to any single vendor.
  if (configuredProvider === "mock" || !process.env.AI_API_KEY) {
    return new MockAIProviderAdapter();
  }

  return new MockAIProviderAdapter();
}
