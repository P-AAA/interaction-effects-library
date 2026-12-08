import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 开关列表
 * 设置列表每行带独立开关，切换时行背景轻微高亮，滑块弹簧滑动
 */
const ROWS = ['Wi-Fi', '蓝牙', '定位服务', '飞行模式'];

export default function ToggleList() {
  const [on, setOn] = useState<boolean[]>([true, false, true, false]);
  const toggle = (i: number) =>
    setOn((s) => s.map((v, j) => (j === i ? !v : v)));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-6">
      <div className="w-full max-w-[260px] overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200">
        {ROWS.map((label, i) => (
          <button
            key={label}
            type="button"
            role="switch"
            aria-checked={on[i]}
            onClick={() => toggle(i)}
            className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors duration-150 ${
              i > 0 ? 'border-t border-neutral-100' : ''
            } ${on[i] ? 'bg-sky-50/60' : 'bg-white'}`}
          >
            <span className="font-medium text-neutral-800">{label}</span>
            <span className={`relative h-6 w-11 rounded-full p-0.5 transition-colors duration-200 ${on[i] ? 'bg-sky-500' : 'bg-neutral-300'}`}>
              <motion.span
                className="block h-5 w-5 rounded-full bg-white shadow"
                animate={{ x: on[i] ? 20 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">已开启 {on.filter(Boolean).length} / {ROWS.length} 项 · 点击行切换</p>
    </div>
  );
}
