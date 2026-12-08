import { useState } from 'react';
import { motion } from 'framer-motion';

const BARS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

/**
 * 加载波浪条
 * 加载时 12 根竖条依次起伏成波浪，点击按钮开始或停止
 */
export default function LoadingWave() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex h-16 items-end gap-1.5">
        {BARS.map((i) => (
          <motion.span
            key={i}
            className="w-2 rounded-full bg-sky-500"
            animate={
              loading
                ? { height: [12, 52, 12] }
                : { height: 12 }
            }
            transition={
              loading
                ? { duration: 1.2, repeat: Infinity, delay: i * 0.09, ease: 'easeInOut' }
                : { duration: 0.3 }
            }
          />
        ))}
      </div>
      <p className="text-sm text-neutral-500">{loading ? '正在加载数据…' : '已停止'}</p>
      <button
        type="button"
        onClick={() => setLoading((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loading ? '停止波浪' : '开始波浪'}
      </button>
    </div>
  );
}
