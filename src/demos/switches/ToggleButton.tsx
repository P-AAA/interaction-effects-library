import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 切换按钮
 * 单个按钮在两种状态间切换，开启时背景变蓝、图标旋转 90°、文字由「开启」变为「已开启」
 */
export default function ToggleButton() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        aria-pressed={on}
        onClick={() => setOn((v) => !v)}
        whileTap={{ scale: 0.93 }}
        animate={{ backgroundColor: on ? '#0ea5e9' : '#e5e5e5' }}
        transition={{ duration: 0.2 }}
        className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm"
      >
        <motion.span
          animate={{ rotate: on ? 90 : 0, color: on ? '#fff' : '#525252' }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="text-base"
        >
          ✦
        </motion.span>
        <span style={{ color: on ? '#fff' : '#525252' }}>{on ? '已开启' : '开启特效'}</span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击切换状态 · 图标旋转 90° · 颜色 200ms 过渡</p>
    </div>
  );
}
