import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 日夜切换开关
 * 点击后太阳下沉、月亮升起旋转入场，星星淡入，背景 400ms 渐变
 */
export default function DayNightToggle() {
  const [night, setNight] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <button
        type="button"
        role="switch"
        aria-checked={night}
        aria-label="日夜切换"
        onClick={() => setNight(!night)}
        className="relative h-14 w-28 overflow-hidden rounded-full outline-none transition-colors duration-500 focus-visible:ring-2 focus-visible:ring-sky-500"
        style={{ background: night ? '#1e1b4b' : '#7dd3fc' }}
      >
        <motion.span
          className="absolute left-2 top-2 text-sm text-white"
          animate={{ opacity: night ? 1 : 0, scale: night ? 1 : 0.5 }}
          transition={{ duration: 0.4 }}
        >
          ✦
        </motion.span>
        <motion.span
          className="absolute right-4 top-2 text-xs text-white"
          animate={{ opacity: night ? 1 : 0, scale: night ? 1 : 0.5 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          ✦
        </motion.span>
        <motion.span
          className="absolute left-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-300 text-lg shadow-lg shadow-amber-300/50"
          animate={{
            x: night ? 56 : 0,
            y: night ? 28 : 0,
            rotate: night ? 180 : 0,
            opacity: night ? 0 : 1,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          ☀
        </motion.span>
        <motion.span
          className="absolute left-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg text-indigo-900 shadow-lg"
          animate={{
            x: night ? 56 : 0,
            y: night ? 0 : -28,
            rotate: night ? 0 : -180,
            opacity: night ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          ☾
        </motion.span>
      </button>
      <p className="text-xs text-neutral-500">
        当前：{night ? '夜晚' : '白天'} · 太阳月亮 400ms 形变交替
      </p>
    </div>
  );
}
