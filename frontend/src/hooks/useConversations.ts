import { useQuery } from "@tanstack/react-query";
import { getAllConversations } from "../api/conversation.api";

export const useConversations = () => {
  return useQuery({
    queryKey: ["conversations"],
    queryFn: getAllConversations,
  });
};
