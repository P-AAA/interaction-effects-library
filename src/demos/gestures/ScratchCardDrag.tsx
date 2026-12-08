import { useEffect, useRef, useState } from 'react';

/**
 * 拖拽刮刮卡：手指在画布上刮开银色涂层，刮开 45% 揭晓奖品
 */
export default function ScratchCardDrag() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#a8a29e';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#d6d3d1';
    ctx.font = 'bold 15px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('刮一刮', c.width / 2, c.height / 2 + 5);
  }, []);

  const erase = (e: React.PointerEvent) => {
    const c = canvasRef.current;
    if (!c) return;
    const rect = c.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * c.width;
    const y = ((e.clientY - rect.top) / rect.height) * c.height;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(x, y);
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.stroke();
    last.current = { x, y };
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 400) if (data[i] === 0) clear++;
    const pct = Math.round((clear / (data.length / 400)) * 100);
    setProgress(pct);
    if (pct >= 45) setRevealed(true);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-40 w-full max-w-xs overflow-hidden rounded-2xl bg-amber-100 ring-1 ring-amber-200">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl">🎁</span>
          <span className="mt-1 text-sm font-bold text-amber-800">{revealed ? '恭喜中奖：88 元红包' : '刮开查看奖品'}</span>
        </div>
        <canvas
          ref={canvasRef}
          width={320}
          height={160}
          className="absolute inset-0 h-full w-full touch-none"
          style={{ opacity: revealed ? 0 : 1, transition: 'opacity 400ms ease', pointerEvents: revealed ? 'none' : 'auto' }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drawing.current = true;
            const rect = e.currentTarget.getBoundingClientRect();
            last.current = { x: ((e.clientX - rect.left) / rect.width) * 320, y: ((e.clientY - rect.top) / rect.height) * 160 };
          }}
          onPointerMove={(e) => {
            if (drawing.current) erase(e);
          }}
          onPointerUp={() => {
            drawing.current = false;
          }}
        />
      </div>
      <p className="text-xs text-neutral-500">拖动手指刮开涂层 · 已刮开 {progress}% · 满 45% 揭晓</p>
    </div>
  );
}
