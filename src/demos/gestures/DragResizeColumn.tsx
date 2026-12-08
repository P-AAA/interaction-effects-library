import { useRef, useState } from 'react';

const ROWS = [
  { name: '林小雨', city: '上海', score: 92 },
  { name: '陈大山', city: '北京', score: 88 },
  { name: '王小花', city: '深圳', score: 95 },
];

/**
 * 拖拽调整列宽：拖动列分隔线调整宽度，60–240px 夹紧
 */
export default function DragResizeColumn() {
  const [widths, setWidths] = useState([120, 110, 110]);
  const drag = useRef<{ index: number; startX: number; startW: number } | null>(null);

  const start = (index: number) => (e: React.PointerEvent) => {
    drag.current = { index, startX: e.clientX, startW: widths[index] };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const next = Math.min(240, Math.max(60, d.startW + (e.clientX - d.startX)));
    setWidths((prev) => prev.map((w, i) => (i === d.index ? next : w)));
  };
  const end = () => { drag.current = null; };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="w-full max-w-xs overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-neutral-200">
        <table className="w-full table-fixed text-sm">
          <thead>
            <tr className="bg-neutral-50 text-left text-xs text-neutral-500">
              {['姓名', '城市', '分数'].map((h, i) => (
                <th key={h} style={{ width: widths[i] }} className="relative px-3 py-2 font-medium">
                  {h}
                  {i < 2 && (
                    <span
                      onPointerDown={start(i)}
                      onPointerMove={move}
                      onPointerUp={end}
                      className="absolute right-0 top-0 h-full w-2 cursor-col-resize touch-none bg-transparent hover:bg-sky-400"
                    />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.name} className="border-t border-neutral-100 text-neutral-700">
                <td className="px-3 py-2">{r.name}</td>
                <td className="px-3 py-2">{r.city}</td>
                <td className="px-3 py-2 font-semibold">{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-neutral-500">
        拖动列头右边缘调整列宽 · 当前 {widths.map((w) => `${w}px`).join(' / ')}
      </p>
    </div>
  );
}
