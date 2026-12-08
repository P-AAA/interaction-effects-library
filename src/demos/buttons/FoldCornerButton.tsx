/**
 * 折角翻起按钮
 * 悬停 0.3s 右上角折起 28px 深色三角，像翻起书页一角
 */
export default function FoldCornerButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        className="group relative h-12 w-44 overflow-hidden rounded-2xl bg-amber-400 text-sm font-semibold text-amber-950 shadow-md outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <span
          className="absolute right-0 top-0 h-0 w-0 bg-amber-700 transition-all duration-300 ease-out group-hover:h-7 group-hover:w-7"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
        />
        <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-1">
          悬停折起边角
        </span>
      </button>
      <p className="text-xs text-neutral-500">悬停 0.3s 右上角折起 28px 深色三角，像翻起书页一角</p>
    </div>
  );
}
