import { useState } from 'react';
import { motion } from 'framer-motion';
export default function ElasticStretchButton() {
  const [k, setK] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" key={k} onClick={() => setK((v) => v + 1)} animate={k > 0 ? { scaleX: [1, 1.35, 0.92, 1.05, 1], scaleY: [1, 0.72, 1.12, 0.96, 1] } : {}} transition={{ duration: 0.6, ease: 'easeOut' }} className="rounded-2xl bg-fuchsia-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-600/25">
        拉伸一下
      </motion.button>
      <p className="text-xs text-neutral-500">点击 0.6s 横向拉长 1.35 倍、纵向压扁 0.72 再回弹</p>
    </div>
  );
}
