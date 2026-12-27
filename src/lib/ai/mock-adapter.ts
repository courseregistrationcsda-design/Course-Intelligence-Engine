import type {
  AIAnalysisRequest,
  AIAnalysisResponse,
  AIProviderAdapter,
} from "./types";

/**
 * Deterministic mock adapter used in Phase 1 before live AI credentials
 * are configured. Clearly marks all output with isMock: true.
 */
export class MockAIProviderAdapter implements AIProviderAdapter {
  readonly name = "mock";
  readonly isConfigured = true;

  async analyze(request: AIAnalysisRequest): Promise<AIAnalysisResponse> {
    return {
      provider: this.name,
      model: "deterministic-phase1-mock",
      content: JSON.stringify({
        notice:
          "Mock AI response — configure AI_PROVIDER and AI_API_KEY on the server for live analysis.",
        promptPreview: request.userPrompt.slice(0, 120),
      }),
      isMock: true,
      generatedAt: new Date().toISOString(),
    };
  }
}
