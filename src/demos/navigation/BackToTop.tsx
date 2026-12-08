import { useRef, useState } from 'react';
import type { UIEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINES = Array.from({ length: 24 }, (_, i) => '第 ' + (i + 1) + ' 行 · 往下滚，右下角会出现回到顶部按钮');

/**
 * 回到顶部
 * 容器滚动超过 80px 后按钮以 200ms ease-out 淡入上浮；
 * 点击后 scrollTo({ top: 0, behavior: 'smooth' }) 约 500ms 平滑回顶
 */
export default function BackToTop() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    setShow(e.currentTarget.scrollTop > 80);
  };
  return (
    <div className="relative h-full overflow-hidden rounded-xl bg-white">
      <div
        ref={ref}
        onScroll={onScroll}
        className="h-full overflow-y-auto px-4 py-3 text-[13px] leading-7 text-neutral-600"
      >
        {LINES.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            aria-label="回到顶部"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            whileTap={{ scale: 0.9 }}
            onClick={() => ref.current?.scrollTo({ top: 0, behavior: 'smooth' })}
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-base text-white shadow-xl"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
