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

export default function ChatPage() {
  const { data: conversations = [], isLoading, isError } = useConversations();
  console.log(conversations);
  const [currentChatId, setCurrentChatId] = useState("");
  const {
    data,
    isLoading: messagesLoading,
    isError: messagesError,
  } = useMessages(currentChatId);
  const messages = data?.messages ?? [];

  const { isPending: isSending } = useSendMessage(currentChatId);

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
          />

          <div className="shrink-0 px-4 pb-4 pt-2">
            <div className="mx-auto max-w-190 space-y-2.5">
              <ContextBar />
              <MessageInput />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
