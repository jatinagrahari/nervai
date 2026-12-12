export default function MockCheck({ label, checked = false }: { label: string; checked?: boolean }) {
  return (
    <div className="flex items-center gap-2 py-1.5 text-[11px] text-gray-300">
      <span
        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded ${
          checked ? "bg-[#d97757]" : "border border-white/20"
        }`}
      >
        {checked && (
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L20 7" />
          </svg>
        )}
      </span>
      <span className="truncate">{label}</span>
    </div>
  );
}
