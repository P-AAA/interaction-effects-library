import { useRef, useState } from 'react';

/**
 * 拖拽连线配对：从左侧圆点拖出连线，松手连到正确的右侧圆点得分
 */
export default function DragConnectDots() {
  const left = [
    { id: 'sun', label: '☀️', color: 'bg-amber-400' },
    { id: 'moon', label: '🌙', color: 'bg-indigo-400' },
    { id: 'star', label: '⭐', color: 'bg-rose-400' },
  ];
  const right = [
    { id: 'star', label: '星星', color: 'bg-rose-400' },
    { id: 'sun', label: '太阳', color: 'bg-amber-400' },
    { id: 'moon', label: '月亮', color: 'bg-indigo-400' },
  ];
  const boxRef = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState('');
  const from = useRef<{ id: string; x: number; y: number } | null>(null);

  const posOf = (e: React.PointerEvent | PointerEvent) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return { x: 0, y: 0 };
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const startLine = (e: React.PointerEvent, id: string) => {
    if (done.includes(id)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = posOf(e);
    from.current = { id, x: p.x, y: p.y };
    setLine({ x1: p.x, y1: p.y, x2: p.x, y2: p.y });
    const move = (ev: PointerEvent) => {
      const q = posOf(ev);
      setLine((l) => (l ? { ...l, x2: q.x, y2: q.y } : l));
    };
    const up = (ev: PointerEvent) => {
      const target = (ev.target as HTMLElement).closest('[data-dot]') as HTMLElement | null;
      const tid = target?.dataset.dot;
      if (tid && tid === from.current?.id) {
        setDone((d) => [...d, tid]);
        setScore((s) => s + 1);
        setFlash('配对成功 +1');
      } else {
        setFlash('没连对 · 再试一次');
      }
      setLine(null);
      from.current = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.setTimeout(() => setFlash(''), 1200);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={boxRef} className="relative h-44 w-full max-w-xs rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <svg className="pointer-events-none absolute inset-0 h-full w-full">
          {line && <line x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="#0ea5e9" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />}
          {done.map((id) => {
            const li = left.findIndex((l) => l.id === id);
            const ri = right.findIndex((r) => r.id === id);
            return <line key={id} x1={40} y1={36 + li * 56} x2={264} y2={36 + ri * 56} stroke="#10b981" strokeWidth="3" strokeLinecap="round" />;
          })}
        </svg>
        <div className="absolute left-4 top-0 flex h-full flex-col justify-around py-4">
          {left.map((d) => (
            <button
              key={d.id}
              onPointerDown={(e) => startLine(e, d.id)}
              className={`flex h-12 w-12 touch-none items-center justify-center rounded-full text-xl text-white shadow-md ${d.color} ${done.includes(d.id) ? 'opacity-40' : 'cursor-grab active:cursor-grabbing'}`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="absolute right-4 top-0 flex h-full flex-col justify-around py-4">
          {right.map((d) => (
            <button key={d.id} data-dot={d.id} className={`flex h-12 w-20 items-center justify-center rounded-full text-xs font-bold text-white shadow-md ${d.color}`}>
              {d.label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">{flash || `拖左侧圆点连到右侧对应词 · 已配对 ${score}/3`}</p>
    </div>
  );
}
