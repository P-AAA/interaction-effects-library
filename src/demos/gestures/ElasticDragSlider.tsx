import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽弹性滑杆：拖动滑块，松手后按真实拖拽速度带入弹簧模拟，甩得越快超调越大
 */
export default function ElasticDragSlider() {
  const [value, setValue] = useState(45);
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div ref={trackRef} className="relative h-12 w-full max-w-xs rounded-full bg-neutral-100 ring-1 ring-neutral-200">
        <div
          className="absolute left-0 top-0 h-full rounded-full bg-sky-400"
          style={{ width: `${(value * 2.8 + 20) / 3.2}%` }}
        />
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 280 }}
          dragElastic={0.35}
          dragMomentum
          onDrag={(_e, info) => {
            const r = trackRef.current?.getBoundingClientRect();
            if (!r) return;
            const cx = info.point.x - r.left;
            setValue(Math.round(Math.min(100, Math.max(0, ((cx - 20) / (r.width - 40)) * 100))));
          }}
          whileDrag={{ scale: 1.15 }}
          className="absolute left-0 top-1/2 -mt-5 flex h-10 w-10 cursor-grab items-center justify-center rounded-full bg-sky-500 text-white shadow-lg active:cursor-grabbing"
        >
          <span className="text-xs font-bold">≡</span>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">拖动滑块 · 甩动松手带惯性超调 · 当前 {value}%</p>
    </div>
  );
}
