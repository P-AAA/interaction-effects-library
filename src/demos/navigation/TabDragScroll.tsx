import { useRef, useState } from 'react';

/**
 * 标签页拖拽滚动
 * 按住横向拖动标签条滚动，松开后按 0.92 的摩擦系数惯性滑行约 400ms 减速停下；
 * 拖动距离小于 6px 时视为点击，正常切换选中
 */
const TABS = ['推荐', '视频', '文章', '直播', '专栏', '播客', '活动', '榜单', '问答', '课程'];

export default function TabDragScroll() {
  const [active, setActive] = useState(0);
  const [grabbing, setGrabbing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: 0, vx: 0, lastX: 0, raf: 0 });

  const stopInertia = () => {
    cancelAnimationFrame(drag.current.raf);
  };

  const onDown = (e: React.PointerEvent) => {
    stopInertia();
    drag.current = { down: true, startX: e.clientX, startLeft: ref.current?.scrollLeft ?? 0, moved: 0, vx: 0, lastX: e.clientX, raf: 0 };
    setGrabbing(true);
    ref.current?.setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down || !ref.current) return;
    const dx = e.clientX - d.startX;
    d.moved = Math.max(d.moved, Math.abs(dx));
    d.vx = e.clientX - d.lastX;
    d.lastX = e.clientX;
    ref.current.scrollLeft = d.startLeft - dx;
  };

  const onUp = () => {
    const d = drag.current;
    d.down = false;
    setGrabbing(false);
    if (!ref.current || Math.abs(d.vx) < 1) return;
    let v = d.vx;
    const step = () => {
      if (!ref.current) return;
      v *= 0.92;
      ref.current.scrollLeft -= v;
      if (Math.abs(v) > 0.5) d.raf = requestAnimationFrame(step);
    };
    d.raf = requestAnimationFrame(step);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        ref={ref}
        role="tablist"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className={`flex w-80 gap-1 overflow-x-auto rounded-full bg-neutral-100 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          grabbing ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        {TABS.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => {
              if (drag.current.moved < 6) setActive(i);
            }}
            className={`flex-none rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              active === i ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">按住拖动滚动 · 松开惯性滑行 400ms · 当前：{TABS[active]}</p>
    </div>
  );
}
