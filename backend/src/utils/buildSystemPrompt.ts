import { DEFAULT_SYSTEM_PROMPT } from "../constants/llm.constants.js";
import { INSTRUCTION_OPTIONS } from "../constants/options.js";

export const buildSystemPrompt = (
  optionIds: string[],
  customInstruction: string | null,
): string => {
  const generatedPrompt: string[] = [DEFAULT_SYSTEM_PROMPT];

  if (customInstruction) {
    generatedPrompt.push(customInstruction);
    const prompt: string = generatedPrompt.join(" ");
    return prompt;
  }

  if (optionIds.length !== 0) {
    optionIds.map((id) => {
      const option = INSTRUCTION_OPTIONS.find((option) => id === option.id);
      if (option) {
        generatedPrompt.push(option.prompt);
      }
    });
  }

  const prompt: string = generatedPrompt.join(" ");
  return prompt;
};
