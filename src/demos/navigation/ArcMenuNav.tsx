import { useState } from 'react';

/**
 * 弧形菜单导航
 * 点击主按钮旋转 45°，四个子按钮沿 90° 扇形依次弹出，间隔 50ms，
 * 每个 280ms cubic-bezier(0.22,1,0.36,1) 从中心放大淡入
 */
const ITEMS = [
  { label: '写文章', icon: '✎', angle: -90 },
  { label: '传图片', icon: '◍', angle: -45 },
  { label: '录音频', icon: '♪', angle: 0 },
  { label: '开直播', icon: '◎', angle: 45 },
];

export default function ArcMenuNav() {
  const [open, setOpen] = useState(false);
  const R = 96;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex h-44 w-64 items-end justify-center">
        {ITEMS.map((item, i) => {
          const rad = (item.angle * Math.PI) / 180;
          const x = Math.cos(rad) * R;
          const y = Math.sin(rad) * R;
          return (
            <button
              key={item.label}
              type="button"
              aria-label={item.label}
              style={{
                transform: open ? `translate(${x}px, ${y}px) scale(1)` : 'translate(0px, 0px) scale(0.5)',
                opacity: open ? 1 : 0,
                transitionDelay: open ? `${i * 50}ms` : '0ms',
              }}
              className="absolute bottom-6 left-1/2 -ml-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg text-neutral-800 shadow-md ring-1 ring-neutral-200 transition-all duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {item.icon}
            </button>
          );
        })}
        <button
          type="button"
          aria-label={open ? '收起菜单' : '展开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`absolute bottom-6 left-1/2 -ml-7 flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 text-2xl text-white shadow-xl transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'rotate-45' : ''
          }`}
        >
          ＋
        </button>
      </div>
      <p className="text-xs text-neutral-500">
        {open ? '扇形展开 · 间隔 50ms' : '点击 ＋ 沿扇形弹出'} · 280ms
      </p>
    </div>
  );
}
