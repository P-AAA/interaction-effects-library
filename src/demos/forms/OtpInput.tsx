import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 验证码输入框
 * 6 格输入，输一位自动跳到下一格，退格回上一格，粘贴自动分发
 */
export default function OtpInput() {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = (i: number, v: string) => {
    const next = [...digits];
    next[i] = v.replace(/\D/g, '').slice(-1);
    setDigits(next);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!text) return;
    const next = [...digits];
    text.split('').forEach((ch, i) => {
      next[i] = ch;
    });
    setDigits(next);
    refs.current[Math.min(text.length, 5)]?.focus();
  };

  const done = digits.every((d) => d !== '');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex gap-2" onPaste={handlePaste}>
        {digits.map((d, i) => (
          <motion.input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            aria-label={'验证码第 ' + (i + 1) + ' 位'}
            onChange={(e) => {
              setDigit(i, e.target.value);
              if (e.target.value.replace(/\D/g, '') && i < 5) refs.current[i + 1]?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus();
            }}
            animate={{ scale: d ? 1.06 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className="h-12 w-10 rounded-xl border border-neutral-300 bg-white text-center text-lg font-semibold text-neutral-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        {done ? '✓ 已输入 ' + digits.join('') + '，验证通过' : '已输入 ' + digits.filter(Boolean).length + ' / 6 位 · 输入自动跳格'}
      </p>
      <button
        type="button"
        onClick={() => {
          setDigits(Array(6).fill(''));
          refs.current[0]?.focus();
        }}
        className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50 active:scale-95"
      >
        清空重输
      </button>
    </div>
  );
}
