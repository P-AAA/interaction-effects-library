/**
 * 液体上升按钮
 * 悬停时液体从底部 0.5s 涌满按钮，文字由蓝变白
 */
export default function LiquidRiseButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        className="group relative h-12 w-44 overflow-hidden rounded-2xl border-2 border-sky-500 bg-white text-sm font-semibold text-sky-600 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <span className="absolute inset-x-0 bottom-0 h-[130%] translate-y-full rounded-t-[50%] bg-sky-500 transition-transform duration-500 ease-out group-hover:translate-y-0" />
        <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
          悬停看液体上升
        </span>
      </button>
      <p className="text-xs text-neutral-500">悬停 0.5s 液体从底部涌满按钮，文字由蓝变白</p>
    </div>
  );
}
