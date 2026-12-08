import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const BAR_FACTORS = [0.5, 0.9, 0.7, 1, 0.6, 0.85, 0.75, 0.95, 0.55, 0.8, 0.65, 1];

/**
 * 音量滑块
 * 拖动调音量，12 根波形柱高度随音量同步起伏；点击喇叭静音/恢复
 */
export default function VolumeSlider() {
  const [volume, setVolume] = useState(60);
  const [muted, setMuted] = useState(false);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const shown = muted ? 0 : volume;

  const update = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = Math.max(0, Math.min(100, Math.round(((clientX - r.left) / r.width) * 100)));
    setVolume(v);
    if (v > 0) setMuted(false);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-8">
      <div className="flex h-10 items-end gap-1">
        {BAR_FACTORS.map((f, i) => (
          <motion.span
            key={i}
            className="w-1.5 rounded-full bg-sky-500"
            animate={{ height: 4 + (shown / 100) * 32 * f }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          />
        ))}
      </div>
      <div className="flex w-full max-w-xs items-center gap-3">
        <button
          type="button"
          aria-label={muted ? '取消静音' : '静音'}
          onClick={() => setMuted(!muted)}
          className="shrink-0 rounded-lg px-2 py-1 text-xl leading-none text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {muted || volume === 0 ? '✕' : '♪'}
        </button>
        <div
          ref={trackRef}
          role="slider"
          aria-valuenow={shown}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="音量"
          tabIndex={0}
          className="relative h-2.5 flex-1 cursor-pointer touch-none rounded-full bg-neutral-200 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            update(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) update(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
        >
          <div className="absolute inset-y-0 left-0 rounded-full bg-sky-500" style={{ width: shown + '%' }} />
          <motion.div
            className="absolute -ml-2.5 -mt-1.5 left-0 top-0 h-5 w-5 rounded-full bg-white shadow-md ring-1 ring-neutral-200"
            style={{ left: shown + '%' }}
            animate={{ scale: dragging ? 1.3 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          />
        </div>
        <span className="w-10 shrink-0 text-right text-xs font-medium text-neutral-600">{shown}%</span>
      </div>
      <p className="text-xs text-neutral-500">{muted ? '已静音，点击喇叭恢复' : '拖动调音量 · 波形柱随音量起伏'}</p>
    </div>
  );
}
