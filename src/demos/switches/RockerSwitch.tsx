import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 翘板开关：像墙面 I/O 翘板一样，整块面板绕横轴倾斜 14°，
 * 按下时带弹簧咔哒感。
 */
export default function RockerSwitch() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className="grid h-28 w-16 place-items-center rounded-2xl bg-neutral-300 p-1.5 shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        style={{ perspective: 400 }}
      >
        <motion.span
          className={`relative h-full w-full rounded-xl shadow-lg ${on ? 'bg-emerald-500' : 'bg-neutral-100'}`}
          animate={{ rotateX: on ? 14 : -14 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          style={{ transformPerspective: 400 }}
        >
          <span className="absolute left-1/2 top-2 -translate-x-1/2 text-[10px] font-bold text-white/90">I</span>
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-neutral-400">O</span>
        </motion.span>
      </button>
      <p className="text-xs text-neutral-500">{on ? '已开启' : '已关闭'} · 翘板倾斜 14° · spring(400, 20)</p>
    </div>
  );
}
