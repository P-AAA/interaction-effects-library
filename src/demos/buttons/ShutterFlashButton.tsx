import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 快门闪光按钮
 * 点击快门圈 0.35s 收拢再张开，白光闪 0.4s
 */
export default function ShutterFlashButton() {
  const [shot, setShot] = useState(0);
  const [count, setCount] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative">
        <motion.button
          type="button"
          onClick={() => {
            setShot((s) => s + 1);
            setCount((c) => c + 1);
          }}
          whileTap={{ scale: 0.92 }}
          className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-neutral-900 text-white shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          aria-label="拍照"
        >
          <motion.span
            key={shot}
            className="absolute inset-2 rounded-full border-4 border-white/80"
            initial={false}
            animate={shot > 0 ? { scale: [1, 0.15, 1] } : { scale: 1 }}
            transition={{ duration: 0.7, times: [0, 0.5, 1] }}
          />
          <span className="relative z-10 text-xl">◉</span>
        </motion.button>
        {shot > 0 && (
          <motion.span
            key={'flash' + shot}
            className="pointer-events-none absolute inset-0 rounded-full bg-white"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        )}
      </div>
      <p className="text-xs text-neutral-500">点击快门 0.35s 收拢再张开，白光闪 0.4s · 已拍 {count} 张</p>
    </div>
  );
}
