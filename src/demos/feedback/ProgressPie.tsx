import { useEffect, useRef, useState } from 'react';

/**
 * 饼形进度
 * 点击开始，扇形以锥形渐变从 0° 扫到 360°，中间百分比同步递增
 */
export default function ProgressPie() {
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
        const next = Math.min(100, p + 1);
        if (next >= 100 && timer.current) {
          window.clearInterval(timer.current);
          setRunning(false);
        }
        return next;
      });
    }, 30);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <div
        className="relative grid h-28 w-28 place-items-center rounded-full"
        style={{
          background:
            'conic-gradient(#8b5cf6 ' + progress * 3.6 + 'deg, #e5e5e5 ' + progress * 3.6 + 'deg)',
          transition: 'background 30ms linear',
        }}
      >
        <div className="grid h-20 w-20 place-items-center rounded-full bg-white text-lg font-bold text-neutral-900">
          {progress}%
        </div>
      </div>
      <p className="text-sm text-neutral-500">{progress === 100 ? '已完成' : running ? '扇形填充中…' : '点击开始填充'}</p>
      <button
        type="button"
        onClick={start}
        disabled={running}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        {progress === 100 ? '重新播放' : '开始填充'}
      </button>
    </div>
  );
}
