import { api } from "../lib/axios";
import type { ApiResponse } from "../types/api.types";
import type { MessagesPage, SendMessageResponse } from "../types/message.types";
import type { ConversationOptions } from "../types/option.types";

export const getMessages = async (conversationId: string, cursor?: string) => {
  const response = await api.get<ApiResponse<MessagesPage>>(
    `/messages/${conversationId}`,
    { params: { cursor } },
  );
  return response.data.data;
};

export const sendMessage = async (conversationId: string, content: string) => {
  const response = await api.post<ApiResponse<SendMessageResponse>>(
    `/messages/${conversationId}`,
    { content },
  );
  return response.data.data;
};

export const updateConversationOptions = async (
  conversationId: string,
  optionIds: string[],
  customInstruction: string | null,
) => {
  const response = await api.patch<ApiResponse<ConversationOptions>>(
    `/messages/${conversationId}/options`,
    {
      optionIds,
      customInstruction,
    },
  );
  return response.data.data;
};
