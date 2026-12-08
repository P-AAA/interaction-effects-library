import { useState } from 'react';
import { motion } from 'framer-motion';

const TOTAL = 5;

/**
 * 分页器
 * 点击页码或上一页/下一页切换，选中页码以弹簧放大并变深
 */
export default function Pagination() {
  const [page, setPage] = useState(1);
  const go = (p: number) => setPage(Math.min(TOTAL, Math.max(1, p)));
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => go(page - 1)}
          disabled={page === 1}
          className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-600 transition-transform active:scale-90 disabled:opacity-40"
        >
          ‹ 上一页
        </button>
        {Array.from({ length: TOTAL }, (_, i) => i + 1).map((p) => (
          <motion.button
            key={p}
            type="button"
            onClick={() => go(p)}
            animate={page === p ? { scale: 1.15 } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            className={
              'h-9 w-9 rounded-lg text-sm font-medium transition-colors ' +
              (page === p ? 'bg-neutral-900 text-white shadow-md' : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-100')
            }
          >
            {p}
          </motion.button>
        ))}
        <button
          type="button"
          onClick={() => go(page + 1)}
          disabled={page === TOTAL}
          className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-600 transition-transform active:scale-90 disabled:opacity-40"
        >
          下一页 ›
        </button>
      </div>
      <p className="text-xs text-neutral-500">第 {page} / {TOTAL} 页</p>
    </div>
  );
}
