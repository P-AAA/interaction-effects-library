import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 分段标签页
 * 四个标签页带底部下划线指示器，点击后指示器弹簧滑动到选中项并切换内容
 */
const TABS = [
  { id: 'all', label: '全部', content: '全部内容共 128 条' },
  { id: 'unread', label: '未读', content: '未读内容共 12 条' },
  { id: 'starred', label: '星标', content: '星标内容共 8 条' },
  { id: 'archived', label: '归档', content: '归档内容共 45 条' },
];

export default function SegmentedTabs() {
  const [sel, setSel] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-[280px] border-b border-neutral-200">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSel(i)}
            className={`relative flex-1 pb-2 text-sm font-medium transition-colors duration-150 ${
              sel === i ? 'text-sky-600' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            {t.label}
            {sel === i && (
              <motion.span
                layoutId="tab-underline"
                className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-sky-500"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>
      <motion.p
        key={sel}
        className="rounded-xl bg-white px-4 py-3 text-sm text-neutral-600 shadow-sm ring-1 ring-neutral-200"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
      >
        {TABS[sel].content}
      </motion.p>
      <p className="text-xs text-neutral-500">点击标签切换 · 下划线弹簧滑动 · 内容淡入</p>
    </div>
  );
}
