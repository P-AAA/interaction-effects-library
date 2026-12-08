import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 模式切换器
 * 静音 / 震动 / 响铃三档循环切换，图标与文案同步旋转淡入，下方状态条变色
 */
const MODES = [
  { id: 'silent', label: '静音', icon: '✕', color: '#a3a3a3' },
  { id: 'vibrate', label: '震动', icon: '≋', color: '#f59e0b' },
  { id: 'ring', label: '响铃', icon: '♪', color: '#0ea5e9' },
];

export default function ModeSwitcher() {
  const [i, setI] = useState(2);
  const mode = MODES[i];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={() => setI((v) => (v + 1) % MODES.length)}
        whileTap={{ scale: 0.94 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-neutral-200"
      >
        <motion.span
          key={mode.id}
          className="text-3xl"
          style={{ color: mode.color }}
          initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          {mode.icon}
        </motion.span>
      </motion.button>
      <motion.p
        key={mode.id}
        className="text-sm font-semibold"
        style={{ color: mode.color }}
        initial={{ y: 6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.18 }}
      >
        {mode.label}模式
      </motion.p>
      <div className="flex gap-1">
        {MODES.map((m, j) => (
          <span
            key={m.id}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{ width: j === i ? 20 : 8, background: j === i ? m.color : '#d4d4d4' }}
          />
        ))}
      </div>
      <p className="text-xs text-neutral-500">点击循环切换 · 图标旋转淡入 · 状态条同步变色</p>
    </div>
  );
}
