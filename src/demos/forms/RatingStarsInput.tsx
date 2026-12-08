import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 星级评分输入
 * 悬停预览星级，点击锁定，星星逐个放大弹入并变金
 */
const LABELS = ['很差', '一般', '不错', '很好', '超棒'];

export default function RatingStarsInput() {
  const [value, setValue] = useState(4);
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => {
          const active = n <= shown;
          return (
            <motion.button
              key={n}
              type="button"
              whileTap={{ scale: 0.8 }}
              whileHover={{ scale: 1.15 }}
              onMouseEnter={() => setHover(n)}
              onClick={() => setValue(n)}
              aria-label={'评 ' + n + ' 星'}
              className="text-3xl leading-none transition-colors"
              style={{ color: active ? '#f59e0b' : '#d4d4d4' }}
            >
              <motion.span
                key={String(active)}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                className="block"
              >
                ★
              </motion.span>
            </motion.button>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">
        {shown ? shown + ' 星 · ' + LABELS[shown - 1] : '点一颗星打分，悬停可预览'}
      </p>
    </div>
  );
}
