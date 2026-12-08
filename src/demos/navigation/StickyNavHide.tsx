import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 滚动隐藏导航
 * 容器内向下滚动时顶栏上滑隐藏，向上滚动时滑回出现
 */
export default function StickyNavHide() {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const y = e.currentTarget.scrollTop;
    setHidden(y > last.current && y > 60);
    last.current = y;
  };
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <motion.header
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="absolute inset-x-0 top-0 z-10 flex h-11 items-center justify-between bg-neutral-900 px-4 text-sm text-white"
      >
        <span className="font-bold">◆ 导航</span>
        <span className="text-xs text-neutral-400">{hidden ? '已隐藏' : '向下滚隐藏 · 向上滚出现'}</span>
      </motion.header>
      <div className="flex-1 overflow-y-auto px-4 pb-4 pt-14 text-sm leading-7 text-neutral-600" onScroll={onScroll}>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>向下滚动顶栏会滑走，上滑又回来（第 {i + 1} 行）。</p>
        ))}
      </div>
    </div>
  );
}
