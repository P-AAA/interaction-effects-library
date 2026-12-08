import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拉绳开关：下拉绳索 26px 灯随之亮 / 灭，绳索 450ms 内弹簧回弹归位，
 * 像老式拉绳灯。
 */
export default function PullCordSwitch() {
  const [on, setOn] = useState(false);
  const [pull, setPull] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-44 w-32">
        <div className="absolute left-1/2 top-0 h-2 w-16 -translate-x-1/2 rounded-full bg-neutral-700" />
        <div
          className={`absolute left-1/2 top-2 h-9 w-9 -translate-x-1/2 rounded-full transition-all duration-300 ${
            on ? 'bg-amber-300 shadow-[0_0_32px_10px_rgba(252,211,77,0.65)]' : 'bg-neutral-300'
          }`}
        />
        <motion.button
          key={pull}
          type="button"
          aria-label="拉绳开关"
          onClick={() => {
            setOn((v) => !v);
            setPull((p) => p + 1);
          }}
          className="absolute right-1 top-2 flex cursor-pointer flex-col items-center outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          initial={{ y: 0 }}
          animate={{ y: [0, 26, 0] }}
          transition={{ duration: 0.45, times: [0, 0.35, 1], ease: 'easeOut' }}
        >
          <span className="h-16 w-0.5 bg-neutral-500" />
          <span className="h-4 w-3 rounded-full bg-neutral-700" />
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">下拉绳 26px · 灯{on ? '亮' : '灭'} · 绳索 450ms 回弹</p>
    </div>
  );
}
