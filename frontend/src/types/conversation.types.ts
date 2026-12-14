import type { Message } from "./message.types";

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationDetails {
  id: string;
  userId: string;
  title: string;
  optionIds: string[];
  customInstruction: string | null;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
}
