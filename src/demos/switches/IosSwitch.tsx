import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * iOS 风格开关
 * 点击切换，滑块弹簧滑动 24px，轨道 200ms 内由灰变绿
 */
export default function IosSwitch() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Wi-Fi 开关"
        onClick={() => setOn(!on)}
        className="relative h-8 w-14 rounded-full p-0.5 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-500"
        style={{ background: on ? '#34c759' : '#e5e5ea' }}
      >
        <motion.span
          className="block h-7 w-7 rounded-full bg-white shadow-md"
          animate={{ x: on ? 24 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        />
      </button>
      <p className="text-xs text-neutral-500">
        Wi-Fi {on ? '已开启' : '已关闭'} · 滑块滑动 24px，轨道 200ms 变色
      </p>
    </div>
  );
}
