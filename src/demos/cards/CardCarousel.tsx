import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SLIDES = [
  { id: 1, title: '海岛度假', sub: '白沙滩 · 浮潜 · 日落帆船', bg: 'from-sky-400 to-blue-600' },
  { id: 2, title: '雪山徒步', sub: '海拔 4200m · 三日穿越', bg: 'from-slate-400 to-slate-700' },
  { id: 3, title: '城市漫步', sub: '老街区 · 咖啡馆 · 夜市', bg: 'from-amber-400 to-rose-500' },
];

/**
 * 卡片轮播
 * 切换时旧卡在 0.35s 内向切换反方向滑出（x ±220px、透明度 0），
 * 新卡从同方向滑入，首尾循环，下方圆点同步高亮
 */
export default function CardCarousel() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setState(([i]) => [(i + d + SLIDES.length) % SLIDES.length, d]);
  const slide = SLIDES[index];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-44 w-64 overflow-hidden rounded-2xl shadow-lg">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            key={slide.id}
            custom={dir}
            initial={{ x: dir >= 0 ? 220 : -220, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir >= 0 ? -220 : 220, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={'absolute inset-0 flex flex-col justify-end bg-gradient-to-br p-5 text-white ' + slide.bg}
          >
            <p className="text-lg font-bold">{slide.title}</p>
            <p className="text-xs opacity-80">{slide.sub}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs hover:bg-neutral-50">‹</button>
        <div className="flex gap-1.5">
          {SLIDES.map((s, i) => (
            <button key={s.id} type="button" aria-label={'第 ' + (i + 1) + ' 张'} onClick={() => setState([i, i > index ? 1 : -1])} className={'h-2 rounded-full transition-all duration-300 ' + (i === index ? 'w-5 bg-neutral-900' : 'w-2 bg-neutral-300')} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs hover:bg-neutral-50">›</button>
      </div>
    </div>
  );
}
