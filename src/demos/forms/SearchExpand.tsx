import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 搜索框展开
 * 点击放大镜图标，搜索框从 40px 圆形展开到 240px 宽的输入框
 */
export default function SearchExpand() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <motion.div
        animate={{ width: open ? 260 : 44 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className={
          'flex h-11 items-center overflow-hidden rounded-full border bg-white ' +
          (open ? 'border-sky-500 shadow-md shadow-sky-100 ring-2 ring-sky-200' : 'border-neutral-300 shadow-sm')
        }
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => {
            if (open && query) {
              setQuery('');
              return;
            }
            setOpen((o) => !o);
            if (!open) window.setTimeout(() => inputRef.current?.focus(), 200);
          }}
          aria-label={open ? '收起搜索' : '展开搜索'}
          className="flex h-11 w-11 shrink-0 items-center justify-center text-lg text-neutral-600 transition hover:text-neutral-900"
        >
          ⌕
        </motion.button>
        {open && (
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
            placeholder="搜索效果、组件…"
            className="min-w-0 flex-1 pr-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
          />
        )}
        {open && query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="清空搜索"
            className="mr-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs text-neutral-500 transition hover:bg-neutral-200"
          >
            ✕
          </button>
        )}
      </motion.div>
      <p className="text-xs text-neutral-500">
        {open ? (query ? '正在搜索「' + query + '」' : '输入关键词，按 Esc 收起') : '点击放大镜展开搜索框'}
      </p>
    </div>
  );
}
