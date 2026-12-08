import { useState } from 'react';
import { motion } from 'framer-motion';
export default function RefreshSpinButton() {
  const [rot, setRot] = useState(0);
  const [n, setN] = useState(0);
  const go = () => { setRot((r) => r + 360); setN((v) => v + 1); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <motion.button type="button" onClick={go} whileTap={{ scale: 0.92 }} className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-xl text-neutral-700 shadow-sm">
          <motion.span animate={{ rotate: rot }} transition={{ duration: 0.6, ease: 'easeInOut' }} className="inline-block">↻</motion.span>
        </motion.button>
        <span className="text-sm text-neutral-600">已刷新 {n} 次</span>
      </div>
      <p className="text-xs text-neutral-500">每次点击图标顺时针转 360°，耗时 0.6s</p>
    </div>
  );
}
