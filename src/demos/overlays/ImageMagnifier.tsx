import { useRef, useState } from 'react';

/**
 * 图片放大镜
 * 悬停图片时出现圆形放大镜，内部以 2 倍放大显示同一区域；
 * 放大镜跟随鼠标移动，离开图片后淡出
 */
export default function ImageMagnifier() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div
          ref={ref}
          onMouseMove={move}
          onMouseLeave={() => setPos(null)}
          className="relative h-36 w-64 cursor-crosshair overflow-hidden rounded-xl bg-gradient-to-br from-amber-300 via-rose-400 to-indigo-500"
        >
          <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_30%,white,transparent_45%),radial-gradient(circle_at_70%_75%,white,transparent_35%)]" />
          <span className="absolute bottom-2 left-2 text-xs font-medium text-white/90">悬停查看 2× 放大镜</span>
          {pos && (
            <div
              className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-xl"
              style={{
                left: pos.x + '%',
                top: pos.y + '%',
                backgroundImage: 'linear-gradient(135deg,#fcd34d,#fb7185,#818cf8)',
                backgroundSize: '200% 200%',
                backgroundPosition: pos.x + '% ' + pos.y + '%',
              }}
            />
          )}
        </div>
        <p className="text-xs text-neutral-500">放大镜实时跟随鼠标，显示 2 倍细节</p>
      </div>
    </div>
  );
}
