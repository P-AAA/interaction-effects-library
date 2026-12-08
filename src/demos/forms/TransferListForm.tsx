import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const ALL = ['设计评审', '开发联调', '测试验收', '上线发布', '复盘总结'];

/**
 * 穿梭选择表单
 * 左右两栏之间点选转移，行以布局动画滑过，支持全部转移
 */
export default function TransferListForm() {
  const [left, setLeft] = useState<string[]>(ALL);
  const [right, setRight] = useState<string[]>([]);

  function move(item: string, toRight: boolean) {
    if (toRight) {
      setLeft(left.filter((x) => x !== item));
      setRight([...right, item]);
    } else {
      setRight(right.filter((x) => x !== item));
      setLeft([...left, item]);
    }
  }

  function moveAll(toRight: boolean) {
    if (toRight) {
      setRight([...right, ...left]);
      setLeft([]);
    } else {
      setLeft([...left, ...right]);
      setRight([]);
    }
  }

  function column(items: string[], toRight: boolean, emptyText: string) {
    return (
      <div className="w-32 rounded-xl border border-neutral-200 bg-white p-2">
        <p className="px-1 pb-1 text-[11px] font-medium text-neutral-400">{toRight ? '已选' : '待选'} · {items.length}</p>
        <div className="min-h-[132px] space-y-1">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.button
                key={item}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                onClick={() => move(item, toRight)}
                className="flex w-full items-center justify-between rounded-lg bg-neutral-50 px-2.5 py-2 text-left text-xs text-neutral-700 transition-colors hover:bg-sky-50 hover:text-sky-700"
              >
                <span>{item}</span>
                <span>{toRight ? '‹' : '›'}</span>
              </motion.button>
            ))}
          </AnimatePresence>
          {items.length === 0 && <p className="pt-4 text-center text-[11px] text-neutral-400">{emptyText}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex items-start gap-2">
        {column(left, true, '全部已选')}
        <div className="flex flex-col gap-2 pt-8">
          <button
            type="button"
            onClick={() => moveAll(true)}
            disabled={left.length === 0}
            className="rounded-full border border-neutral-300 bg-white px-2.5 py-1.5 text-xs text-neutral-600 transition-all hover:border-sky-400 hover:text-sky-600 active:scale-90 disabled:opacity-30"
          >
            ≫
          </button>
          <button
            type="button"
            onClick={() => moveAll(false)}
            disabled={right.length === 0}
            className="rounded-full border border-neutral-300 bg-white px-2.5 py-1.5 text-xs text-neutral-600 transition-all hover:border-sky-400 hover:text-sky-600 active:scale-90 disabled:opacity-30"
          >
            ≪
          </button>
        </div>
        {column(right, false, '点左侧行移入')}
      </div>
      <p className="text-xs text-neutral-500">点一行在两栏间转移 · 布局动画 180ms ease-out，≫/≪ 全部转移</p>
    </div>
  );
}
