import { useRef, useState } from 'react';

/**
 * 拖拽调整大小：拖动右下角手柄调整方块尺寸，宽 120–300、高 72–180
 */
export default function ResizeHandle() {
  const [size, setSize] = useState({ w: 200, h: 120 });
  const start = useRef({ x: 0, y: 0, w: 0, h: 0 });

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex h-48 w-full max-w-xs items-center justify-center rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <div
          className="relative flex items-center justify-center rounded-xl bg-white shadow-md ring-1 ring-neutral-300"
          style={{ width: size.w, height: size.h }}
        >
          <span className="text-xs font-medium text-neutral-600">
            {size.w} × {size.h}
          </span>
          <div
            role="slider"
            aria-label="调整大小"
            aria-valuenow={size.w}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              start.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h };
            }}
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              setSize({
                w: Math.min(300, Math.max(120, start.current.w + e.clientX - start.current.x)),
                h: Math.min(180, Math.max(72, start.current.h + e.clientY - start.current.y)),
              });
            }}
            className="absolute -bottom-2 -right-2 h-5 w-5 cursor-nwse-resize rounded-md bg-neutral-900 shadow"
          />
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动右下角手柄调整尺寸 · 宽 120–300 / 高 72–180</p>
    </div>
  );
}
