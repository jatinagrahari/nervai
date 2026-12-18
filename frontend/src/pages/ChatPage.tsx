import {
  ChatArea,
  ContextBar,
  Header,
  MessageInput,
  SideBar,
} from "../components/chat/index";
import { useConversations } from "../hooks/useConversations";
import { useState } from "react";
import { useMessages } from "../hooks/useMessages";
import { useSendMessage } from "../hooks/useSendMessage";
import { createConversation } from "../api/conversation.api";
import { getErrorMessage } from "../utils/getErrorMessage";

export default function ChatPage() {
  const { data: conversations = [], isLoading, isError } = useConversations();
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    data,
    isLoading: messagesLoading,
    isError: messagesError,
  } = useMessages(currentChatId);
  const messages = data?.messages ?? [];

  const {
    isPending: isSending,
    mutate,
    variables: sendPayload,
    error: sendError,
  } = useSendMessage();

  const handleSend = async (content: string) => {
    setError(null);

    if (currentChatId) {
      mutate({ conversationId: currentChatId, content: content });
      return;
    }
    try {
      const conversation = await createConversation();
      setCurrentChatId(conversation.id);
      mutate({ conversationId: conversation.id, content: content });
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#0d0d0f] text-gray-200">
      <Header />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Left side */}
        <SideBar
          conversations={conversations}
          isError={isError}
          isLoading={isLoading}
          setCurrentChatId={setCurrentChatId}
        />

        {/* Right side */}
        <main className="flex min-w-0 flex-1 flex-col">
          <ChatArea
            currentChatId={currentChatId}
            messages={messages}
            isLoading={messagesLoading}
            isError={messagesError}
            isSending={isSending}
            pending={sendPayload?.content}
            sendError={error ? getErrorMessage(error) : null}
          />

          <div className="shrink-0 px-4 pb-4 pt-2">
            {error && <p className="text-sm text-red-800">{error}</p>}
            <div className="mx-auto max-w-190 space-y-2.5">
              <ContextBar />
              <MessageInput onSend={handleSend} isSending={isSending} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
