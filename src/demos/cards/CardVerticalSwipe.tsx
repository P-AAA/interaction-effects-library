import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片上下滑动切换
 * 上下拖动超过 60px 或点按钮，当前卡片沿滑动方向滑出，新卡从另一侧滑入（0.3s）
 */
const PAGES = [
  { title: '晨间瑜伽', sub: '30 分钟 · 舒缓唤醒', color: 'from-rose-400 to-orange-400' },
  { title: '午间快走', sub: '20 分钟 · 饭后消食', color: 'from-sky-400 to-indigo-500' },
  { title: '夜间拉伸', sub: '15 分钟 · 助眠放松', color: 'from-violet-400 to-purple-600' },
];

export default function CardVerticalSwipe() {
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);

  const go = (d: number) => setIndex(([i]) => [(i + d + PAGES.length) % PAGES.length, d]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-40 w-64 overflow-hidden rounded-2xl shadow-xl">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.y < -60) go(1);
              else if (info.offset.y > 60) go(-1);
            }}
            initial={{ y: dir >= 0 ? 160 : -160, opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: dir >= 0 ? -160 : 160, opacity: 0.6 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={'absolute inset-0 flex cursor-grab flex-col justify-between bg-gradient-to-br p-5 text-white active:cursor-grabbing ' + PAGES[index].color}
          >
            <p className="text-xs tracking-widest opacity-80">DAILY PLAN</p>
            <div>
              <p className="text-lg font-bold">{PAGES[index].title}</p>
              <p className="mt-1 text-xs opacity-80">{PAGES[index].sub}</p>
            </div>
            <p className="text-[11px] opacity-70">上下拖动切换 · 拖动超过 60px 松手即切换</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3 text-xs">
        <button type="button" onClick={() => go(-1)} className="rounded-full border border-neutral-200 bg-white px-3 py-1 transition-colors duration-200 hover:bg-neutral-50">
          ↑ 上一条
        </button>
        <span className="text-neutral-500">{index + 1} / {PAGES.length}</span>
        <button type="button" onClick={() => go(1)} className="rounded-full border border-neutral-200 bg-white px-3 py-1 transition-colors duration-200 hover:bg-neutral-50">
          下一条 ↓
        </button>
      </div>
    </div>
  );
}
