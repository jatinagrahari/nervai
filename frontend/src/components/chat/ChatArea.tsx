import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import type { Message } from "./chatData";

type ChatAreaProps = {
  chatId: string | null;
  messages: Message[];
  isTyping: boolean;
};

export default function ChatArea({ chatId, messages, isTyping }: ChatAreaProps) {
  const listRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [chatId, messages.length, isTyping]);

  if (messages.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-white">Start a new chat</h1>
        <p className="mt-2 text-sm text-gray-400">Your instructions stay active for the whole chat.</p>
      </div>
    );
  }

  return (
    <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto px-4">
      <div role="log" className="mx-auto flex max-w-[760px] flex-col gap-6 py-8">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            Nerv is typing
            <span aria-hidden="true" className="flex gap-1">
              <span className="h-1 w-1 animate-pulse rounded-full bg-gray-400" />
              <span className="h-1 w-1 animate-pulse rounded-full bg-gray-400 [animation-delay:200ms]" />
              <span className="h-1 w-1 animate-pulse rounded-full bg-gray-400 [animation-delay:400ms]" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
