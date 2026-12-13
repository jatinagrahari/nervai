import type { Message } from "./chatData";

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  const content = message.blocks.map((block, index) =>
    block.type === "code" ? (
      <pre
        key={index}
        className="overflow-x-auto rounded-lg border border-white/[0.08] bg-[#0d0d0f] p-3 font-mono text-[13px] leading-relaxed text-gray-200"
      >
        <code>{block.content}</code>
      </pre>
    ) : (
      <p key={index} className="whitespace-pre-wrap wrap-anywhere">
        {block.content}
      </p>
    ),
  );

  if (isUser) {
    return (
      <div className="ml-auto max-w-[85%] rounded-xl bg-[#232326] px-4 py-2.5 text-sm leading-relaxed text-white">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white"
      >
        N
      </div>
      <div className="min-w-0 space-y-3 rounded-xl border border-white/[0.08] bg-[#141416] px-4 py-3 text-sm leading-relaxed text-gray-200">
        {content}
      </div>
    </div>
  );
}
