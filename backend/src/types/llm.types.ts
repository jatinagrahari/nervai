export interface LlmReply {
  reply: string;
  inputTokens: number;
  outputTokens: number;
  model: string;
}
