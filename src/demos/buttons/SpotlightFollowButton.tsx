import { useState } from 'react';

/**
 * 聚光跟随按钮
 * 光标移动时 120px 聚光实时跟随，离开后 0.3s 渐隐
 */
export default function SpotlightFollowButton() {
  const [pos, setPos] = useState({ x: 96, y: 24 });
  const [active, setActive] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        className="relative h-12 w-48 overflow-hidden rounded-2xl bg-neutral-900 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <span
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: active ? 1 : 0,
            background:
              'radial-gradient(120px circle at ' +
              pos.x +
              'px ' +
              pos.y +
              'px, rgba(255,255,255,0.35), transparent 70%)',
          }}
        />
        <span className="relative z-10">移动光标看聚光</span>
      </button>
      <p className="text-xs text-neutral-500">光标移动时 120px 聚光实时跟随，离开后 0.3s 渐隐</p>
    </div>
  );
}
