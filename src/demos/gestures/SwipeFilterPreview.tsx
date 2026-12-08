import { useRef, useState } from 'react';

/**
 * 滑动切换滤镜：左右滑动切换照片滤镜，滤镜 250ms 平滑过渡
 */
export default function SwipeFilterPreview() {
  const filters = [
    { name: '原图', css: 'none' },
    { name: '黑白', css: 'grayscale(1)' },
    { name: '暖阳', css: 'sepia(0.7) saturate(1.4)' },
    { name: '冷调', css: 'hue-rotate(160deg) saturate(1.2)' },
    { name: '高对比', css: 'contrast(1.5) saturate(1.3)' },
  ];
  const [idx, setIdx] = useState(0);
  const start = useRef(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        className="relative h-40 w-full max-w-xs cursor-grab touch-none select-none overflow-hidden rounded-2xl ring-1 ring-neutral-200 active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = e.clientX;
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - start.current;
          if (dx < -50) setIdx((i) => Math.min(filters.length - 1, i + 1));
          else if (dx > 50) setIdx((i) => Math.max(0, i - 1));
        }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-orange-300 via-rose-400 to-violet-500"
          style={{ filter: filters[idx].css, transition: 'filter 250ms ease' }}
        >
          <div className="absolute bottom-6 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-amber-200 shadow-lg" />
          <div className="absolute bottom-0 h-10 w-full bg-emerald-700/60" />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[11px] font-bold text-white">{filters[idx].name}</span>
        <span className="absolute bottom-3 right-3 text-[11px] text-white/80">{idx + 1} / {filters.length}</span>
      </div>
      <div className="flex gap-1.5">
        {filters.map((f, i) => (
          <button key={f.name} onClick={() => setIdx(i)} className={`rounded-full px-2.5 py-1 text-[11px] ${i === idx ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-500'}`}>
            {f.name}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">左右滑动切换滤镜 · 滑动超过 50px 切换 · 250ms 过渡</p>
    </div>
  );
}
