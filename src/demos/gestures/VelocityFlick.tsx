import { useState } from 'react';
import { motion } from 'framer-motion';

const CARDS = [1, 2, 3, 4, 5, 6];

/**
 * 惯性甩动：快速横向甩动卡片带，松手后靠惯性继续滑动并摩擦减速
 */
export default function VelocityFlick() {
  const [velocity, setVelocity] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="w-full max-w-xs overflow-hidden rounded-2xl ring-1 ring-neutral-200">
        <motion.div
          drag="x"
          dragConstraints={{ left: -320, right: 0 }}
          dragElastic={0.06}
          dragMomentum
          onDrag={(_e, info) => setVelocity(Math.round(info.velocity.x))}
          onDragEnd={(_e, info) => setVelocity(Math.round(info.velocity.x))}
          className="flex cursor-grab gap-2 p-2 active:cursor-grabbing"
        >
          {CARDS.map((n) => (
            <div
              key={n}
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xl font-bold text-white"
            >
              {n}
            </div>
          ))}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        横向速度 {velocity} px/s · 快速甩动后松手，靠惯性继续滑动并减速
      </p>
    </div>
  );
}
