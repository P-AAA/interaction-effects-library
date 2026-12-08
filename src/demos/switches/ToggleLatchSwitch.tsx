import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 安全盖锁扣开关：红色安全盖先绕顶部翻开 105°，拨动杠杆后 280ms 内合盖，
 * 像设备上的防误触布防开关。
 */
export default function ToggleLatchSwitch() {
  const [coverOpen, setCoverOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const toggleLever = () => {
    setArmed((v) => !v);
    window.setTimeout(() => setCoverOpen(false), 280);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-32 w-24 rounded-xl bg-neutral-800 p-2 shadow-lg" style={{ perspective: 500 }}>
        <motion.button
          type="button"
          aria-label="安全盖"
          onClick={() => setCoverOpen((v) => !v)}
          className="absolute inset-x-2 top-2 z-10 h-16 origin-top rounded-lg bg-red-500/90 shadow outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          animate={{ rotateX: coverOpen ? -105 : 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <span className="text-[10px] font-bold text-white">安全盖</span>
        </motion.button>
        <button
          type="button"
          onClick={toggleLever}
          disabled={!coverOpen}
          className="absolute inset-x-2 bottom-2 top-[4.5rem] rounded-lg bg-neutral-200 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-60"
        >
          <motion.span
            className="mx-auto block h-10 w-3 rounded-full bg-neutral-700"
            animate={{ rotate: armed ? 28 : -28 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          />
          <span className="text-[10px] font-medium text-neutral-600">{armed ? '已布防' : '未布防'}</span>
        </button>
      </div>
      <p className="text-xs text-neutral-500">先掀盖 105° 再拨杆 · 合盖 280ms · 杠杆 spring(500, 18)</p>
    </div>
  );
}
