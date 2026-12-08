import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const R = 34;
const CIRC = 2 * Math.PI * R;

/**
 * 进度环
 * 点击开始，环形描边从 0% 扫到 100%，中间数字同步递增
 */
export default function ProgressRing() {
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
    }, 30);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="relative h-24 w-24">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r={R} fill="none" stroke="#e5e5e5" strokeWidth="8" />
          <motion.circle
            cx="48"
            cy="48"
            r={R}
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            animate={{ strokeDashoffset: CIRC * (1 - progress / 100) }}
            transition={{ ease: 'easeOut', duration: 0.1 }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-neutral-900">
          {progress}%
        </span>
      </div>
      <p className="text-xs text-neutral-500">描边按周长 {Math.round(CIRC)}px 扫过</p>
      <button
        type="button"
        onClick={start}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {running ? '进行中…' : progress === 100 ? '重新播放' : '开始进度'}
      </button>
    </div>
  );
}
