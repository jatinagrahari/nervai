import type { ReactNode } from "react";

export default function FeatureCard({ title, text, icon }: { title: string; text: string; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#141416] p-6 transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#17171a]">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-gray-200">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <h3 className="mt-5 font-medium text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-400">{text}</p>
    </div>
  );
}
