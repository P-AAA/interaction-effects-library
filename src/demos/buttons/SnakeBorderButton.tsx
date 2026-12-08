/**
 * 蛇形环绕按钮
 * 悬停时 60px 光段沿 440px 周长 1.2s 追一圈，无限循环
 */
export default function SnakeBorderButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <style>{'@keyframes snake-dash { to { stroke-dashoffset: -440; } }'}</style>
      <button
        type="button"
        className="group relative h-12 w-44 rounded-2xl bg-white text-sm font-semibold text-neutral-800 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect
            x="1"
            y="1"
            width="174"
            height="46"
            rx="12"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="2"
            strokeDasharray="60 380"
            className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ animation: 'snake-dash 1.2s linear infinite' }}
          />
        </svg>
        <span className="relative z-10">悬停看蛇形描边</span>
      </button>
      <p className="text-xs text-neutral-500">悬停 60px 光段沿 440px 周长 1.2s 追一圈，无限循环</p>
    </div>
  );
}
