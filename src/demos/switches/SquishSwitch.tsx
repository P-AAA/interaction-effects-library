import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 挤压开关：滑块随行进速度拉伸，行进中 scaleX 到 1.35、scaleY 压到 0.8，
 * 到达终点 320ms 内挤压回弹成圆形。
 */
export default function SquishSwitch() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={`relative h-9 w-16 rounded-full p-1 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          on ? 'bg-sky-500' : 'bg-neutral-300'
        }`}
      >
        <motion.span
          className="block h-7 w-7 rounded-full bg-white shadow"
          animate={{ x: on ? 28 : 0, scaleX: [1, 1.35, 1], scaleY: [1, 0.8, 1] }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        />
      </button>
      <p className="text-xs text-neutral-500">滑块行进中拉长 1.35 倍、压扁 0.8 · 320ms 回弹</p>
    </div>
  );
}
