import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拨盘单选器：五个档位排在顶部弧线上，点击后指针带机械超调摆向目标档位，
 * 像电风扇 / 烤箱上的旋钮。
 */
const OPTIONS = [
  { label: '关', angle: -90 },
  { label: '低', angle: -45 },
  { label: '中', angle: 0 },
  { label: '高', angle: 45 },
  { label: '最大', angle: 90 },
];

export default function DialRadioSelector() {
  const [idx, setIdx] = useState(2);
  const angle = OPTIONS[idx].angle;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-36 w-36">
        {OPTIONS.map((o, i) => {
          const x = 50 + 44 * Math.sin((o.angle * Math.PI) / 180);
          const y = 50 - 44 * Math.cos((o.angle * Math.PI) / 180);
          return (
            <button
              key={o.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-1.5 py-0.5 text-[10px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                i === idx ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-800'
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {o.label}
            </button>
          );
        })}
        <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-100 shadow-inner ring-1 ring-neutral-200">
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: angle }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
          >
            <span className="absolute left-1/2 top-1 h-5 w-1 -translate-x-1/2 rounded-full bg-sky-500" />
          </motion.div>
          <span className="absolute inset-0 grid place-items-center pt-3 text-xs font-bold text-neutral-700">
            {OPTIONS[idx].label}
          </span>
        </div>
      </div>
      <p className="text-xs text-neutral-500">点击档位 · 指针带超调摆向目标 · spring(260, 14)</p>
    </div>
  );
}
