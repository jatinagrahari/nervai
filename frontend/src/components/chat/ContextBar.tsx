export default function ContextBar({ percent }: { percent: number }) {
  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label="Context used"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
      >
        <div className="h-full rounded-full bg-[#d97757]" style={{ width: `${percent}%` }} />
      </div>
      <span className="text-xs tabular-nums text-gray-500">{percent}%</span>
    </div>
  );
}
