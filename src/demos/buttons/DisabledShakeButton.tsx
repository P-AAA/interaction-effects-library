import { useState } from 'react';
import { motion } from 'framer-motion';
export default function DisabledShakeButton() {
  const [k, setK] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" key={k} onClick={() => setK((v) => v + 1)} animate={k > 0 ? { x: [0, -9, 9, -6, 6, 0] } : {}} transition={{ duration: 0.4 }} className="cursor-not-allowed rounded-2xl bg-neutral-200 px-8 py-3.5 text-sm font-semibold text-neutral-400">
        提交（未填完）
      </motion.button>
      <p className="text-xs text-neutral-500">禁用的按钮被点时 0.4s 左右抖动，提示不可用</p>
    </div>
  );
}
