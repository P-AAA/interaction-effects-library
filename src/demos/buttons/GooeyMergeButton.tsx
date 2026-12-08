/**
 * 粘性融合按钮
 * 悬停时两侧圆点滑向按钮，SVG 粘性滤镜让它们融为一体
 */
export default function GooeyMergeButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <filter id="gooey-btn-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" />
          </filter>
        </defs>
      </svg>
      <div
        className="group relative flex items-center justify-center px-8"
        style={{ filter: 'url(#gooey-btn-filter)' }}
      >
        <span className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-violet-500 transition-transform duration-[400ms] ease-out group-hover:translate-x-5" />
        <span className="absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-violet-500 transition-transform duration-[400ms] ease-out group-hover:-translate-x-5" />
        <button
          type="button"
          className="relative h-12 rounded-full bg-violet-500 px-8 text-sm font-semibold text-white outline-none"
        >
          悬停看粘合
        </button>
      </div>
      <p className="text-xs text-neutral-500">悬停 0.4s 两侧圆点滑向按钮，粘性滤镜融为一体</p>
    </div>
  );
}
