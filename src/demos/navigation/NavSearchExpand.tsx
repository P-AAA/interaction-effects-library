import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 导航搜索展开
 * 点击放大镜图标，搜索框从 40px 展开到 220px 并自动聚焦，Esc 收起
 */
export default function NavSearchExpand() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const openSearch = () => {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 120);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-12 w-full max-w-sm items-center justify-between rounded-xl bg-neutral-900 px-4 text-white">
        <span className="text-sm font-bold">◆ 导航</span>
        <motion.div
          animate={{ width: open ? 220 : 40 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="flex h-8 items-center overflow-hidden rounded-full bg-white/10"
        >
          <button type="button" onClick={openSearch} className="grid h-8 w-10 shrink-0 place-items-center text-sm" aria-label="搜索">
            ⌕
          </button>
          {open && (
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setOpen(false);
                  setQ('');
                }
              }}
              placeholder="搜索…"
              className="h-full w-full bg-transparent pr-2 text-sm text-white placeholder:text-neutral-400 focus:outline-none"
            />
          )}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">{q ? '正在搜索：' + q : '点击放大镜展开搜索框，Esc 收起'}</p>
    </div>
  );
}
