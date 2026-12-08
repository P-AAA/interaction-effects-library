import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 倒计时按钮
 * 点击发送验证码后进入 60s 倒计时，期间禁用并每秒刷新剩余秒数
 */
const TOTAL = 60;

export default function CountdownButton() {
  const [left, setLeft] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);

  const send = () => {
    if (left > 0) return;
    setLeft(TOTAL);
    timer.current = window.setInterval(() => {
      setLeft((s) => {
        if (s <= 1 && timer.current) {
          window.clearInterval(timer.current);
          timer.current = null;
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  const running = left > 0;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={send}
        disabled={running}
        whileTap={running ? undefined : { scale: 0.96 }}
        className={`w-44 rounded-2xl px-6 py-3 text-sm font-semibold shadow-lg outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          running
            ? 'cursor-not-allowed bg-neutral-200 text-neutral-400 shadow-none'
            : 'bg-sky-600 text-white shadow-sky-600/25'
        }`}
      >
        {running ? `重新发送 (${left}s)` : '获取验证码'}
      </motion.button>
      <p className="text-xs text-neutral-500">
        {running ? `倒计时中 · ${Math.round(((TOTAL - left) / TOTAL) * 100)}% 已过` : '点击后 60s 倒计时禁用'}
      </p>
    </div>
  );
}
