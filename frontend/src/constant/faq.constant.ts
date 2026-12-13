// src/constants/faq.constants.ts
import type { FaqItem } from "../types/home.types";

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does Nerv AI do?",
    answer:
      "It saves your instructions once and sends them with every message, so the AI never forgets how you want it to reply.",
  },
  {
    question: "Is Nerv AI free?",
    answer:
      "Yes. Nerv AI is completely free right now. Paid plans may come later.",
  },
  {
    question: "Can I write my own instructions?",
    answer:
      "Yes. You can pick from preset options or write one custom instruction for the whole chat.",
  },
  {
    question: "How does it save tokens?",
    answer:
      "You do not repeat your instructions in every message, and short-answer options keep replies small, so fewer tokens are used.",
  },
  {
    question: "Are my chats private?",
    answer:
      "Yes. Your messages are encrypted before they are saved in the database.",
  },
];
