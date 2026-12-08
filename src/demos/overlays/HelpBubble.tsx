/**
 * 帮助气泡
 * 悬停问号图标时气泡 160ms 内从下方 6px 上浮淡入，带 6px 小三角箭头；
 * 气泡内含一行说明和「查看文档」链接，离开后 120ms 内淡出下移
 */
export default function HelpBubble() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-sm">
        <label htmlFor="help-demo-input" className="text-sm font-medium text-neutral-700">
          邀请码
        </label>
        <input
          id="help-demo-input"
          placeholder="请输入 6 位邀请码"
          className="w-40 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm outline-none focus:border-neutral-400"
        />
        <span className="group relative">
          <button
            type="button"
            aria-label="帮助"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-[11px] font-bold text-white"
          >
            ?
          </button>
          <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-52 -translate-x-1/2 translate-y-1.5 rounded-xl bg-neutral-900 p-3 text-left text-[11px] leading-relaxed text-white opacity-0 shadow-xl transition-all duration-[160ms] ease-out group-hover:translate-y-0 group-hover:opacity-100">
            邀请码由已注册的好友分享，6 位字母数字组合；没有邀请码也可以先用手机号注册，稍后在设置里补填。
            <span className="mt-1 block text-sky-300">查看邀请说明 →</span>
            <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-neutral-900" />
          </span>
        </span>
      </div>
      <p className="mt-4 text-xs text-neutral-400">悬停「?」查看帮助气泡</p>
    </div>
  );
}
