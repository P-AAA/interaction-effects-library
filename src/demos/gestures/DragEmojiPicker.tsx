import { useRef, useState } from 'react';

/**
 * 拖拽滑动选表情：手指划过表情行，划到的表情放大弹起，松手选中
 */
export default function DragEmojiPicker() {
  const emojis = ['😀', '😍', '😂', '😮', '😢', '😡', '👍', '❤️'];
  const [hover, setHover] = useState(-1);
  const [selected, setSelected] = useState('😀');
  const rowRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const pick = (e: React.PointerEvent) => {
    const r = rowRef.current?.getBoundingClientRect();
    if (!r) return;
    const i = Math.floor(((e.clientX - r.left) / r.width) * emojis.length);
    setHover(Math.max(0, Math.min(emojis.length - 1, i)));
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex h-16 items-center gap-1 rounded-full bg-white px-3 shadow-lg ring-1 ring-neutral-200">
        <span className="text-3xl">{selected}</span>
        <span className="ml-1 text-xs text-neutral-400">已选</span>
      </div>
      <div
        ref={rowRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragging.current = true;
          pick(e);
        }}
        onPointerMove={(e) => {
          if (dragging.current) pick(e);
        }}
        onPointerUp={() => {
          dragging.current = false;
          if (hover >= 0) setSelected(emojis[hover]);
        }}
        className="flex cursor-grab touch-none select-none items-center gap-1 rounded-full bg-neutral-100 px-3 py-2 ring-1 ring-neutral-200 active:cursor-grabbing"
      >
        {emojis.map((em, i) => (
          <span
            key={em}
            className="text-2xl transition-transform duration-150"
            style={{ transform: hover === i ? 'scale(1.6) translateY(-6px)' : 'scale(1)' }}
          >
            {em}
          </span>
        ))}
      </div>
      <p className="text-xs text-neutral-500">按住划过表情行 · 划到的放大 1.6 倍弹起 · 松手选中 · 150ms 过渡</p>
    </div>
  );
}
