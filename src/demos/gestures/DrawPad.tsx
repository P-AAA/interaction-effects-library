import { useRef, useState } from 'react';

type Pt = { x: number; y: number };
type Stroke = { color: string; pts: Pt[] };
const COLORS = ['#0ea5e9', '#f43f5e', '#22c55e', '#171717'];

/**
 * 涂鸦板：在画布上拖动涂鸦，线条圆角连接，支持 4 色切换与一键清空
 */
export default function DrawPad() {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [current, setCurrent] = useState<Pt[]>([]);
  const [color, setColor] = useState(COLORS[0]);
  const currentRef = useRef<Pt[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  const toPoint = (clientX: number, clientY: number): Pt => {
    const rect = svgRef.current?.getBoundingClientRect();
    return { x: Math.round(clientX - (rect?.left ?? 0)), y: Math.round(clientY - (rect?.top ?? 0)) };
  };
  const pts = (s: Pt[]) => s.map((p) => p.x + ',' + p.y).join(' ');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <svg
        ref={svgRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          const p = toPoint(e.clientX, e.clientY);
          currentRef.current = [p];
          setCurrent([p]);
        }}
        onPointerMove={(e) => {
          if (currentRef.current.length === 0) return;
          const p = toPoint(e.clientX, e.clientY);
          currentRef.current = [...currentRef.current, p];
          setCurrent(currentRef.current);
        }}
        onPointerUp={() => {
          if (currentRef.current.length > 1) {
            setStrokes((s) => [...s, { color, pts: currentRef.current }]);
          }
          currentRef.current = [];
          setCurrent([]);
        }}
        className="h-44 w-full max-w-xs touch-none rounded-2xl bg-white ring-1 ring-neutral-200"
      >
        {strokes.map((s, i) => (
          <polyline
            key={i}
            points={pts(s.pts)}
            fill="none"
            stroke={s.color}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        {current.length > 1 && (
          <polyline
            points={pts(current)}
            fill="none"
            stroke={color}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <div className="flex items-center gap-2">
        {COLORS.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={'颜色 ' + c}
            onClick={() => setColor(c)}
            className={
              'h-6 w-6 rounded-full ring-2 ring-offset-2 ' +
              (color === c ? 'ring-neutral-900' : 'ring-transparent')
            }
            style={{ background: c }}
          />
        ))}
        <button
          type="button"
          onClick={() => {
            setStrokes([]);
            setCurrent([]);
            currentRef.current = [];
          }}
          className="ml-2 rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white"
        >
          清空
        </button>
      </div>
      <p className="text-xs text-neutral-500">在画布上拖动涂鸦 · 共 {strokes.length} 笔</p>
    </div>
  );
}
