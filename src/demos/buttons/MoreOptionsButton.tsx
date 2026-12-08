import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
export default function MoreOptionsButton() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('未选择');
  const items = ['编辑', '复制链接', '删除'];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative">
        <motion.button type="button" onClick={() => setOpen(!open)} whileTap={{ scale: 0.94 }} className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 shadow-sm">••• 更多</motion.button>
        <AnimatePresence>
          {open && (
            <motion.ul initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} transition={{ duration: 0.18, ease: 'easeOut' }} className="absolute right-0 top-full mt-2 w-36 overflow-hidden rounded-xl border border-neutral-100 bg-white p-1 shadow-xl">
              {items.map((t, i) => (
                <motion.li key={t} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <button type="button" onClick={() => { setPicked(t); setOpen(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100">{t}</button>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <p className="mt-2 text-center text-xs text-neutral-500">已选：{picked}</p>
      </div>
      <p className="text-xs text-neutral-500">点击更多，菜单 0.18s 淡入下滑，选项依次滑入</p>
    </div>
  );
}
