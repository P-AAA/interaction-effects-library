import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片滑动上浮详情
 * 悬停时底部详情条在 0.35s 内从卡片下方滑入，图片区同步下沉 8px 露出更多画面
 */
export default function CardSlideUpReveal() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative h-44 w-64 cursor-pointer overflow-hidden rounded-2xl shadow-xl"
      >
        <motion.div
          animate={{ y: hover ? 8 : 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-600 text-5xl text-white/90"
        >
          ☀
        </motion.div>
        <motion.div
          animate={{ y: hover ? 0 : 72, opacity: hover ? 1 : 0.85 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="absolute inset-x-0 bottom-0 bg-white/95 p-4 backdrop-blur"
        >
          <p className="text-sm font-semibold">落日海滩 · 马尔代夫</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">白沙滩、浮潜与日落帆船，三日自由行 ¥4,299 起。</p>
          <span className="mt-2 inline-block rounded-full bg-sky-500 px-3 py-1 text-[11px] font-semibold text-white">查看行程 →</span>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">{hover ? '详情条已滑入 · 0.35s' : '悬停上滑查看详情'}</p>
    </div>
  );
}
