import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片标签切换
 * 点顶部标签切换卡片内容区，新内容在 0.25s 内由下方淡入，旧内容上滑淡出
 */
const TABS = [
  { key: '概览', title: '本周概览', body: '完成 12 个任务，新增 3 个项目，团队活跃度上升 18%。' },
  { key: '详情', title: '任务详情', body: '设计评审 2 场、代码合并 9 次、线上问题 0 个待处理。' },
  { key: '评价', title: '成员评价', body: '“本周协作很顺畅，评审一次通过。”—— 产品组反馈' },
] as const;

export default function CardTabSwitch() {
  const [tab, setTab] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="w-64 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <div className="flex border-b border-neutral-100">
          {TABS.map((t, i) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(i)}
              className={
                'relative flex-1 py-3 text-xs font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500 ' +
                (tab === i ? 'text-sky-600' : 'text-neutral-400 hover:text-neutral-600')
              }
            >
              {t.key}
              {tab === i && (
                <motion.span layoutId="tab-underline" className="absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-sky-500" transition={{ duration: 0.25, ease: 'easeOut' }} />
              )}
            </button>
          ))}
        </div>
        <div className="relative h-28 p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <p className="text-sm font-semibold">{TABS[tab].title}</p>
              <p className="mt-1 text-xs leading-5 text-neutral-500">{TABS[tab].body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="text-xs text-neutral-500">当前标签：{TABS[tab].key} · 切换动画 0.25s</p>
    </div>
  );
}
