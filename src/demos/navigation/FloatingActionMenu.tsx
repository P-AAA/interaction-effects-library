import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ACTIONS = [
  { glyph: '✎', label: '写文章' },
  { glyph: '◍', label: '传图片' },
  { glyph: '♪', label: '录音频' },
];

/**
 * 浮动操作菜单
 * 点击主按钮：子按钮以 spring(stiffness:400, damping:24) 依次上浮展开，
 * 间隔 40ms；主按钮旋转 45°，再点收回
 */
export default function FloatingActionMenu() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('');
  return (
    <div className="relative flex h-full items-center justify-center bg-neutral-50">
      <p className="text-xs text-neutral-500">
        {last ? '已点：' + last : '点右下角 + 展开子按钮'}
      </p>
      <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {open &&
            ACTIONS.map((a, i) => (
              <motion.button
                key={a.label}
                type="button"
                initial={{ opacity: 0, y: 16, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.8 }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 24,
                  delay: i * 0.04,
                }}
                onClick={() => setLast(a.label)}
                className="flex items-center gap-2 rounded-full bg-white py-2 pl-3 pr-4 text-xs font-medium text-neutral-700 shadow-lg ring-1 ring-neutral-200"
              >
                <span className="text-sm">{a.glyph}</span>
                {a.label}
              </motion.button>
            ))}
        </AnimatePresence>
        <motion.button
          type="button"
          aria-label="展开操作菜单"
          onClick={() => setOpen((v) => !v)}
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          whileTap={{ scale: 0.9 }}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 text-xl text-white shadow-xl shadow-neutral-900/30"
        >
          ＋
        </motion.button>
      </div>
    </div>
  );
}
