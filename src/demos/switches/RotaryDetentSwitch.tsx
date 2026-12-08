import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 旋转档位开关：滚花旋钮在 OFF/ON 间转 90°，卡入档位时带约 6° 超调回弹，
 * 周围弧线 400ms 内填充四分之一圈。
 */
export default function RotaryDetentSwitch() {
  const [on, setOn] = useState(false);
  const C = 2 * Math.PI * 50;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 112 112" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="56" cy="56" r="50" fill="none" stroke="#e5e5e5" strokeWidth="6" />
          <circle
            cx="56" cy="56" r="50" fill="none" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={on ? C * 0.75 : C}
            style={{ transition: 'stroke-dashoffset 400ms cubic-bezier(.34,1.56,.64,1)' }}
          />
        </svg>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          onClick={() => setOn((v) => !v)}
          className="absolute inset-[14px] rounded-full bg-neutral-800 shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <motion.span
            className="absolute inset-0"
            animate={{ rotate: on ? 90 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          >
            <span className="absolute left-1/2 top-1.5 h-4 w-1 -translate-x-1/2 rounded-full bg-white" />
          </motion.span>
          <span className="absolute inset-0 grid place-items-center pt-4 text-[10px] font-bold text-white/70">
            {on ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>
      <p className="text-xs text-neutral-500">点击旋转 90° · 档位超调约 6° · 弧线 400ms 填充</p>
    </div>
  );
}
