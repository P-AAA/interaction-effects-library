import { useState } from 'react';

/**
 * 圆点分页导航
 * 点击圆点时选中点在 300ms 内从 8px 圆点拉伸为 24px 胶囊并变深，
 * 其余圆点保持 8px 灰色；左右箭头逐页切换
 */
const TOTAL = 5;

export default function DotsPagination() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="上一页"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-600 shadow-sm ring-1 ring-neutral-200 transition-opacity duration-200 disabled:opacity-40"
        >
          ‹
        </button>
        <div className="flex items-center gap-2">
          {Array.from({ length: TOTAL }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`第 ${n} 页`}
              aria-current={page === n}
              onClick={() => setPage(n)}
              style={{ width: page === n ? 24 : 8 }}
              className={`h-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                page === n ? 'bg-neutral-900' : 'bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="下一页"
          disabled={page === TOTAL}
          onClick={() => setPage((p) => Math.min(TOTAL, p + 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-600 shadow-sm ring-1 ring-neutral-200 transition-opacity duration-200 disabled:opacity-40"
        >
          ›
        </button>
      </div>
      <p className="text-xs text-neutral-500">第 {page} / {TOTAL} 页 · 选中圆点 300ms 拉伸为胶囊</p>
    </div>
  );
}
