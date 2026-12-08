import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 标签输入框
 * 回车把输入生成一枚标签，点 × 删除，空输入时退格删最后一个
 */
export default function TagInput() {
  const [tags, setTags] = useState<string[]>(['React', '动效']);
  const [value, setValue] = useState('');

  const add = () => {
    const t = value.trim();
    if (t && !tags.includes(t)) setTags((prev) => [...prev, t]);
    setValue('');
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-xs flex-wrap items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-2 py-2 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
        <AnimatePresence>
          {tags.map((t) => (
            <motion.span
              key={t}
              layout
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              className="flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-xs font-medium text-sky-800"
            >
              {t}
              <button
                type="button"
                aria-label={'删除标签 ' + t}
                onClick={() => setTags((prev) => prev.filter((x) => x !== t))}
                className="rounded-full px-0.5 leading-none transition hover:text-sky-950"
              >
                ✕
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
            if (e.key === 'Backspace' && !value) setTags((prev) => prev.slice(0, -1));
          }}
          placeholder={tags.length ? '' : '输入标签，回车添加'}
          className="min-w-20 flex-1 px-1 py-1 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />
      </div>
      <p className="text-xs text-neutral-500">
        {tags.length} 个标签 · 回车生成，点 × 或空输入退格删除
      </p>
    </div>
  );
}
