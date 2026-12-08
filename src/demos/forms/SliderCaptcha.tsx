import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 滑块验证码
 * 按住滑块拖到最右端验证通过，未到终点松开则以弹簧回弹到起点
 */
const TRACK = 272;
const THUMB = 40;
const MAX_X = TRACK - THUMB;

export default function SliderCaptcha() {
  const [x, setX] = useState(0);
  const [done, setDone] = useState(false);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const startPos = useRef(0);

  const onMove = (clientX: number) => {
    const next = Math.min(MAX_X, Math.max(0, startPos.current + clientX - startX.current));
    setX(next);
    if (next >= MAX_X - 4) setDone(true);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div
          className={
            'relative h-12 overflow-hidden rounded-full border select-none ' +
            (done ? 'border-green-400 bg-green-50' : 'border-neutral-300 bg-neutral-100')
          }
          onPointerMove={(e) => dragging && onMove(e.clientX)}
          onPointerUp={() => {
            setDragging(false);
            if (!done) setX(0);
          }}
          onPointerLeave={() => {
            if (dragging) {
              setDragging(false);
              if (!done) setX(0);
            }
          }}
        >
          <div className="absolute inset-y-0 left-0 bg-sky-200/70 transition-all" style={{ width: x + THUMB / 2 }} />
          <span className="absolute inset-0 flex items-center justify-center text-xs text-neutral-500">
            {done ? '✓ 验证通过' : '按住滑块，拖到最右边'}
          </span>
          <motion.div
            animate={{ x }}
            transition={dragging ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 28 }}
            onPointerDown={(e) => {
              if (done) return;
              setDragging(true);
              startX.current = e.clientX;
              startPos.current = x;
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
            }}
            className={
              'absolute left-0 top-1 flex h-10 w-10 cursor-grab touch-none items-center justify-center rounded-full text-base text-white shadow active:cursor-grabbing ' +
              (done ? 'bg-green-500' : 'bg-sky-500')
            }
          >
            {done ? '✓' : '›'}
          </motion.div>
        </div>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setX(0);
          }}
          className="mt-3 w-full rounded-full border border-neutral-300 bg-white py-2 text-xs text-neutral-600 transition hover:bg-neutral-50 active:scale-95"
        >
          重置验证
        </button>
      </div>
      <p className="text-xs text-neutral-500">
        {done ? '已通过，可继续下一步' : '拖动进度：' + Math.round((x / MAX_X) * 100) + '%'}
      </p>
    </div>
  );
}
