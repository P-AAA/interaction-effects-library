import { useRef, useState } from 'react';

/**
 * 拖拽裁剪图片：拖动裁剪框移动、拖右下角手柄改大小，实时显示裁剪尺寸
 */
export default function DragCropImage() {
  const [box, setBox] = useState({ x: 40, y: 24, w: 150, h: 110 });
  const drag = useRef<{ mode: 'move' | 'resize'; sx: number; sy: number; box: typeof box } | null>(null);

  const start = (e: React.PointerEvent, mode: 'move' | 'resize') => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { mode, sx: e.clientX, sy: e.clientY, box };
    const move = (ev: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = ev.clientX - d.sx;
      const dy = ev.clientY - d.sy;
      if (d.mode === 'move') {
        setBox((b) => ({ ...b, x: Math.max(0, Math.min(320 - b.w, d.box.x + dx)), y: Math.max(0, Math.min(160 - b.h, d.box.y + dy)) }));
      } else {
        setBox((b) => ({ ...b, w: Math.max(60, Math.min(320 - b.x, d.box.w + dx)), h: Math.max(60, Math.min(160 - b.y, d.box.h + dy)) }));
      }
    };
    const up = () => {
      drag.current = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-40 w-80 overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 via-violet-400 to-rose-300 ring-1 ring-neutral-200">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 30% 30%, #fff 0 18px, transparent 19px), radial-gradient(circle at 75% 65%, #fff 0 26px, transparent 27px)' }} />
        <div className="absolute inset-0 bg-black/40" />
        <div
          className="absolute overflow-hidden rounded-sm ring-2 ring-white"
          style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
        >
          <div
            className="absolute bg-gradient-to-br from-sky-400 via-violet-400 to-rose-300"
            style={{ left: -box.x, top: -box.y, width: 320, height: 160 }}
          />
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 30% 30%, #fff 0 18px, transparent 19px), radial-gradient(circle at 75% 65%, #fff 0 26px, transparent 27px)' }} />
          <div
            onPointerDown={(e) => {
              e.stopPropagation();
              start(e, 'move');
            }}
            className="absolute inset-0 cursor-move touch-none"
          />
          <div
            onPointerDown={(e) => {
              e.stopPropagation();
              start(e, 'resize');
            }}
            className="absolute bottom-0 right-0 h-5 w-5 cursor-nwse-resize touch-none rounded-tl bg-white"
          />
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        拖框内移动 · 拖右下角改大小 · 裁剪 {Math.round(box.w)} × {Math.round(box.h)}
      </p>
    </div>
  );
}
