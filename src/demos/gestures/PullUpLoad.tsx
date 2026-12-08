import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const PAGE = 6;

/**
 * 上滑加载更多：滚动到底部 40px 内触发加载，600ms 后追加 6 条
 */
export default function PullUpLoad() {
  const [count, setCount] = useState(PAGE);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (loading) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 40) {
      setLoading(true);
      timer.current = setTimeout(() => {
        setCount((c) => c + PAGE);
        setLoading(false);
      }, 600);
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        onScroll={onScroll}
        className="h-44 w-full max-w-xs overflow-y-auto rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200"
      >
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3 text-sm text-neutral-700 last:border-0"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-bold text-sky-600">
              {i + 1}
            </span>
            动态内容第 {i + 1} 条
          </div>
        ))}
        <div className="flex justify-center py-3 text-xs text-neutral-400">
          {loading ? (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              className="inline-block h-4 w-4 rounded-full border-2 border-neutral-300 border-t-sky-500"
            />
          ) : (
            '上滑加载更多'
          )}
        </div>
      </div>
      <p className="text-xs text-neutral-500">共 {count} 条 · 滑到底部自动加载</p>
    </div>
  );
}
