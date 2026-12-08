import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const TABS = [
  { id: 'home', label: '首页', text: '这里是首页内容' },
  { id: 'find', label: '发现', text: '这里是发现内容' },
  { id: 'mine', label: '我的', text: '这里是我的内容' },
];

/**
 * 滑动切换标签：横滑内容区切换标签页，滑动超过 60px 切换，新页从 120px 外滑入
 */
export default function SwipeTabs() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(TABS.length - 1, next));
    if (clamped === index) return;
    setDir(clamped > index ? 1 : -1);
    setIndex(clamped);
  };

  const tab = TABS[index];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-xs gap-1 rounded-full bg-neutral-200/70 p-1">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => go(i)}
            className={
              'flex-1 rounded-full py-1.5 text-sm font-medium transition-colors ' +
              (i === index ? 'bg-white text-neutral-900 shadow' : 'text-neutral-500')
            }
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="relative h-28 w-full max-w-xs overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={tab.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={(_e, info) => {
              if (info.offset.x < -60) go(index + 1);
              else if (info.offset.x > 60) go(index - 1);
            }}
            initial={{ x: dir * 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir * -120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="flex h-full cursor-grab items-center justify-center text-sm font-medium text-neutral-700 active:cursor-grabbing"
          >
            {tab.text}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">横滑切换标签页 · 滑动超过 60px 切换</p>
    </div>
  );
}
