import type { Message } from "../../types/message.types";
import MessageBubble from "./MessageBubble";

interface ChatAreaProps {
  currentChatId: string | null;
  messages: Message[];
  isLoading: boolean;
  isError: boolean;
  isSending: boolean;
  pending?: string;
  sendError: string | null;
}

export default function ChatArea({
  currentChatId,
  messages,
  isLoading,
  isError,
  isSending,
  pending,
  sendError,
}: ChatAreaProps) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4">
      <div role="log" className="mx-auto flex max-w-190 flex-col gap-6 py-8">
        {/* map messages here */}

        {!currentChatId ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Start a new chat
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              Your instructions stay active for the whole chat.
            </p>
          </div>
        ) : isLoading ? (
          <p>Loading messages ...</p>
        ) : isError ? (
          <p>Message Loading failed</p>
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              content={message.content}
              role={message.role}
            />
          ))
        )}

        {(isSending || sendError) && pending && (
          <MessageBubble role={"USER"} content={pending} />
        )}

        {/* typing indicator */}
        {isSending && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            Nerv is typing
            <span aria-hidden="true" className="flex gap-1">
              <span className="h-1 w-1 animate-pulse rounded-full bg-gray-400" />
              <span className="h-1 w-1 animate-pulse rounded-full bg-gray-400 [animation-delay:200ms]" />
              <span className="h-1 w-1 animate-pulse rounded-full bg-gray-400 [animation-delay:400ms]" />
            </span>
          </div>
        )}
        {sendError && <p className="text-sm text-red">{sendError}</p>}
      </div>
    </div>
  );
}
