/**
 * 斜切滑动按钮
 * 悬停时按钮斜切 -6° 并右移 4px，玫红底色 0.3s 滑入
 */
export default function SkewSlideButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        className="group relative h-12 overflow-hidden rounded-xl bg-neutral-900 px-8 text-sm font-semibold text-white outline-none transition-transform duration-300 ease-out hover:-skew-x-6 hover:translate-x-1 focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <span className="absolute inset-0 -translate-x-full bg-rose-500 transition-transform duration-300 ease-out group-hover:translate-x-0" />
        <span className="relative z-10">斜切滑动</span>
      </button>
      <p className="text-xs text-neutral-500">悬停 0.3s 按钮斜切 -6° 右移 4px，玫红底色滑入</p>
    </div>
  );
}
