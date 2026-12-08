import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const DURATION = 96;

/**
 * 拖拽时间轴：拖动播放头 scrub 进度，播放时 100ms 步进
 */
export default function DragTimelineScrub() {
  const [time, setTime] = useState(24);
  const [playing, setPlaying] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setTime((v) => {
        if (v >= DURATION) { setPlaying(false); return DURATION; }
        return +(v + 0.1).toFixed(1);
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing]);

  const fromEvent = (clientX: number) => {
    const r = barRef.current?.getBoundingClientRect();
    if (!r) return;
    setTime(Math.round(((clientX - r.left) / r.width) * DURATION * 10) / 10);
  };
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="grid h-32 w-full max-w-xs place-items-center rounded-2xl bg-neutral-900 text-white ring-1 ring-neutral-200">
        <button type="button" onClick={() => setPlaying((p) => !p)} className="grid h-12 w-12 place-items-center rounded-full bg-white text-lg text-neutral-900">
          {playing ? '❚❚' : '▶'}
        </button>
      </div>
      <div
        ref={barRef}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromEvent(e.clientX);
        }}
        onPointerMove={(e) => { if (dragging.current) fromEvent(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        className="relative h-6 w-full max-w-xs cursor-pointer touch-none"
      >
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-neutral-200" />
        <div className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-rose-500" style={{ width: `${(time / DURATION) * 100}%` }} />
        <motion.div
          animate={{ left: `${(time / DURATION) * 100}%` }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 shadow ring-2 ring-white"
        />
      </div>
      <p className="text-xs text-neutral-500">
        {fmt(time)} / {fmt(DURATION)} · 拖动播放头 scrub · {playing ? '播放中' : '已暂停'}
      </p>
    </div>
  );
}
