export type MessageRole = "USER" | "ASSISTANT";

export interface Message {
  id: string;
  conversationId: string;
  role: MessageRole;
  content: string;
  createdAt: string;
}

export interface MessagesPage {
  messages: Message[];
  nextCursor: string | null;
}

export interface SendMessageResponse {
  userMessage: Message;
  assistantMessage: Message;
  usage: {
    inputTokens: number;
    outputTokens: number;
    model: string;
  };
}

export interface SendMessageInput {
  content: string;
}

export interface SendMessagePayload {
  conversationId: string;
  content: string;
}
