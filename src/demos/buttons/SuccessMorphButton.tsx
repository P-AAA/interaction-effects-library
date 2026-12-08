import { useState } from 'react';
import { motion } from 'framer-motion';
export default function SuccessMorphButton() {
  const [done, setDone] = useState(false);
  const go = () => { if (done) return; setDone(true); window.setTimeout(() => setDone(false), 1600); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onClick={go} animate={{ width: done ? 56 : 168, backgroundColor: done ? '#16a34a' : '#2563eb' }} transition={{ duration: 0.35, ease: 'easeInOut' }} className="flex h-12 items-center justify-center overflow-hidden rounded-full text-sm font-semibold text-white shadow-lg">
        {done ? <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-lg">✓</motion.span> : <span>提交订单</span>}
      </motion.button>
      <p className="text-xs text-neutral-500">点击 0.35s 从 168px 宽按钮缩成 56px 圆形并变绿打勾</p>
    </div>
  );
}
