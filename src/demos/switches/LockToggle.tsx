import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 锁定开关
 * 点击后锁头图标旋转 90° 开锁，锁梁弹起，背景由灰变绿，状态文字同步切换
 */
export default function LockToggle() {
  const [locked, setLocked] = useState(true);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        role="switch"
        aria-checked={!locked}
        aria-label="锁定开关"
        onClick={() => setLocked((v) => !v)}
        whileTap={{ scale: 0.92 }}
        animate={{ backgroundColor: locked ? '#e5e5e5' : '#22c55e' }}
        transition={{ duration: 0.25 }}
        className="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-3xl shadow-md"
      >
        <motion.span
          className="text-3xl text-white"
          animate={{ rotate: locked ? 0 : 90, y: locked ? 0 : -2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          {locked ? '⚿' : '⚿'}
        </motion.span>
        <span className="text-xs font-bold text-white">{locked ? '已锁定' : '已解锁'}</span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击切换锁定 · 锁头旋转 90° · 背景 250ms 变色</p>
    </div>
  );
}
