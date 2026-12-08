import { useState } from 'react';
import { motion } from 'framer-motion';

const PARTICLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * 成功勾选动画
 * 点击完成，圆环弹出、勾选沿路径画出，同时 8 颗粒子向四周飞散
 */
export default function SuccessCheck() {
  const [done, setDone] = useState(false);

  const play = () => {
    setDone(false);
    window.setTimeout(() => setDone(true), 30);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="relative flex h-24 w-24 items-center justify-center">
        {done &&
          PARTICLES.map((deg) => (
            <motion.span
              key={deg}
              className="absolute h-2 w-2 rounded-full bg-emerald-500"
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos((deg * Math.PI) / 180) * 52,
                y: Math.sin((deg * Math.PI) / 180) * 52,
                opacity: 0,
                scale: 0.4,
              }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          ))}
        <motion.div
          key={done ? 'on' : 'off'}
          className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-emerald-500 bg-emerald-50"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: done ? 1 : 0.6, opacity: done ? 1 : 0.35 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        >
          <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 12.5 L9.5 18 L20 6.5"
              stroke="#10b981"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 30,
                strokeDashoffset: done ? 0 : 30,
                transition: 'stroke-dashoffset 450ms ease-out 100ms',
              }}
            />
          </svg>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">{done ? '支付成功' : '点击按钮，画出成功勾选'}</p>
      <button
        type="button"
        onClick={play}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {done ? '重新播放' : '完成支付'}
      </button>
    </div>
  );
}
