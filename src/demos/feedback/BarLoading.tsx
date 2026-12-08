import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 条形加载
 * 点击开始，条纹进度条从 0% 线性填充到 100%，条纹以 0.8 秒为周期流动
 */
export default function BarLoading() {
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
        if (p >= 100) {
          if (timer.current) window.clearInterval(timer.current);
          setRunning(false);
          return 100;
        }
        return Math.min(100, p + 1);
      });
    }, 25);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="w-full max-w-xs">
        <div className="flex justify-between text-xs text-neutral-500">
          <span>正在下载</span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-neutral-200">
          <motion.div
            className="h-full rounded-full bg-[repeating-linear-gradient(-45deg,#0ea5e9_0_12px,#38bdf8_12px_24px)] bg-[length:34px_100%]"
            animate={{ width: progress + '%', backgroundPositionX: running ? ['0px', '34px'] : '0px' }}
            transition={{
              width: { ease: 'linear', duration: 0.1 },
              backgroundPositionX: { duration: 0.8, repeat: Infinity, ease: 'linear' },
            }}
          />
        </div>
        <p className="mt-2 text-center text-xs text-neutral-400">斜条纹流动，约 2.5 秒填满</p>
      </div>
      <button
        type="button"
        onClick={start}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {running ? '加载中…' : progress === 100 ? '重新播放' : '开始加载'}
      </button>
    </div>
  );
}
