import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 可清空输入框
 * 有内容时右侧出现清空叉，点一下清空并带缩放反馈
 */
export default function ClearableInput() {
  const [value, setValue] = useState('可清空的文字');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-xs items-center gap-1 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="输入内容，右侧会出现清空叉"
          className="min-w-0 flex-1 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />
        <AnimatePresence>
          {value && (
            <motion.button
              key="clear"
              type="button"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => setValue('')}
              aria-label="清空输入"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-[10px] text-neutral-600 transition hover:bg-neutral-300"
            >
              ✕
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">
        {value ? '当前 ' + value.length + ' 个字符，点 ✕ 一键清空' : '已清空 · 输入后叉号重新出现'}
      </p>
    </div>
  );
}
