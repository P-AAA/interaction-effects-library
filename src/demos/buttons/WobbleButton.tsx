import { useState } from 'react';
import { motion } from 'framer-motion';
export default function WobbleButton() {
  const [k, setK] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" key={k} onClick={() => setK((v) => v + 1)} animate={k > 0 ? { rotate: [0, -7, 7, -4, 4, 0] } : {}} transition={{ duration: 0.5, ease: 'easeInOut' }} className="rounded-2xl bg-lime-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-lime-600/25">
        摇一摇我
      </motion.button>
      <p className="text-xs text-neutral-500">每次点击 0.5s 左右摇摆：-7°→7°→-4°→4°→0°</p>
    </div>
  );
}
