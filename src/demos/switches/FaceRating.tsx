import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 表情评分
 * 五个文字表情从沮丧到开心横向排列，点击后选中表情放大 1.3 倍并上浮
 */
const FACES = [
  { label: '很差', face: '(>_<)', color: '#ef4444' },
  { label: '较差', face: '(¬_¬)', color: '#f97316' },
  { label: '一般', face: '(-_-)', color: '#eab308' },
  { label: '不错', face: '(^_^)', color: '#22c55e' },
  { label: '极佳', face: '(≧▽≦)', color: '#0ea5e9' },
];

export default function FaceRating() {
  const [sel, setSel] = useState(3);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex gap-1">
        {FACES.map((f, i) => (
          <motion.button
            key={f.label}
            type="button"
            aria-label={f.label}
            onClick={() => setSel(i)}
            whileTap={{ scale: 0.85 }}
            animate={{ scale: sel === i ? 1.25 : 1, y: sel === i ? -4 : 0, opacity: sel === i ? 1 : 0.55 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[11px] font-bold shadow-sm ring-1 ring-neutral-200"
            style={{ color: f.color }}
          >
            {f.face}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">当前感受：{FACES[sel].label} · 点击表情评分</p>
    </div>
  );
}
