export default function TokenSavings() {
  return (
    <section className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d97757]">Token savings</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Shorter answers, fewer tokens
          </h2>
          <p className="mt-4 leading-relaxed text-gray-400">
            Every word the AI writes costs tokens. When your “keep it short” instruction stays active, replies stay
            focused, and you spend less on each one.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#141416] p-6 sm:p-8">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-gray-300">Long reply</span>
              <span className="text-xs text-gray-500">more tokens</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-gray-500 to-gray-400" />
            </div>
          </div>
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-gray-300">Short reply with Nerv AI</span>
              <span className="text-xs text-[#d97757]">fewer tokens</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#d97757] to-[#e8a48a]" />
            </div>
          </div>
          <p className="mt-6 text-xs text-gray-600">Illustration only, not a measured result.</p>
        </div>
      </div>
    </section>
  );
}
