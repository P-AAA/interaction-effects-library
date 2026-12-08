import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 甩动切换：快速甩动滑块，速度 >400px/s 或位移 >24px 即切换开关
 */
export default function FlickSwitch() {
  const [on, setOn] = useState(false);
  const [lastV, setLastV] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        className={`relative h-12 w-64 overflow-hidden rounded-full shadow-inner transition-colors duration-200 ${
          on ? 'bg-emerald-500' : 'bg-neutral-300'
        }`}
      >
        <span className="absolute inset-y-0 left-4 flex items-center text-xs font-semibold text-white/90">
          {on ? '已开启' : '向右甩动开启'}
        </span>
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 208 }}
          dragElastic={0.05}
          dragMomentum={false}
          animate={{ x: on ? 208 : 0 }}
          onDrag={(_e, info) => setLastV(Math.round(info.velocity.x))}
          onDragEnd={(_e, info) => {
            const flick = Math.abs(info.velocity.x) > 400;
            const far = info.offset.x > 24 || info.offset.x < -24;
            if (flick || far) setOn((v) => !v);
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          whileDrag={{ scale: 1.12 }}
          className="relative z-10 grid h-10 w-12 cursor-grab place-items-center rounded-full bg-white text-sm font-bold text-neutral-700 shadow-md active:cursor-grabbing"
          style={{ marginTop: 4, marginLeft: 4 }}
        >
          ⇄
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        状态：{on ? '开' : '关'} · 上次甩动速度 {lastV} px/s · 快速甩动或拖过一半切换
      </p>
    </div>
  );
}
