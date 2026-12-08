import type { StepItem } from "../types/home.types";

export const STEP_ITEMS: StepItem[] = [
  {
    id: "pick-instructions",
    step: "1",
    title: "Pick your instructions",
    text: "Tick preset options like “keep replies short”, or write your own custom instruction.",
    iconPath:
      "M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9",
  },
  {
    id: "chat-normally",
    step: "2",
    title: "Chat normally",
    text: "Ask anything, the same way you would in any other AI chat.",
    iconPath: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  },
  {
    id: "nerv-keeps-active",
    step: "3",
    title: "Nerv keeps them active",
    text: "Your instructions are added to every message, so the AI never drifts away from them.",
    iconPath: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  },
];
