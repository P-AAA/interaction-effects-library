import { useRef, useState } from 'react';

/**
 * 拖拽滑块验证码：把滑块拖到最右端验证，未拖满 300ms 弹簧回弹
 */
export default function DragSlideCaptcha() {
  const [x, setX] = useState(0);
  const [status, setStatus] = useState<'idle' | 'ok'>('idle');
  const [snapping, setSnapping] = useState(false);
  const start = useRef(0);
  const dragging = useRef(false);
  const MAX = 280;

  const onDown = (e: React.PointerEvent) => {
    if (status === 'ok') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    setSnapping(false);
    start.current = e.clientX - x;
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    setX(Math.max(0, Math.min(MAX, e.clientX - start.current)));
  };
  const onUp = () => {
    dragging.current = false;
    if (x >= MAX - 4) {
      setX(MAX);
      setStatus('ok');
    } else {
      setSnapping(true);
      setX(0);
    }
  };
  const reset = () => {
    setStatus('idle');
    setX(0);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-12 w-full max-w-xs overflow-hidden rounded-full bg-neutral-100 ring-1 ring-neutral-200">
        <div className={`absolute inset-y-0 left-0 ${status === 'ok' ? 'bg-emerald-400' : 'bg-sky-300'}`} style={{ width: x + 48, transition: snapping ? 'width 300ms cubic-bezier(.34,1.56,.64,1)' : 'none' }} />
        <span className="absolute inset-0 grid place-items-center text-xs font-medium text-neutral-500">
          {status === 'ok' ? '✓ 验证通过' : '向右拖动滑块完成验证'}
        </span>
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          className={`absolute top-1 z-10 flex h-10 w-10 cursor-grab touch-none items-center justify-center rounded-full text-white shadow-lg active:cursor-grabbing ${status === 'ok' ? 'bg-emerald-500' : 'bg-sky-500'}`}
          style={{ left: x, transition: snapping ? 'left 300ms cubic-bezier(.34,1.56,.64,1)' : 'none' }}
        >
          {status === 'ok' ? '✓' : '→'}
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        {status === 'ok' ? (
          <button onClick={reset} className="text-sky-600 underline">重新验证</button>
        ) : (
          '拖到最右端验证 · 未拖满 300ms 弹簧回弹'
        )}
      </p>
    </div>
  );
}
