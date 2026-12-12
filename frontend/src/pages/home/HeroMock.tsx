import MockCheck from "./MockCheck";

export default function HeroMock() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="text-xs font-medium text-gray-400">Nerv AI</span>
        <span className="w-10" />
      </div>

      <div className="flex">
        <div className="hidden w-40 shrink-0 border-r border-white/10 bg-[#141416] p-3 sm:block">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-gray-500">
            Instructions
          </p>
          <MockCheck label="Keep replies short" checked />
          <MockCheck label="Use TypeScript" checked />
          <MockCheck label="Friendly tone" checked />
          <MockCheck label="Add examples" />
          <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-white/15 px-2 py-1.5 text-[11px] text-gray-500">
            <span>+</span> Custom
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-col gap-3 p-4">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-xl bg-[#232326] px-3 py-2 text-xs text-gray-100">
                How do I reverse a string?
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d97757]/15 text-[10px] font-semibold text-[#d97757]">
                N
              </div>
              <div className="min-w-0 flex-1">
                <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0d0d0f] px-3 py-2 font-mono text-[11px] text-gray-300">
                  s.split("").reverse().join("")
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-xl bg-[#232326] px-3 py-2 text-xs text-gray-100">
                And remove spaces too?
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d97757]/15 text-[10px] font-semibold text-[#d97757]">
                N
              </div>
              <div className="min-w-0 flex-1">
                <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0d0d0f] px-3 py-2 font-mono text-[11px] text-gray-300">
                  s.replace(/\s/g, "")
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto border-t border-white/10 p-3">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[30%] rounded-full bg-[#d97757]" />
              </div>
              <span className="text-[10px] text-gray-500">30%</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#17171a] px-3 py-2">
              <span className="flex-1 truncate text-[11px] text-gray-500">
                Message Nerv AI...
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#d97757] text-white">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
