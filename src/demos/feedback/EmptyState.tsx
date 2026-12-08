import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const ITEMS = ['设计稿 v3.sketch', '项目计划书.pdf', '会议纪要.docx'];

/**
 * 空状态
 * 点击清空后列表淡出、空状态淡入；点击添加数据可恢复列表
 */
export default function EmptyState() {
  const [empty, setEmpty] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <AnimatePresence mode="wait">
        {empty ? (
          <motion.div
            key="empty"
            className="flex flex-col items-center gap-3 text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-neutral-300 text-2xl text-neutral-400">
              □
            </div>
            <p className="text-sm font-semibold text-neutral-900">这里空空如也</p>
            <p className="text-xs text-neutral-500">还没有任何文件，点击下方按钮添加第一个文件。</p>
            <button
              type="button"
              onClick={() => setEmpty(false)}
              className="mt-1 rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              添加数据
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            className="flex w-full max-w-xs flex-col gap-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {ITEMS.map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 shadow-sm">
                <span className="text-sky-500">▣</span>
                {item}
              </div>
            ))}
            <button
              type="button"
              onClick={() => setEmpty(true)}
              className="mt-1 rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              清空列表
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
