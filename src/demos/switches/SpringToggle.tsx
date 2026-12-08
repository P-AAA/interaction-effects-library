import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 弹性开关
 * 滑块 220ms 内滑动 28px，终点 spring(stiffness:500, damping:28) 回弹约 2px
 * 轨道色 200ms 内从 #d4d4d8 过渡到 #22c55e
 */
export default function SpringToggle() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={`relative h-8 w-[60px] rounded-full p-1 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          on ? 'bg-green-500' : 'bg-neutral-300'
        }`}
      >
        <motion.span
          className="block h-6 w-6 rounded-full bg-white shadow"
          animate={{ x: on ? 28 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        />
      </button>
      <p className="text-xs text-neutral-500">
        {on ? '已开启' : '已关闭'} · 滑块 28px · 弹簧回弹约 2px
      </p>
    </div>
  );
}
