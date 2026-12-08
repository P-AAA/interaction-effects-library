import { useState } from 'react';

/**
 * 3D翻面按钮
 * 点击 0.6s 沿 Y 轴翻转 180°，背面显示玫红入口
 */
export default function Flip3dButton() {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="h-12 w-44 [perspective:800px]">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="relative block h-full w-full outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 0.6s cubic-bezier(.22,1,.36,1)',
          }}
        >
          <span
            className="absolute inset-0 flex items-center justify-center rounded-2xl bg-sky-600 text-sm font-semibold text-white"
            style={{ backfaceVisibility: 'hidden' }}
          >
            了解更多
          </span>
          <span
            className="absolute inset-0 flex items-center justify-center rounded-2xl bg-rose-500 text-sm font-semibold text-white"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            立即进入 →
          </span>
        </button>
      </div>
      <p className="text-xs text-neutral-500">点击 0.6s 沿 Y 轴翻转 180°，背面显示玫红入口</p>
    </div>
  );
}
