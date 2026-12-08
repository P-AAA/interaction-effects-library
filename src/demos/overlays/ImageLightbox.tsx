import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 图片灯箱
 * 点击缩略图，灯箱在容器内淡入，图片从 scale(0.85) 放大到 1.0，
 * 左右箭头可切换，背景遮罩 70% 黑
 */
const IMAGES = [
  { name: '日落海岸', bg: 'linear-gradient(135deg,#f59e0b,#ef4444,#7c3aed)' },
  { name: '森林晨雾', bg: 'linear-gradient(135deg,#34d399,#0ea5e9,#1e3a8a)' },
  { name: '粉色晚霞', bg: 'linear-gradient(135deg,#f9a8d4,#c084fc,#6366f1)' },
];

export default function ImageLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const prev = () => setIndex((i) => (i === null ? i : (i + IMAGES.length - 1) % IMAGES.length));
  const next = () => setIndex((i) => (i === null ? i : (i + 1) % IMAGES.length));

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div className="flex items-center gap-3">
        {IMAGES.map((img, i) => (
          <button
            key={img.name}
            type="button"
            aria-label={'查看' + img.name}
            onClick={() => setIndex(i)}
            className="h-20 w-24 overflow-hidden rounded-xl shadow-md outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-sky-500"
            style={{ background: img.bg }}
          >
            <span className="flex h-full items-end p-2 text-left text-[11px] font-medium text-white/90">
              {img.name}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIndex(null)}
          >
            <motion.div
              key={index}
              className="relative h-32 w-48 overflow-hidden rounded-2xl shadow-2xl"
              style={{ background: IMAGES[index].bg }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="absolute bottom-2 left-3 text-sm font-semibold text-white">
                {IMAGES[index].name}
              </span>
              <span className="absolute right-3 top-2 rounded-full bg-black/30 px-2 py-0.5 text-[10px] text-white">
                {index + 1} / {IMAGES.length}
              </span>
            </motion.div>
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                aria-label="上一张"
                onClick={prev}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setIndex(null)}
                className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-neutral-900"
              >
                关闭 ✕
              </button>
              <button
                type="button"
                aria-label="下一张"
                onClick={next}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                ›
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
