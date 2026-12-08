import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 顶部细条加载
 * NProgress 风格：点击模拟加载，页面顶部出现 3px 细条先快后慢推进，完成后淡出
 * 灵感：NProgress / cssscript 顶部进度条
 */
export default function TopProgressBar() {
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
    setRunning(true);
    setProgress(0);
    let p = 0;
    timer.current = window.setInterval(() => {
      p = Math.min(100, p + (100 - p) * 0.08 + 1.2);
      setProgress(Math.round(p));
      if (p >= 100) {
        if (timer.current) window.clearInterval(timer.current);
        window.setTimeout(() => setRunning(false), 400);
      }
    }, 60);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative h-40 w-72 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-neutral-100">
          {running && (
            <motion.div
              className="h-full bg-sky-500"
              animate={{ width: `${progress}%`, opacity: progress >= 100 ? 0 : 1 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
            />
          )}
        </div>
        <div className="flex h-full flex-col items-center justify-center gap-1 px-4 text-center">
          <p className="text-sm font-semibold text-neutral-800">模拟页面</p>
          <p className="text-xs text-neutral-500">
            {running ? `正在加载… ${progress}%` : '点击下方按钮，顶部细条开始推进'}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={start}
        disabled={running}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-40"
      >
        {running ? '加载中…' : '模拟页面加载'}
      </button>
    </div>
  );
}
