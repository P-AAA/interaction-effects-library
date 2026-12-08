import { useRef, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';

/**
 * 卡片拖拽吸附
 * 横向拖动卡片，松手时它自动吸附到最近的槽位，吸附动画用 spring(300, 25)
 */
const SLOTS = [0, 96, 192];

export default function CardDragSnap() {
  const trackRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const [slot, setSlot] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={trackRef} className="relative h-28 w-72 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-3">
        {SLOTS.map((x, i) => (
          <div
            key={i}
            style={{ left: 12 + x }}
            className={'absolute top-3 h-[88px] w-[68px] rounded-xl border-2 border-dashed transition-colors duration-200 ' + (slot === i ? 'border-sky-400 bg-sky-50' : 'border-neutral-300 bg-white')}
          />
        ))}
        <motion.div
          drag="x"
          dragConstraints={trackRef}
          dragElastic={0.15}
          animate={controls}
          onDragEnd={(_, info) => {
            const current = SLOTS[slot] + info.offset.x;
            let nearest = 0;
            let best = Infinity;
            SLOTS.forEach((x, i) => {
              const d = Math.abs(current - x);
              if (d < best) {
                best = d;
                nearest = i;
              }
            });
            setSlot(nearest);
            void controls.start({ x: SLOTS[nearest], transition: { type: 'spring', stiffness: 300, damping: 25 } });
          }}
          whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
          className="absolute left-3 top-3 grid h-[88px] w-[68px] cursor-grab place-items-center rounded-xl bg-sky-500 text-2xl text-white shadow-lg"
        >
          ▦
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">已吸附到槽位 {slot + 1} / 3 · 拖动后松手自动吸附</p>
    </div>
  );
}
