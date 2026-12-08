import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 进度挤压
 * 点击开始后进度条从 0% 填充到 100%，填充头的小圆点被挤压成扁圆再回弹
 */
export default function ProgressSqueeze() {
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
        return Math.min(100, p + 2);
      });
    }, 40);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="w-full max-w-xs">
        <div className="flex justify-between text-xs text-neutral-500">
          <span>上传文件中</span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-4 overflow-hidden rounded-full bg-neutral-200">
          <motion.div
            className="flex h-full items-center justify-end rounded-full bg-sky-500"
            animate={{ width: progress + '%' }}
            transition={{ ease: 'easeOut', duration: 0.15 }}
          >
            <motion.span
              className="mr-0.5 h-2.5 w-2.5 rounded-full bg-white/90"
              animate={{ scaleX: running ? [1, 0.55, 1] : 1 }}
              transition={{ duration: 0.5, repeat: running ? Infinity : 0 }}
            />
          </motion.div>
        </div>
        <p className="mt-2 text-center text-xs text-neutral-400">
          填充头被挤压成扁圆，随进度向前推进
        </p>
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
