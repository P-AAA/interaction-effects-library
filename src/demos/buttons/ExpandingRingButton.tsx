import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 扩散圆环按钮
 * 点击圆环 0.8s 从按钮边缘扩到 2.3 倍淡出，可连点叠加
 */
export default function ExpandingRingButton() {
  const [rings, setRings] = useState<number[]>([]);
  const idRef = useRef(0);
  const ping = () => {
    const id = ++idRef.current;
    setRings((r) => [...r, id]);
    window.setTimeout(() => setRings((r) => r.filter((x) => x !== id)), 900);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={ping}
        whileTap={{ scale: 0.93 }}
        className="relative rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/30 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        点击发圆环
        {rings.map((id, i) => (
          <motion.span
            key={id}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-sky-500"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.15 }}
          />
        ))}
      </motion.button>
      <p className="text-xs text-neutral-500">点击圆环 0.8s 从按钮边缘扩到 2.3 倍淡出，可连点叠加</p>
    </div>
  );
}
