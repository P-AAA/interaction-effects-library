import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 爱心评分
 * 五颗爱心横向排列，点击后爱心填充为粉红并逐个弹跳，悬停预览到该颗
 */
export default function HeartRating() {
  const [rating, setRating] = useState(3);
  const [hover, setHover] = useState(0);
  const shown = hover || rating;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <motion.button
            key={n}
            type="button"
            aria-label={`${n} 分`}
            onClick={() => setRating(n)}
            onMouseEnter={() => setHover(n)}
            whileTap={{ scale: 0.8 }}
            animate={{ scale: n === rating ? [1, 1.4, 1] : 1 }}
            transition={{ duration: 0.35 }}
            className={`text-3xl transition-colors duration-150 ${
              n <= shown ? 'text-rose-500' : 'text-neutral-300'
            }`}
          >
            ♥
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">当前 {rating} / 5 · 点击爱心评分 · 悬停预览</p>
    </div>
  );
}
