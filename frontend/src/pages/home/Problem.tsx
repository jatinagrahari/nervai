import SectionHeading from "./SectionHeading";

export default function Problem() {
  return (
    <section className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="The problem"
          title="Most AI chats forget what you asked"
          text="You say “keep replies short” at the start. A few messages later, the answers are long again. You end up repeating yourself."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#141416] p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
              <span className="text-sm font-medium text-gray-300">A normal AI chat</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="ml-auto max-w-[85%] rounded-xl bg-[#232326] px-3 py-2 text-xs text-gray-100">
                Keep replies short, please.
              </div>
              <div className="max-w-[85%] rounded-xl border border-white/10 px-3 py-2 text-xs text-gray-300">Got it.</div>
              <p className="py-1 text-center text-[10px] uppercase tracking-wider text-gray-600">· · · a few messages later · · ·</p>
              <div className="ml-auto max-w-[85%] rounded-xl bg-[#232326] px-3 py-2 text-xs text-gray-100">What is an API?</div>
              <div className="max-w-[85%] rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2.5">
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-11/12 rounded bg-white/15" />
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-10/12 rounded bg-white/15" />
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-9/12 rounded bg-white/15" />
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-7/12 rounded bg-white/15" />
                </div>
                <p className="mt-2 text-[10px] text-red-400/80">Long answer, instruction forgotten</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d97757]/25 bg-[#141416] p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <span className="text-sm font-medium text-gray-300">With Nerv AI</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 self-start rounded-full border border-[#d97757]/30 bg-[#d97757]/10 px-2.5 py-1 text-[10px] text-[#e8a48a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d97757]" />
                Keep replies short · active
              </div>
              <div className="ml-auto max-w-[85%] rounded-xl bg-[#232326] px-3 py-2 text-xs text-gray-100">Hi!</div>
              <div className="max-w-[85%] rounded-xl border border-white/10 px-3 py-2 text-xs text-gray-300">Hi, how can I help?</div>
              <p className="py-1 text-center text-[10px] uppercase tracking-wider text-gray-600">· · · a few messages later · · ·</p>
              <div className="ml-auto max-w-[85%] rounded-xl bg-[#232326] px-3 py-2 text-xs text-gray-100">What is an API?</div>
              <div className="max-w-[85%] rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2.5">
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-8/12 rounded bg-white/15" />
                </div>
                <p className="mt-2 text-[10px] text-emerald-400/80">Short answer, instruction kept</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
