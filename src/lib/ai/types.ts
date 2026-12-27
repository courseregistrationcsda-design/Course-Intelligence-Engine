export interface AIAnalysisRequest {
  systemPrompt: string;
  userPrompt: string;
  maxTokens?: number;
  temperature?: number;
}

export interface AIAnalysisResponse {
  provider: string;
  model: string;
  content: string;
  isMock: boolean;
  generatedAt: string;
}

/**
 * Provider-agnostic adapter interface.
 * Server-side only: never import or expose provider credentials in client code.
 */
export interface AIProviderAdapter {
  readonly name: string;
  readonly isConfigured: boolean;
  analyze(request: AIAnalysisRequest): Promise<AIAnalysisResponse>;
}
