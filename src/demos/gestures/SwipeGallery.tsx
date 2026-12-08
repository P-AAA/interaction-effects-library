import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SLIDES = [
  { label: '山间日出', bg: 'from-amber-400 to-rose-500' },
  { label: '城市夜景', bg: 'from-indigo-500 to-violet-600' },
  { label: '海边落日', bg: 'from-sky-400 to-cyan-500' },
  { label: '森林晨雾', bg: 'from-emerald-400 to-teal-600' },
];

/**
 * 滑动切换图片：横滑 ≥60px 切换，图片从 120px 外弹簧滑入
 */
export default function SwipeGallery() {
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, next));
    if (clamped === index) return;
    setIndex([clamped, clamped > index ? 1 : -1]);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl ring-1 ring-neutral-200">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            dragMomentum={false}
            initial={{ x: dir >= 0 ? 120 : -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir >= 0 ? -120 : 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onDragEnd={(_e, info) => {
              if (info.offset.x < -60) go(index + 1);
              else if (info.offset.x > 60) go(index - 1);
            }}
            className={`absolute inset-0 grid cursor-grab place-items-center bg-gradient-to-br text-xl font-bold text-white active:cursor-grabbing ${SLIDES[index].bg}`}
          >
            {SLIDES[index].label}
          </motion.div>
        </AnimatePresence>
        <button type="button" onClick={() => go(index - 1)} className="absolute left-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-sm text-white">‹</button>
        <button type="button" onClick={() => go(index + 1)} className="absolute right-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-sm text-white">›</button>
      </div>
      <div className="flex gap-1.5">
        {SLIDES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-label={s.label}
            onClick={() => go(i)}
            className={`h-1.5 rounded-full transition-all duration-200 ${i === index ? 'w-6 bg-neutral-900' : 'w-1.5 bg-neutral-300'}`}
          />
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        {index + 1} / {SLIDES.length} · {SLIDES[index].label} · 横滑切换
      </p>
    </div>
  );
}
