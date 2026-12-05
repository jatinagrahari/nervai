interface Option {
  id: string;
  title: string;
  prompt: string;
  group: string;
  conflictsWith: string[];
}

export const INSTRUCTION_OPTIONS: Option[] = [
  //length
  {
    id: "short-answers",
    title: "Short answers",
    prompt:
      "Keep every reply short, 2 to 3 sentences, unless the user asks for more detail.",
    group: "length",
    conflictsWith: ["step-by-step"],
  },
  {
    id: "detailed-answers",
    title: "Detailed answers",
    prompt:
      "Give full, detailed replies. Explain the reasoning and cover edge cases.",
    group: "length",
    conflictsWith: [],
  },

  // tone
  {
    id: "casual-tone",
    title: "Casual tone",
    prompt: "Use a friendly, casual tone, like talking to a friend.",
    group: "tone",
    conflictsWith: [],
  },
  {
    id: "formal-tone",
    title: "Formal tone",
    prompt: "Use a professional, formal tone. No slang.",
    group: "tone",
    conflictsWith: [],
  },

  // level
  {
    id: "beginner-level",
    title: "Explain like a beginner",
    prompt:
      "Explain in simple words, as if the user is a beginner. Avoid jargon, or explain it when used.",
    group: "level",
    conflictsWith: [],
  },
  {
    id: "expert-level",
    title: "Expert level",
    prompt:
      "Assume the user is an expert. Skip basics and use technical terms freely.",
    group: "level",
    conflictsWith: [],
  },

  // format
  {
    id: "bullet-points",
    title: "Bullet points",
    prompt: "Format replies as bullet points where possible.",
    group: "format",
    conflictsWith: [],
  },
  {
    id: "step-by-step",
    title: "Step by step",
    prompt: "Break answers into numbered steps.",
    group: "format",
    conflictsWith: ["short-answers"],
  },
  {
    id: "plain-text",
    title: "Plain paragraphs",
    prompt: "Reply in plain paragraphs. No lists, no headings.",
    group: "format",
    conflictsWith: [],
  },
];
