import {
  ChatArea,
  ContextBar,
  Header,
  MessageInput,
  SideBar,
} from "../components/chat/index";
import { DUMMY_CHATS } from "../components/chat/chatData";

export default function ChatPage() {
  // Placeholder data, replace with real data
  const activeChat = DUMMY_CHATS[0];

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#0d0d0f] text-gray-200">
      <Header menuOpen={false} onToggleMenu={() => {}} />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Left side */}
        <SideBar
          open={false}
          chats={DUMMY_CHATS}
          activeChatId={activeChat.id}
          selectedPresets={[]}
          customInstruction=""
          onNewChat={() => {}}
          onSelectChat={() => {}}
          onDeleteChat={() => {}}
          onTogglePreset={() => {}}
          onCustomInstructionChange={() => {}}
        />

        {/* Right side */}
        <main className="flex min-w-0 flex-1 flex-col">
          <ChatArea
            chatId={activeChat.id}
            messages={activeChat.messages}
            isTyping={false}
          />

          <div className="shrink-0 px-4 pb-4 pt-2">
            <div className="mx-auto max-w-[760px] space-y-2.5">
              <ContextBar percent={activeChat.contextUsage} />
              <MessageInput
                value=""
                disabled={false}
                onChange={() => {}}
                onSend={() => {}}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
