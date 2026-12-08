import { useState } from "react";
import { Link } from "react-router-dom";
import { PRESET_INSTRUCTIONS } from "./chatData";
import type { Chat } from "./chatData";

type SidebarProps = {
  open: boolean;
  chats: Chat[];
  activeChatId: string | null;
  selectedPresets: string[];
  customInstruction: string;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  onTogglePreset: (preset: string) => void;
  onCustomInstructionChange: (value: string) => void;
};

const LABEL_CLASS = "text-[11px] font-medium uppercase tracking-wider text-gray-500";
const FOOTER_ITEM_CLASS =
  "flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white";

export default function Sidebar({
  open,
  chats,
  activeChatId,
  selectedPresets,
  customInstruction,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  onTogglePreset,
  onCustomInstructionChange,
}: SidebarProps) {
  const [editing, setEditing] = useState(false);
  const [customDraft, setCustomDraft] = useState("");
  const customActive = customInstruction !== "";

  const openEditor = () => {
    setCustomDraft(customInstruction);
    setEditing(true);
  };

  const saveCustom = () => {
    onCustomInstructionChange(customDraft.trim());
    setEditing(false);
  };

  return (
    <aside
      className={`absolute inset-y-0 left-0 z-20 flex w-[260px] shrink-0 flex-col overflow-y-auto border-r border-white/[0.08] bg-[#141416] transition-all duration-200 md:static ${
        open ? "" : "max-md:invisible max-md:-translate-x-full"
      }`}
    >
      <div className="shrink-0 p-3">
        <button
          type="button"
          onClick={onNewChat}
          className="flex w-full items-center gap-2 rounded-xl border border-white/[0.08] px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
        >
          <Icon path="M12 5v14M5 12h14" />
          New chat
        </button>
      </div>

      <h2 className={`shrink-0 px-5 pb-2 pt-2 ${LABEL_CLASS}`}>Chats</h2>
      <ul className="min-h-28 flex-1 space-y-0.5 overflow-y-auto px-3">
        {chats.map((chat) => {
          const active = chat.id === activeChatId;
          return (
            <li
              key={chat.id}
              className={`group relative flex items-center rounded-lg transition-colors ${
                active ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {active && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-[#d97757]" />}
              <button
                type="button"
                title={chat.title}
                aria-current={active ? "true" : undefined}
                onClick={() => onSelectChat(chat.id)}
                className="min-w-0 flex-1 truncate rounded-lg py-2 pl-3 text-left text-sm"
              >
                {chat.title}
              </button>
              <button
                type="button"
                aria-label={`Delete chat: ${chat.title}`}
                onClick={() => onDeleteChat(chat.id)}
                className="mx-1 shrink-0 rounded-md p-1.5 text-gray-500 opacity-0 transition hover:bg-white/10 hover:text-white focus-visible:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100"
              >
                <Icon size={14} path="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5" />
              </button>
            </li>
          );
        })}
      </ul>

      <section className="shrink-0 px-3 pb-3 pt-5">
        <h2 className={`px-2 pb-2 ${LABEL_CLASS}`}>Instructions</h2>

        <fieldset disabled={customActive} className="disabled:opacity-40">
          <legend className="sr-only">Preset instructions</legend>
          {PRESET_INSTRUCTIONS.map((preset) => (
            <label key={preset} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-gray-300">
              <span className="relative flex h-4 w-4 shrink-0">
                <input
                  type="checkbox"
                  checked={selectedPresets.includes(preset)}
                  onChange={() => onTogglePreset(preset)}
                  className="peer h-4 w-4 appearance-none rounded border border-white/20 checked:border-[#d97757] checked:bg-[#d97757]"
                />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute inset-0 m-auto hidden h-2.5 w-2.5 peer-checked:block"
                >
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              {preset}
            </label>
          ))}
        </fieldset>

        {editing ? (
          <div className="mt-2">
            <textarea
              autoFocus
              rows={3}
              aria-label="Custom instruction"
              placeholder="Write your instruction..."
              value={customDraft}
              onChange={(event) => setCustomDraft(event.target.value)}
              className="block w-full resize-none rounded-xl border border-white/[0.08] bg-[#0d0d0f] px-3 py-2 text-base text-white placeholder-gray-500 outline-none focus:border-white/25 md:text-sm"
            />
            <div className="mt-2 flex justify-end gap-1">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-lg px-3 py-1.5 text-xs text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveCustom}
                className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            title={customInstruction || undefined}
            onClick={openEditor}
            className="mt-2 flex w-full items-center gap-2 rounded-xl border border-dashed border-white/15 px-3 py-2 text-left text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            {!customActive && <Icon size={14} path="M12 5v14M5 12h14" />}
            <span className="truncate">{customInstruction || "Custom"}</span>
          </button>
        )}

        {customActive && <p className="px-2 pt-2 text-xs text-gray-500">Custom instruction is active</p>}
      </section>

      <nav className="shrink-0 border-t border-white/[0.08] p-3">
        <Link to="/about" className={FOOTER_ITEM_CLASS}>
          <Icon path="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01" />
          About
        </Link>
        {/* These pages do not exist yet */}
        <button type="button" className={FOOTER_ITEM_CLASS}>
          <Icon path="M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4" />
          Options
        </button>
        <button type="button" className={FOOTER_ITEM_CLASS}>
          <Icon path="M3 6h18v12H3zM3 10h18M7 15h3" />
          Plans
        </button>
        <button type="button" className={FOOTER_ITEM_CLASS}>
          <Icon path="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
          Profile
        </button>
      </nav>
    </aside>
  );
}

function Icon({ path, size = 16 }: { path: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={path} />
    </svg>
  );
}
