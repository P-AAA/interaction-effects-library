import { useState } from 'react';
import { motion } from 'framer-motion';
export default function KeyboardKeyButton() {
  const [n, setN] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <motion.button type="button" onClick={() => setN((v) => v + 1)} whileTap={{ y: 3, boxShadow: '0 1px 0 rgba(0,0,0,0.3)' }} transition={{ duration: 0.08 }} className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-300 bg-white text-lg font-bold text-neutral-800 shadow-[0_4px_0_rgba(0,0,0,0.3)]">
          A
        </motion.button>
        <span className="text-sm text-neutral-600">按了 {n} 次</span>
      </div>
      <p className="text-xs text-neutral-500">像真实键盘键帽：按压 0.08s 下沉 3px</p>
    </div>
  );
}
