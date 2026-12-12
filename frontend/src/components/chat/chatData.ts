// Static dummy data for the chat screen. Replace with API data later.

export type MessageBlock = { type: "text" | "code"; content: string };

export type Message = {
  id: string;
  role: "user" | "assistant";
  blocks: MessageBlock[];
};

export type Chat = {
  id: string;
  title: string;
  contextUsage: number;
  isTyping: boolean;
  messages: Message[];
};

export const PRESET_INSTRUCTIONS = ["Keep replies short", "Use TypeScript", "Friendly tone", "Add examples"];

export const DUMMY_REPLY = "This is a placeholder reply. The AI is not connected yet.";

export const DUMMY_CHATS: Chat[] = [
  {
    id: "chat-1",
    title: "Reverse a string",
    contextUsage: 30,
    isTyping: false,
    messages: [
      {
        id: "chat-1-1",
        role: "user",
        blocks: [{ type: "text", content: "How do I reverse a string?" }],
      },
      {
        id: "chat-1-2",
        role: "assistant",
        blocks: [
          { type: "text", content: "Split it, reverse it, and join it back:" },
          {
            type: "code",
            content: 'function reverse(s: string): string {\n  return s.split("").reverse().join("");\n}',
          },
        ],
      },
      {
        id: "chat-1-3",
        role: "user",
        blocks: [{ type: "text", content: "And remove spaces too?" }],
      },
      {
        id: "chat-1-4",
        role: "assistant",
        blocks: [
          { type: "text", content: "Sure, strip them first:" },
          { type: "code", content: 'const clean = s.replace(/\\s/g, "");' },
        ],
      },
    ],
  },
  {
    id: "chat-2",
    title: "What is the difference between SQL and NoSQL databases?",
    contextUsage: 12,
    isTyping: false,
    messages: [
      {
        id: "chat-2-1",
        role: "user",
        blocks: [{ type: "text", content: "What is the difference between SQL and NoSQL databases?" }],
      },
      {
        id: "chat-2-2",
        role: "assistant",
        blocks: [
          {
            type: "text",
            content: "SQL databases store data in tables with a fixed schema. NoSQL databases use flexible formats like documents.",
          },
        ],
      },
    ],
  },
  {
    id: "chat-3",
    title: "Explain REST APIs",
    contextUsage: 8,
    isTyping: false,
    messages: [
      {
        id: "chat-3-1",
        role: "user",
        blocks: [{ type: "text", content: "Explain REST APIs" }],
      },
      {
        id: "chat-3-2",
        role: "assistant",
        blocks: [
          {
            type: "text",
            content: "A REST API lets apps talk over HTTP. Each URL is a resource, and methods like GET and POST act on it.",
          },
        ],
      },
    ],
  },
];
