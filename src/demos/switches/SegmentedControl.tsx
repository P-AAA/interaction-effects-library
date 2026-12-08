import { useState } from 'react';
import { motion } from 'framer-motion';

const OPTIONS = [
  { label: '日', icon: '☀' },
  { label: '周', icon: '◷' },
  { label: '月', icon: '☾' },
  { label: '年', icon: '✦' },
];

/**
 * 分段控制器
 * 点击选项，白色滑块指示器在灰色底座内滑动，文字颜色同步反转
 */
export default function SegmentedControl() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex rounded-xl bg-neutral-200/90 p-1 shadow-inner">
        {OPTIONS.map((opt, i) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setActive(i)}
            className="relative flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {active === i && (
              <motion.span
                layoutId="segmented-control-indicator"
                className="absolute inset-0 rounded-lg bg-white shadow"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative text-base leading-none">{opt.icon}</span>
            <span
              className={'relative ' + (active === i ? 'text-neutral-900' : 'text-neutral-500')}
            >
              {opt.label}
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        当前视图：按{OPTIONS[active].label}查看 · 滑块指示器弹簧滑动
      </p>
    </div>
  );
}
