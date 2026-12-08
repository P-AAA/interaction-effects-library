import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const ITEMS = [
  { id: 1, icon: '▣', title: '云端相册', desc: '照片自动备份', detail: '支持原图备份、智能分类与共享相册，空间 2TB，每月 ¥18，随时可取消。' },
  { id: 2, icon: '✓', title: '待办清单', desc: '日程一目了然', detail: '按日期、标签分组，支持重复提醒与团队协作，免费版已够日常使用。' },
  { id: 3, icon: '✎', title: '读书笔记', desc: '随时记录灵感', detail: '支持 Markdown、划线摘录与全文搜索，导出 PDF 一键完成。' },
];

/**
 * 卡片详情抽屉
 * 点击卡片，详情面板从容器右侧滑入（0.35s），点 ✕ 或遮罩滑出关闭
 */
export default function CardDetailDrawer() {
  const [selected, setSelected] = useState<(typeof ITEMS)[number] | null>(null);

  return (
    <div className="relative h-full overflow-hidden rounded-xl bg-neutral-100 p-4">
      <div className="grid h-full grid-cols-3 gap-3">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="flex flex-col items-start gap-2 rounded-2xl border border-neutral-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-900 text-base text-white">{item.icon}</span>
            <span className="text-sm font-semibold">{item.title}</span>
            <span className="text-xs text-neutral-500">{item.desc}</span>
            <span className="mt-auto text-[11px] text-sky-600">查看详情 →</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              key="mask"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/30"
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="absolute right-0 top-0 flex h-full w-60 flex-col bg-white p-5 shadow-2xl"
            >
              <button type="button" onClick={() => setSelected(null)} className="self-end text-lg text-neutral-400 hover:text-neutral-800" aria-label="关闭">
                ✕
              </button>
              <span className="mt-2 flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-900 text-lg text-white">{selected.icon}</span>
              <p className="mt-3 text-base font-bold">{selected.title}</p>
              <p className="mt-2 text-xs leading-5 text-neutral-500">{selected.detail}</p>
              <span className="mt-auto w-full rounded-xl bg-neutral-900 py-2 text-center text-xs font-semibold text-white">立即开通</span>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
