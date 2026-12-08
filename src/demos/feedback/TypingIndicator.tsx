import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 输入中指示器
 * 对方正在输入时，气泡内三点依次弹跳，间隔 150ms 循环
 */
export default function TypingIndicator() {
  const [typing, setTyping] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="flex w-full max-w-xs flex-col items-start gap-3">
        <div className="rounded-2xl rounded-bl-md bg-neutral-100 px-4 py-3 text-sm text-neutral-700">
          你好，在吗？
        </div>
        <div className="flex h-11 items-center gap-1.5 rounded-2xl rounded-bl-md bg-neutral-100 px-4">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-2.5 w-2.5 rounded-full bg-neutral-400"
              animate={typing ? { y: [0, -5, 0], opacity: [0.4, 1, 0.4] } : { y: 0, opacity: 0.4 }}
              transition={{
                duration: 0.9,
                repeat: typing ? Infinity : 0,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
        <p className="text-xs text-neutral-400">{typing ? '对方正在输入…' : '对方已停止输入'}</p>
      </div>
      <button
        type="button"
        onClick={() => setTyping((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {typing ? '停止输入' : '开始输入'}
      </button>
    </div>
  );
}
