import { useEffect, useState } from 'react';

/**
 * 更新提示弹窗
 * 弹窗 220ms 内缩放淡入；点「立即更新」后进度条在 1.2s 内匀速走到 100%，
 * 每 300ms 切换一条状态文案，完成后 200ms 内切换为「已是最新版本」
 */
export default function UpdateModal() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open || progress === 0 || progress >= 100) return;
    const t = window.setTimeout(() => setProgress((p) => Math.min(100, p + 25)), 300);
    return () => window.clearTimeout(t);
  }, [open, progress]);

  useEffect(() => {
    if (progress >= 100 && !done) {
      const t = window.setTimeout(() => setDone(true), 200);
      return () => window.clearTimeout(t);
    }
  }, [progress, done]);

  const close = () => {
    setOpen(false);
    setProgress(0);
    setDone(false);
  };

  const status =
    progress === 0 ? '准备更新…' : progress < 50 ? '正在下载更新包…' : progress < 100 ? '正在安装…' : '安装完成';

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        检查更新
        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold">
          1
        </span>
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-2xl transition-all duration-[220ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        {done ? (
          <div className="py-3 text-center">
            <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-600">✓</p>
            <p className="mt-3 text-sm font-semibold">已更新到 v2.4.0</p>
            <p className="mt-1 text-xs text-neutral-500">你正在使用最新版本。</p>
            <button
              type="button"
              onClick={close}
              className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white"
            >
              开始使用
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-xl">⬆</span>
              <div>
                <p className="text-sm font-semibold">发现新版本 v2.4.0</p>
                <p className="text-[11px] text-neutral-400">当前版本 v2.3.1 · 约 18 MB</p>
              </div>
            </div>
            <ul className="mt-3 space-y-1 text-xs leading-relaxed text-neutral-600">
              <li>· 新增深色模式跟随系统切换</li>
              <li>· 修复导出图片偶发模糊的问题</li>
              <li>· 启动速度提升约 30%</li>
            </ul>
            {progress > 0 ? (
              <div className="mt-4">
                <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full bg-sky-500 transition-all duration-300 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-center text-[11px] text-neutral-500">
                  {status} {progress}%
                </p>
              </div>
            ) : (
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={close}
                  className="flex-1 rounded-lg bg-neutral-100 py-2 text-xs font-semibold text-neutral-700"
                >
                  稍后提醒
                </button>
                <button
                  type="button"
                  onClick={() => setProgress(25)}
                  className="flex-1 rounded-lg bg-sky-500 py-2 text-xs font-semibold text-white"
                >
                  立即更新
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
