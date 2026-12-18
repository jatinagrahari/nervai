import type { MessageRole } from "../../types/message.types";

interface MessageBubbleProps {
  content: string;
  role: MessageRole;
}

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  return (
    <>
      {/* user message */}
      {role === "USER" ? (
        <div className="ml-auto max-w-[85%] rounded-xl bg-[#232326] px-4 py-2.5 text-sm leading-relaxed text-white">
          <p className="whitespace-pre-wrap wrap-anywhere">{content}</p>
        </div>
      ) : (
        <div className="flex items-start gap-3">
          <div
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white"
          >
            N
          </div>
          <div className="min-w-0 space-y-3 rounded-xl border border-white/8 bg-[#141416] px-4 py-3 text-sm leading-relaxed text-gray-200">
            <p className="whitespace-pre-wrap wrap-anywhere">{content}</p>
            {/* <pre className="overflow-x-auto rounded-lg border border-white/8 bg-[#0d0d0f] p-3 font-mono text-[13px] leading-relaxed text-gray-200">
              <code>const clean = s.replace(/\s/g, "");</code>
            </pre> */}
          </div>
        </div>
      )}
    </>
  );
}
