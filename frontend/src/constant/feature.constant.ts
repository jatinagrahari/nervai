import type { FeatureItem } from "../types/home.types";

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "preset-options",
    title: "Preset instruction options",
    text: "Ready-made options you can turn on with one click.",
    iconPath: "M4 6h16M4 12h16M4 18h10",
  },
  {
    id: "custom-instructions",
    title: "Custom instructions",
    text: "Write your own rules in plain words and reuse them in any chat.",
    iconPath: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  },
  {
    id: "chat-history",
    title: "Chat sessions with history",
    text: "Keep separate chats and come back to them whenever you want.",
    iconPath: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2",
  },
  {
    id: "usage-log",
    title: "Usage log",
    text: "See how much of your context and tokens each chat is using.",
    iconPath: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  },
  {
    id: "token-savings",
    title: "Token savings",
    text: "Shorter, focused answers mean fewer tokens spent on every reply.",
    iconPath: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  },
  {
    id: "free-to-start",
    title: "Free to start",
    text: "Create an account and start chatting without paying anything.",
    iconPath:
      "M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z",
  },
];
