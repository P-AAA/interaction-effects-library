import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 翻牌选择器：展开时选项像机场出发牌的翻牌一样逐张向下翻出，
 * 每张间隔 60ms，250ms 内完成。
 */
const OPTIONS = ['经济舱', '商务舱', '头等舱'];

export default function FlapBoardSelect() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="w-44">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {OPTIONS[idx]} {open ? '▲' : '▼'}
        </button>
        <div className="mt-1 overflow-hidden rounded-lg" style={{ perspective: 500 }}>
          {OPTIONS.map((o, i) => (
            <motion.button
              key={o}
              type="button"
              onClick={() => {
                setIdx(i);
                setOpen(false);
              }}
              initial={false}
              animate={{ rotateX: open ? 0 : -90, height: open ? 36 : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: 0.25, delay: open ? i * 0.06 : 0, ease: 'easeOut' }}
              style={{ transformOrigin: 'top' }}
              className="block w-full overflow-hidden bg-neutral-800 px-4 text-left text-sm leading-9 text-white hover:bg-neutral-700"
            >
              {o}
            </motion.button>
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">选项如翻牌逐张翻下 · 每张间隔 60ms · 250ms</p>
    </div>
  );
}
