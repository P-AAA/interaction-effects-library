import { useEffect, useRef, useState } from 'react';

/**
 * 上传进度
 * 点击上传，进度条从 0% 递增到 100%，同时显示实时速度，完成后打勾
 */
export default function UploadProgress() {
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  const start = () => {
    if (timer.current) window.clearInterval(timer.current);
    setProgress(0);
    setRunning(true);
    timer.current = window.setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.floor(Math.random() * 4) + 1);
        if (next >= 100 && timer.current) {
          window.clearInterval(timer.current);
          setRunning(false);
        }
        return next;
      });
    }, 90);
  };

  const done = progress === 100;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-lg text-sky-500">⇪</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-neutral-900">演示视频.mp4</p>
            <p className="text-xs text-neutral-500">
              {done ? '上传完成' : running ? '上传中 · 约 ' + (2.4 - progress * 0.02).toFixed(1) + ' MB/s' : '等待上传 · 24 MB'}
            </p>
          </div>
          {done && <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs text-white">✓</span>}
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-100">
          <div
            className={'h-full rounded-full transition-all duration-150 ease-out ' + (done ? 'bg-emerald-500' : 'bg-sky-500')}
            style={{ width: progress + '%' }}
          />
        </div>
        <p className="mt-2 text-right text-xs text-neutral-500">{progress}%</p>
      </div>
      <button
        type="button"
        onClick={start}
        disabled={running}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {done ? '重新上传' : '开始上传'}
      </button>
    </div>
  );
}
