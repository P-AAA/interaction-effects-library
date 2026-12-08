import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 发送消散输入框
 * 点发送后文字逐字碎成微粒向上飘散，输入框随之清空
 */
export default function InputDissolve() {
  const [value, setValue] = useState('你好，今天天气真好');
  const [sent, setSent] = useState(false);
  const [sentText, setSentText] = useState('');

  function send() {
    if (!value.trim()) return;
    setSentText(value);
    setSent(true);
    setValue('');
    window.setTimeout(() => setSent(false), 900);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="relative flex w-full max-w-xs items-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 py-2 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') send();
          }}
          placeholder="输入一句话，点发送看它消散"
          className="min-w-0 flex-1 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />
        <button
          type="button"
          onClick={send}
          className="shrink-0 rounded-full bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white transition-transform duration-150 active:scale-90"
        >
          发送
        </button>
        {sent && (
          <div className="pointer-events-none absolute inset-x-3 bottom-full mb-1 flex flex-wrap">
            {sentText.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                animate={{ opacity: 0, y: -28 - (i % 3) * 8, x: (i % 2 === 0 ? -1 : 1) * (6 + (i % 4) * 4), scale: 0.4 }}
                transition={{ duration: 0.7, delay: (sentText.length - 1 - i) * 0.03, ease: 'easeOut' }}
                className="text-sm text-neutral-500"
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            ))}
          </div>
        )}
      </div>
      <p className="text-xs text-neutral-500">
        {sent ? '已发送 · 文字从末字起每 30ms 依次碎散飘走' : '输入后点发送，文字逐字消散'}
      </p>
    </div>
  );
}
