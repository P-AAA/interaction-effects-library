import { useState } from 'react';
import { motion } from 'framer-motion';
export default function SendFlyButton() {
  const [sent, setSent] = useState(false);
  const go = () => { if (sent) return; setSent(true); window.setTimeout(() => setSent(false), 1400); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onClick={go} whileTap={{ scale: 0.96 }} className="flex items-center gap-2 overflow-hidden rounded-2xl bg-sky-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25">
        <motion.span animate={sent ? { x: 72, y: -36, opacity: 0, rotate: 12 } : { x: 0, y: 0, opacity: 1, rotate: 0 }} transition={{ duration: 0.55, ease: 'easeIn' }} className="inline-block text-base">✈</motion.span>
        <span>{sent ? '已发送 ✓' : '发送消息'}</span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击纸飞机 0.55s 向右上方飞出，文案变已发送</p>
    </div>
  );
}
