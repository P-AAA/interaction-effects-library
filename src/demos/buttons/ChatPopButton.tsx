import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 聊天弹出按钮
 * 点击气泡 0.45s 弹簧弹出（stiffness 260 / damping 20），再点收起
 */
export default function ChatPopButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex flex-col items-center">
        <motion.div
          className="absolute bottom-full mb-3 w-56 origin-bottom rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl"
          initial={false}
          animate={
            open ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 12 }
          }
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{ pointerEvents: open ? 'auto' : 'none' }}
        >
          <p className="text-sm font-semibold text-neutral-800">你好呀 👋</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">
            有什么可以帮你的吗？点击右下角按钮可以收起我。
          </p>
          <div className="mt-2 rounded-full bg-neutral-100 px-3 py-1.5 text-xs text-neutral-400">
            输入消息…
          </div>
        </motion.div>
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.9 }}
          aria-expanded={open}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-600 text-xl text-white shadow-lg shadow-sky-600/30 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {open ? '✕' : '💬'}
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">点击气泡 0.45s 弹簧弹出（stiffness 260 / damping 20），再点收起</p>
    </div>
  );
}
