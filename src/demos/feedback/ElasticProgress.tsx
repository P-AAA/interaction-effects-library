import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 弹性进度
 * 点击随机目标，进度条以弹簧曲线冲过目标再回落到准确值
 */
export default function ElasticProgress() {
  const [progress, setProgress] = useState(20);

  const randomize = () => {
    let next = Math.floor(Math.random() * 80) + 15;
    if (Math.abs(next - progress) < 15) next = Math.min(95, progress + 30);
    setProgress(next);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="w-full max-w-xs">
        <div className="flex justify-between text-xs text-neutral-500">
          <span>弹性进度</span>
          <span className="font-semibold text-neutral-900">{progress}%</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-neutral-100">
          <motion.div
            className="h-full rounded-full bg-violet-500"
            animate={{ width: progress + '%' }}
            transition={{ type: 'spring', stiffness: 120, damping: 12 }}
          />
        </div>
      </div>
      <p className="text-xs text-neutral-500">弹簧 stiffness 120 / damping 12，填充会冲过目标再回落</p>
      <button
        type="button"
        onClick={randomize}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        随机目标进度
      </button>
    </div>
  );
}
