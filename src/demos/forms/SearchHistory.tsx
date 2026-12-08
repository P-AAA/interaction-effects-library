import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 搜索历史记录
 * 搜索过的词存为历史芯片，点芯片重新搜索，点 × 逐条删除
 */
export default function SearchHistory() {
  const [value, setValue] = useState('');
  const [history, setHistory] = useState(['动效曲线', '弹簧参数', '表单验证']);

  const search = (q: string) => {
    const term = q.trim();
    if (!term) return;
    setHistory((h) => [term, ...h.filter((x) => x !== term)].slice(0, 6));
    setValue('');
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
          <span className="text-neutral-400">⌕</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search(value)}
            placeholder="搜索后会记入历史"
            className="min-w-0 flex-1 text-sm outline-none"
          />
          <button
            type="button"
            onClick={() => search(value)}
            className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white transition active:scale-95"
          >
            搜索
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-medium text-neutral-500">搜索历史</span>
          <button
            type="button"
            onClick={() => setHistory([])}
            className="text-xs text-neutral-400 transition hover:text-red-500"
          >
            清空全部
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <AnimatePresence>
            {history.map((h) => (
              <motion.span
                key={h}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white py-1 pl-3 pr-1.5 text-xs text-neutral-700"
              >
                <button type="button" onClick={() => setValue(h)} className="hover:text-sky-600">
                  {h}
                </button>
                <button
                  type="button"
                  aria-label={'删除历史 ' + h}
                  onClick={() => setHistory((prev) => prev.filter((x) => x !== h))}
                  className="flex h-4 w-4 items-center justify-center rounded-full bg-neutral-100 text-[9px] text-neutral-500 transition hover:bg-red-100 hover:text-red-600"
                >
                  ✕
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
          {history.length === 0 && <span className="text-xs text-neutral-400">暂无搜索历史</span>}
        </div>
      </div>
    </div>
  );
}
