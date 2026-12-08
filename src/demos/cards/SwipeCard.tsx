import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const PAGES = [
  { id: 1, title: '海岛度假', color: 'from-sky-400 to-blue-600', text: '白沙滩 · 浮潜 · 日落帆船' },
  { id: 2, title: '雪山徒步', color: 'from-slate-400 to-slate-700', text: '海拔 4200m · 三日穿越' },
  { id: 3, title: '城市漫步', color: 'from-amber-400 to-rose-500', text: '老街区 · 咖啡馆 · 夜市' },
];

/**
 * 滑动卡片
 * 左右拖动超过 60px 或点按钮，卡片沿滑动方向滑出、新卡从另一侧滑入（0.3s）
 */
export default function SwipeCard() {
  const [[index, dir], setPage] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setPage(([i]) => [(i + d + PAGES.length) % PAGES.length, d]);
  const page = PAGES[index];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-44 w-64 overflow-hidden rounded-2xl">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={page.id}
            custom={dir}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.8}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            initial={{ x: dir >= 0 ? 260 : -260, opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir >= 0 ? -260 : 260, opacity: 0.6 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={'absolute inset-0 cursor-grab bg-gradient-to-br p-5 text-white active:cursor-grabbing ' + page.color}
          >
            <p className="text-lg font-bold">{page.title}</p>
            <p className="mt-2 text-xs opacity-80">{page.text}</p>
            <p className="absolute bottom-4 left-5 text-[11px] opacity-70">← 左右拖动或点按钮切换 →</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} className="rounded-full border border-neutral-300 px-3 py-1 text-xs hover:bg-neutral-100">
          ‹ 上一张
        </button>
        <span className="text-xs text-neutral-500">
          {index + 1} / {PAGES.length}
        </span>
        <button type="button" onClick={() => go(1)} className="rounded-full border border-neutral-300 px-3 py-1 text-xs hover:bg-neutral-100">
          下一张 ›
        </button>
      </div>
    </div>
  );
}
