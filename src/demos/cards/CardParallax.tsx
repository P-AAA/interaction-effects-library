import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

/**
 * 卡片视差
 * 鼠标在卡片上移动时，背景光斑、图案与文字三层按 6px / 12px / 20px 的不同幅度
 * 反向位移，营造纵深；移出后 0.3s 回正
 */
export default function CardParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setP({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  const layer = (amp: number) => ({ transform: 'translate(' + -p.x * amp + 'px,' + -p.y * amp + 'px)', transition: 'transform .3s ease-out' });

  return (
    <div className="flex h-full items-center justify-center">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setP({ x: 0, y: 0 })}
        className="relative h-44 w-64 cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-800 text-white shadow-xl"
      >
        <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/20 blur-md" style={layer(6)} />
        <div className="absolute bottom-6 left-5 text-6xl opacity-30" style={layer(12)}>✦</div>
        <div className="absolute inset-0 flex flex-col justify-end p-5" style={layer(20)}>
          <p className="text-lg font-bold">卡片视差</p>
          <p className="text-xs opacity-80">移动鼠标，三层内容以不同幅度错开，营造纵深感。</p>
        </div>
      </div>
    </div>
  );
}
