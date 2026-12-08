import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const TABS = ['推荐', '视频', '文章', '直播', '专栏', '播客', '活动', '榜单', '问答', '课程'];

/**
 * 标签页横向滚动
 * 标签超出宽度时可横向拖动滚动，左右箭头每次滚动 120px，点击切换选中
 */
export default function TabsScroll() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const scrollBy = (dx: number) => ref.current?.scrollBy({ left: dx, behavior: 'smooth' });
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex w-full max-w-md items-center gap-1">
        <button type="button" onClick={() => scrollBy(-120)} className="shrink-0 rounded-full bg-neutral-900 px-2 py-1 text-xs text-white active:scale-90">‹</button>
        <div ref={ref} className="flex flex-1 gap-1 overflow-x-auto scroll-smooth rounded-full bg-neutral-100 p-1 [scrollbar-width:none]">
          {TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(i)}
              className={
                'relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ' +
                (active === i ? 'text-white' : 'text-neutral-600 hover:text-neutral-900')
              }
            >
              {active === i && (
                <motion.span layoutId="tabs-scroll-pill" transition={{ type: 'spring', stiffness: 500, damping: 35 }} className="absolute inset-0 rounded-full bg-neutral-900" />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => scrollBy(120)} className="shrink-0 rounded-full bg-neutral-900 px-2 py-1 text-xs text-white active:scale-90">›</button>
      </div>
      <p className="text-xs text-neutral-500">当前频道：{TABS[active]} · 可拖动或用箭头滚动标签栏</p>
    </div>
  );
}
