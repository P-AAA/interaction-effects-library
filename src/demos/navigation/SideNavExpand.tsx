import { useState } from 'react';

const ITEMS = [
  { icon: '⌂', label: '首页' },
  { icon: '▦', label: '工作台' },
  { icon: '✎', label: '草稿箱' },
  { icon: '⚙', label: '设置' },
];

/**
 * 侧边导航展开
 * 点击切换按钮，侧栏宽度在 56px 与 176px 之间过渡，文字淡入淡出
 */
export default function SideNavExpand() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full items-stretch justify-center gap-3">
      <aside
        className={
          'overflow-hidden rounded-xl bg-neutral-900 py-2 text-white transition-all duration-300 ease-in-out ' +
          (open ? 'w-44' : 'w-14')
        }
      >
        {ITEMS.map((it, i) => (
          <button
            key={it.label}
            type="button"
            onClick={() => setActive(i)}
            className={
              'flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm transition-colors ' +
              (active === i ? 'bg-white/15 text-white' : 'text-neutral-400 hover:bg-white/5 hover:text-white')
            }
          >
            <span className="text-base leading-none">{it.icon}</span>
            <span className={'transition-opacity duration-150 ' + (open ? 'opacity-100' : 'opacity-0')}>{it.label}</span>
          </button>
        ))}
      </aside>
      <div className="flex flex-col items-start justify-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg bg-neutral-900 px-3 py-2 text-xs font-medium text-white transition-transform active:scale-95"
        >
          {open ? '◀ 收起' : '展开 ▶'}
        </button>
        <p className="text-xs text-neutral-500">当前：{ITEMS[active].label}</p>
      </div>
    </div>
  );
}
