import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片点赞爱心
 * 点击爱心时它以弹簧缩放 1 → 1.4 → 1，同时 6 颗小爱心向外飞散 0.6s，计数 +1
 */
const BURST = [
  { x: -36, y: -28 },
  { x: -12, y: -44 },
  { x: 16, y: -40 },
  { x: 38, y: -22 },
  { x: -28, y: 6 },
  { x: 30, y: 8 },
];

export default function CardLikeBurst() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(128);
  const [burstKey, setBurstKey] = useState(0);

  const toggle = () => {
    const next = !liked;
    setLiked(next);
    setCount((c) => c + (next ? 1 : -1));
    if (next) setBurstKey((k) => k + 1);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <p className="text-sm font-semibold">山间日落 · 摄影集</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">点击爱心为这张照片点赞，小爱心会飞散开来。</p>
        <div className="mt-4 flex items-center gap-2">
          <div className="relative">
            <motion.button
              type="button"
              onClick={toggle}
              whileTap={{ scale: 0.85 }}
              animate={liked ? { scale: [1, 1.4, 1] } : { scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              aria-label="点赞"
              className="grid h-10 w-10 place-items-center rounded-full bg-rose-50 text-xl outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
              <span className={liked ? 'text-rose-500' : 'text-neutral-300'}>♥</span>
            </motion.button>
            {liked && (
              <span key={burstKey} className="pointer-events-none absolute left-1/2 top-1/2">
                {BURST.map((b, i) => (
                  <motion.span
                    key={i}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                    animate={{ x: b.x, y: b.y, opacity: 0, scale: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="absolute text-xs text-rose-400"
                  >
                    ♥
                  </motion.span>
                ))}
              </span>
            )}
          </div>
          <span className="text-sm font-medium">{count} 人点赞</span>
        </div>
      </div>
      <p className="text-xs text-neutral-500">{liked ? '已点赞 · 6 颗小爱心飞散 0.6s' : '点击爱心试试'}</p>
    </div>
  );
}
