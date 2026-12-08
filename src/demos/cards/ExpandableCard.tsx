import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 展开卡片
 * 点击卡片，隐藏内容区以 height auto 在 0.3s 内展开，箭头同步旋转 180°
 */
export default function ExpandableCard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        layout
        onClick={() => setOpen((o) => !o)}
        className="w-72 cursor-pointer rounded-2xl border border-neutral-200 bg-white p-5 shadow-lg"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold">设计周刊 · 第 42 期</p>
            <p className="mt-1 text-xs text-neutral-500">本周 12 篇精选 · 阅读约 8 分钟</p>
          </div>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="text-lg leading-none text-neutral-400">
            ⌄
          </motion.span>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="more"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-2 text-xs leading-5 text-neutral-600">
                <li>⌘ 2026 界面趋势：柔和 3D 与大字排版</li>
                <li>♪ 字体排印：可变字体的实战用法</li>
                <li>✦ 微交互清单：让产品“活”起来的 20 招</li>
              </ul>
              <div className="mt-4 w-full rounded-xl bg-neutral-900 py-2 text-center text-xs font-semibold text-white">开始阅读</div>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="mt-3 text-center text-[11px] text-neutral-400">{open ? '点击收起' : '点击展开更多内容'}</p>
      </motion.div>
    </div>
  );
}
