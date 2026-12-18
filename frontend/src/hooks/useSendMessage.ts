import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendMessage } from "../api/message.api";
import type { SendMessagePayload } from "../types/message.types";

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ content, conversationId }: SendMessagePayload) =>
      sendMessage(conversationId, content),
    onSuccess: (_data, payload) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", payload.conversationId],
      });
      queryClient.invalidateQueries({
        queryKey: ["conversations"],
      });
    },
  });
};
