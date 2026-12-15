import { api } from "../lib/axios";
import type { ApiResponse } from "../types/api.types";
import type {
  Conversation,
  ConversationDetails,
} from "../types/conversation.types";

export const getAllConversations = async () => {
  const response = await api.get<ApiResponse<Conversation[]>>("/conversations");
  return response.data.data;
};

export const getConversationById = async (conversationId: string) => {
  const response = await api.get<ApiResponse<ConversationDetails>>(
    `/conversations/${conversationId}`,
  );
  return response.data.data;
};

export const deleteConversationById = async (conversationId: string) => {
  await api.delete(`/conversations/${conversationId}`);
};

export const createConversation = async () => {
  const response =
    await api.post<ApiResponse<Omit<ConversationDetails, "messages">>>(
      "/conversations",
    );
  return response.data.data;
};
