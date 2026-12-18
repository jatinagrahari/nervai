import { useQuery } from "@tanstack/react-query";
import { getMessages } from "../api/message.api";

export const useMessages = (conversationId: string | null) => {
  return useQuery({
    queryKey: ["messages", conversationId],
    queryFn: () => getMessages(conversationId!),
    enabled: !!conversationId,
  });
};
