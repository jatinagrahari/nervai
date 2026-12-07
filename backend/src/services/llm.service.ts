import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat.mjs";
import { ApiError } from "../utils/ApiError.js";
import { groq } from "../lib/groq.js";
import { defaultModel } from "../constants/llm.constants.js";
import type { LlmReply } from "../types/llm.types.js";

export const getLlmReply = async (
  messages: ChatCompletionMessageParam[],
): Promise<LlmReply> => {
  try {
    const response = await groq.chat.completions.create({
      messages: messages,
      model: defaultModel,
    });
    return {
      reply: response.choices[0]?.message?.content || "",
      inputTokens: response.usage?.prompt_tokens ?? 0,
      outputTokens: response.usage?.completion_tokens ?? 0,
      model: response.model,
    };
  } catch (error) {
    console.error(error);
    throw new ApiError(502, `Ai Service failed`);
  }
};
