import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 发送验证码按钮
 * 点发送后进入 60 秒倒计时，按钮变灰并逐秒递减，倒计时结束恢复可点
 */
const TOTAL = 60;

export default function SendCodeButton() {
  const [left, setLeft] = useState(0);
  const [code, setCode] = useState('');
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
    },
    [],
  );

  const send = () => {
    if (left > 0) return;
    setLeft(TOTAL);
    timer.current = window.setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          if (timer.current) window.clearInterval(timer.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            inputMode="numeric"
            placeholder="输入 6 位验证码"
            className="min-w-0 flex-1 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm tabular-nums outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
          <motion.button
            type="button"
            whileTap={{ scale: left > 0 ? 1 : 0.95 }}
            onClick={send}
            disabled={left > 0}
            className={
              'shrink-0 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ' +
              (left > 0 ? 'cursor-not-allowed bg-neutral-200 text-neutral-400' : 'bg-sky-500 text-white hover:bg-sky-600')
            }
          >
            {left > 0 ? left + 's 后重发' : '发送验证码'}
          </motion.button>
        </div>
        {left > 0 && (
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100">
            <div
              className="h-full rounded-full bg-sky-500 transition-all duration-1000 ease-linear"
              style={{ width: (left / TOTAL) * 100 + '%' }}
            />
          </div>
        )}
      </div>
      <p className="text-xs text-neutral-500">
        {left > 0 ? '验证码已发送，' + left + ' 秒后可重发' : code.length === 6 ? '已输入 6 位验证码' : '点发送开始 60 秒倒计时'}
      </p>
    </div>
  );
}
