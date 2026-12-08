import { useState } from 'react';

/**
 * 汉堡形变按钮
 * 240ms 内三线合成 X：上横线下移 7px 旋转 45°，中横线收缩淡出，下横线下移 -7px 旋转 -45°
 * 缓动 cubic-bezier(0.22, 1, 0.36, 1)
 */
export default function MorphBurger() {
  const [open, setOpen] = useState(false);
  const bar =
    'absolute left-0 h-0.5 w-6 rounded bg-neutral-900 transition-all duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]';
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        aria-label={open ? '关闭菜单' : '打开菜单'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-200 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <span className="relative block h-4 w-6">
          <span className={`${bar} top-0 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`${bar} top-[7px] ${open ? 'scale-x-0 opacity-0' : ''}`} />
          <span className={`${bar} top-[14px] ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </span>
      </button>
      <p className="text-xs text-neutral-500">
        {open ? '已打开 · 三线合成 X' : '已关闭 · 点击形变'} · 240ms
      </p>
    </div>
  );
}
