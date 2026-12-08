import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const EMOJIS = ['😀', '😂', '😍', '🤔', '😎', '🥳', '😴', '🤯', '😢', '👍', '🔥', '🎉'];

/**
 * 表情选择输入框
 * 点笑脸按钮弹出表情网格，选中后以弹簧缩放回填到按钮上
 */
export default function EmojiPickerInput() {
  const [emoji, setEmoji] = useState('😀');
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="relative">
        <div className="flex w-full max-w-xs items-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 py-2.5">
          <motion.button
            key={emoji}
            type="button"
            initial={{ scale: 0.5, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => setOpen((o) => !o)}
            aria-label="选择表情"
            className="text-2xl leading-none"
          >
            {emoji}
          </motion.button>
          <input
            placeholder="配上表情，说点什么…"
            className="min-w-0 flex-1 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
          />
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              key="emoji-pop"
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute left-0 top-full z-10 mt-2 grid w-60 grid-cols-6 gap-1 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg"
            >
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => {
                    setEmoji(e);
                    setOpen(false);
                  }}
                  className={
                    'rounded-lg py-1.5 text-xl transition-all duration-100 hover:scale-125 hover:bg-neutral-100 ' +
                    (emoji === e ? 'bg-sky-50 ring-1 ring-sky-300' : '')
                  }
                >
                  {e}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">点笑脸打开表情网格 · 弹出 180ms ease-out，选中后弹簧弹回按钮</p>
    </div>
  );
}
