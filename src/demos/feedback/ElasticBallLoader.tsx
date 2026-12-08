import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 弹性小球加载
 * 小球下落触地时压扁、弹起时拉长，带弹性回弹
 */
export default function ElasticBallLoader() {
  const [bouncing, setBouncing] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex h-28 flex-col items-center justify-end">
        <motion.div
          className="h-12 w-12 rounded-full bg-gradient-to-b from-rose-400 to-rose-600"
          animate={
            bouncing
              ? { y: [0, -72, 0], scaleY: [1, 1.12, 0.72, 1], scaleX: [1, 0.92, 1.28, 1] }
              : { y: 0, scaleY: 1, scaleX: 1 }
          }
          transition={
            bouncing
              ? { duration: 0.8, repeat: Infinity, ease: 'easeIn', times: [0, 0.45, 0.85, 1] }
              : { duration: 0.3 }
          }
        />
        <motion.div
          className="mt-1 h-2 w-12 rounded-full bg-neutral-300"
          animate={bouncing ? { scaleX: [0.7, 1.2, 0.7], opacity: [0.9, 0.35, 0.9] } : { scaleX: 1, opacity: 0.9 }}
          transition={bouncing ? { duration: 0.8, repeat: Infinity, ease: 'easeIn' } : { duration: 0.3 }}
        />
      </div>
      <p className="text-sm text-neutral-500">{bouncing ? '小球弹跳中，落地压扁、弹起拉长' : '小球已停下'}</p>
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
