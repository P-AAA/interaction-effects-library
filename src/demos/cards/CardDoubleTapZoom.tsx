import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片双击放大
 * 双击图片区放大到 1.6 倍（0.35s），放大后可拖动平移查看细节，再次双击恢复
 */
export default function CardDoubleTapZoom() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        onDoubleClick={() => setZoomed((z) => !z)}
        className="h-44 w-64 cursor-pointer overflow-hidden rounded-2xl shadow-xl select-none"
      >
        <motion.div
          drag={zoomed}
          dragConstraints={{ left: -90, right: 90, top: -60, bottom: 60 }}
          dragElastic={0.2}
          animate={{ scale: zoomed ? 1.6 : 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-rose-400 via-fuchsia-500 to-indigo-500 text-white"
        >
          <span className="text-5xl">✿</span>
          <p className="mt-2 text-sm font-bold">春日花市</p>
          <p className="mt-1 text-[11px] opacity-80">{zoomed ? '已放大 1.6× · 可拖动查看 · 双击恢复' : '双击放大 1.6 倍'}</p>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">{zoomed ? '放大中 · 缩放动画 0.35s' : '双击图片区放大'}</p>
    </div>
  );
}
