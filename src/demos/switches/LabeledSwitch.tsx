import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 带标签开关
 * 开关两侧带「关 / 开」文字标签，开启时标签高亮、滑块带 ✓ 标记
 */
export default function LabeledSwitch() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <motion.span
          className="text-sm font-medium"
          animate={{ color: on ? '#a3a3a3' : '#171717', scale: on ? 0.95 : 1 }}
        >
          关闭
        </motion.span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="自动续费开关"
          onClick={() => setOn((v) => !v)}
          className={`relative h-8 w-16 rounded-full p-1 transition-colors duration-200 ${
            on ? 'bg-emerald-500' : 'bg-neutral-300'
          }`}
        >
          <motion.span
            className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-bold text-emerald-600 shadow"
            animate={{ x: on ? 32 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            {on ? '✓' : ''}
          </motion.span>
        </button>
        <motion.span
          className="text-sm font-medium"
          animate={{ color: on ? '#059669' : '#a3a3a3', scale: on ? 1.05 : 0.95 }}
        >
          开启
        </motion.span>
      </div>
      <p className="text-xs text-neutral-500">自动续费{on ? '已开启' : '已关闭'} · 标签随状态高亮</p>
    </div>
  );
}
