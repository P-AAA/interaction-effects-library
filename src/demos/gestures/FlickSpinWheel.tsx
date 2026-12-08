import { useState } from 'react';
import { motion, animate } from 'framer-motion';

const SEGMENTS = ['谢谢参与', '一等奖', '二等奖', '三等奖', '谢谢参与', '幸运奖', '二等奖', '三等奖'];
const COLORS = ['#f59e0b', '#f43f5e', '#8b5cf6', '#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6', '#0ea5e9'];

/**
 * 甩动转盘：拖动旋转后松手，惯性转动并吸附到最近扇区
 */
export default function FlickSpinWheel() {
  const [angle, setAngle] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);

  const onEnd = (_e: unknown, info: { velocity: { x: number } }) => {
    const v = info.velocity.x;
    setSpinning(true);
    setResult(null);
    const target = angle + v * 0.45;
    const snapped = Math.round(target / 45) * 45;
    const controls = animate(angle, snapped, {
      duration: 0.9,
      ease: [0.15, 0.85, 0.35, 1],
      onUpdate: (val) => setAngle(val),
      onComplete: () => {
        setSpinning(false);
        const idx = ((Math.round(snapped / 45) % 8) + 8) % 8;
        setResult(SEGMENTS[(8 - idx) % 8]);
      },
    });
    return controls;
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-44 w-44">
        <span className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 text-lg text-neutral-900">▼</span>
        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0}
          dragMomentum={false}
          onDrag={(_e, info) => setAngle((a) => a + info.delta.x * 0.8)}
          onDragEnd={onEnd}
          style={{ rotate: angle }}
          className="relative h-44 w-44 cursor-grab overflow-hidden rounded-full shadow-lg ring-4 ring-white active:cursor-grabbing"
        >
          {SEGMENTS.map((_s, i) => (
            <div
              key={i}
              className="absolute inset-0"
              style={{
                background: `conic-gradient(from ${i * 45}deg, ${COLORS[i]} 0deg 45deg, transparent 45deg)`,
              }}
            />
          ))}
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-[10px] font-bold text-neutral-700 shadow">
              转盘
            </div>
          </div>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        {spinning ? '转动中…' : result ? `结果：${result}` : '横向拖动转盘后松手，惯性转动并停在扇区'}
      </p>
    </div>
  );
}
