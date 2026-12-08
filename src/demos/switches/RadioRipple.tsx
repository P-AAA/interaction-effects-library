import { useState } from 'react';
import { motion } from 'framer-motion';

const OPTIONS = ['标准配送', '次日达', '门店自提'];

/**
 * 单选波纹
 * 点击选项，波纹环从圆点处扩散淡出，同时圆心填充
 */
export default function RadioRipple() {
  const [selected, setSelected] = useState(0);
  const [pulse, setPulse] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      {OPTIONS.map((label, i) => (
        <button
          key={label}
          type="button"
          onClick={() => {
            setSelected(i);
            setPulse((p) => p + 1);
          }}
          className="relative flex w-56 items-center gap-3 overflow-hidden rounded-xl border px-4 py-3 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          style={{
            borderColor: selected === i ? '#0ea5e9' : '#e5e5e5',
            background: selected === i ? '#f0f9ff' : '#ffffff',
          }}
        >
          {selected === i && (
            <motion.span
              key={'ripple-' + i + '-' + pulse}
              className="pointer-events-none absolute left-4 top-1/2 -ml-5 -mt-5 h-10 w-10 rounded-full border-2 border-sky-400"
              initial={{ scale: 0.2, opacity: 0.7 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          )}
          <span
            className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2"
            style={{ borderColor: selected === i ? '#0ea5e9' : '#d4d4d4' }}
          >
            <motion.span
              className="h-2.5 w-2.5 rounded-full bg-sky-500"
              initial={false}
              animate={{ scale: selected === i ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            />
          </span>
          <span className="relative font-medium text-neutral-700">{label}</span>
        </button>
      ))}
      <p className="text-xs text-neutral-500">
        已选：{OPTIONS[selected]} · 点击触发波纹扩散 0.5s
      </p>
    </div>
  );
}
