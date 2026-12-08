import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 旋转边框光卡片
 * 悬停时一束锥形渐变光沿卡片边框旋转，每 2s 转一圈，移出后光束淡出
 */
export default function CardSpinningBorder() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative h-44 w-64 cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 p-[2px] shadow-xl"
      >
        <motion.div
          className="absolute -inset-[100px]"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, #38bdf8 40deg, transparent 100deg, transparent 360deg)',
          }}
          animate={{ rotate: hover ? 360 : 0, opacity: hover ? 1 : 0 }}
          transition={{ rotate: { duration: 2, ease: 'linear', repeat: hover ? Infinity : 0 }, opacity: { duration: 0.25 } }}
        />
        <div className="relative flex h-full flex-col justify-between rounded-2xl bg-neutral-900 p-5 text-white">
          <span className="text-2xl text-sky-400">◍</span>
          <div>
            <p className="font-semibold">旋转边框光卡片</p>
            <p className="mt-1 text-xs leading-5 text-neutral-400">悬停时一束蓝光沿边框旋转，每 2s 转一圈；移出后淡出。</p>
          </div>
        </div>
      </div>
      <p className="text-xs text-neutral-500">{hover ? '边框光旋转中 · 2s / 圈' : '悬停点亮边框光'}</p>
    </div>
  );
}
