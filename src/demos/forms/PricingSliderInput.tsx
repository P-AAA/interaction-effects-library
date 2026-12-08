import { useState } from 'react';
import { motion } from 'framer-motion';

const PRICE_PER_SEAT = 12;
const TIERS = [
  { max: 25, label: '小团队' },
  { max: 50, label: '成长版' },
  { max: 75, label: '业务版' },
  { max: 100, label: '企业版' },
];

/**
 * 定价滑块输入框
 * 拖动人数滑块，总价实时滚动累加，松手吸附到最近档位
 */
export default function PricingSliderInput() {
  const [seats, setSeats] = useState(20);
  const price = seats * PRICE_PER_SEAT;
  const tier = TIERS.find((t) => seats <= t.max) ?? TIERS[TIERS.length - 1];

  function snap() {
    const snapPoints = [10, 25, 50, 75, 100];
    const nearest = snapPoints.reduce((best, p) => (Math.abs(p - seats) < Math.abs(best - seats) ? p : best));
    if (Math.abs(nearest - seats) <= 4) setSeats(nearest);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="text-center">
        <motion.span
          key={price}
          initial={{ y: 8, opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="text-3xl font-bold tabular-nums text-neutral-900"
        >
          ¥{price}
        </motion.span>
        <span className="ml-1 text-xs text-neutral-400">/ 月 · {seats} 人 × ¥{PRICE_PER_SEAT}</span>
      </div>
      <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">{tier.label}</span>
      <div className="flex w-full max-w-xs items-center gap-3">
        <input
          type="range"
          min={1}
          max={100}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          onPointerUp={snap}
          onKeyUp={snap}
          aria-label="团队人数"
          className="h-2 w-full cursor-pointer accent-sky-500"
        />
      </div>
      <p className="text-xs text-neutral-500">拖动滑块改人数 · 总价随拖动实时滚动，松手 4 人内吸附到 10/25/50/75/100 档</p>
    </div>
  );
}
