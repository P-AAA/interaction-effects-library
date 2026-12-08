import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 弹跳加载
 * 小球在地面上持续弹跳，落地时阴影压扁，点击按钮开始或停止
 */
export default function BounceLoader() {
  const [bouncing, setBouncing] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex h-24 flex-col items-center justify-end">
        <motion.div
          className="h-10 w-10 rounded-full bg-gradient-to-b from-sky-400 to-sky-600"
          animate={bouncing ? { y: [0, -56, 0] } : { y: 0 }}
          transition={bouncing ? { duration: 0.7, repeat: Infinity, ease: 'easeIn' } : { duration: 0.3 }}
        />
        <motion.div
          className="mt-1 h-2 w-10 rounded-full bg-neutral-300"
          animate={bouncing ? { scaleX: [0.6, 1.1, 0.6], opacity: [0.9, 0.4, 0.9] } : { scaleX: 1, opacity: 0.9 }}
          transition={bouncing ? { duration: 0.7, repeat: Infinity, ease: 'easeIn' } : { duration: 0.3 }}
        />
      </div>
      <p className="text-sm text-neutral-500">{bouncing ? '小球弹跳中…' : '小球已停下'}</p>
      <button
        type="button"
        onClick={() => setBouncing((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {bouncing ? '停止弹跳' : '开始弹跳'}
      </button>
    </div>
  );
}
