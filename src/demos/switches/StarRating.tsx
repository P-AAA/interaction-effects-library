import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 星级评分
 * 点击星星填充并弹跳，悬停时预览到该星为止的填充
 */
export default function StarRating() {
  const [rating, setRating] = useState(4);
  const [hover, setHover] = useState(0);
  const active = hover || rating;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <motion.button
            key={n}
            type="button"
            aria-label={n + ' 星'}
            whileTap={{ scale: 0.8 }}
            onClick={() => setRating(n)}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            className="rounded text-4xl leading-none outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            animate={
              n <= active
                ? { scale: [1, 1.35, 1], rotate: [0, -12, 0] }
                : { scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.35 }}
            style={{ color: n <= active ? '#f59e0b' : '#d4d4d4' }}
          >
            ★
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        当前评分 {rating} / 5 · 点击填充弹跳，悬停预览
      </p>
    </div>
  );
}
