import type { ReactNode } from "react";

export default function StepCard({ step, title, text, icon }: { step: string; title: string; text: string; icon: ReactNode }) {
  return (
    <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-[#17171a] to-[#121214] p-6 transition-colors hover:border-white/20">
      <span className="absolute right-5 top-5 text-xs font-medium text-gray-600">0{step}</span>
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d97757]/25 bg-[#d97757]/10 text-[#d97757]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <h3 className="mt-5 font-medium text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-400">{text}</p>
    </div>
  );
}
