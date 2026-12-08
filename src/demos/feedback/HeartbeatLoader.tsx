import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 心跳加载
 * 红色爱心按“怦—怦”双跳节律缩放，点击按钮开始或停止
 */
export default function HeartbeatLoader() {
  const [beating, setBeating] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <motion.span
        className="text-6xl text-rose-500"
        animate={beating ? { scale: [1, 1.25, 1, 1.18, 1] } : { scale: 1 }}
        transition={
          beating
            ? { duration: 1, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.3, 0.45, 0.7] }
            : { duration: 0.3 }
        }
      >
        ♥
      </motion.span>
      <p className="text-sm text-neutral-500">{beating ? '心跳加载中…' : '心跳已停止'}</p>
      <button
        type="button"
        onClick={() => setBeating((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
      >
        {beating ? '停止心跳' : '开始心跳'}
      </button>
    </div>
  );
}
