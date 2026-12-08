import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片内容展开
 * 点“展开更多”时隐藏段落在 0.3s 内从 height 0、透明度 0 展开到 height auto、透明度 1，
 * 按钮旁的箭头同步旋转 180°，再点收起
 */
export default function CardContentExpand() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <p className="font-semibold">设计周刊 · 第 42 期</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">本周 12 篇精选，涵盖界面趋势、字体排印与微交互清单。</p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <ul className="mt-3 space-y-2 border-t border-neutral-100 pt-3 text-xs leading-5 text-neutral-500">
                <li>⌘ 2026 界面趋势：柔和 3D 与大字排版</li>
                <li>♪ 可变字体的实战用法</li>
                <li>✦ 让产品“活”起来的 20 招微交互</li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        <button type="button" onClick={() => setOpen((o) => !o)} className="mt-3 flex w-full items-center justify-center gap-1 rounded-full bg-neutral-100 py-2 text-xs font-medium text-neutral-600 hover:bg-neutral-200">
          {open ? '收起内容' : '展开更多'}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="inline-block">⌄</motion.span>
        </button>
      </div>
    </div>
  );
}
