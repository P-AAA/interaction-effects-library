import { useState } from 'react';
import { motion } from 'framer-motion';

const ITEMS = [
  { icon: '⌂', label: '首页', unread: false },
  { icon: '✉', label: '消息', unread: true },
  { icon: '◉', label: '通知', unread: true },
  { icon: '⚙', label: '设置', unread: false },
];

/**
 * 导航角标点
 * 未读项右上角有红色圆点，点击该项后圆点以缩放动画消失表示已读
 */
export default function NavBadgeDot() {
  const [read, setRead] = useState<number[]>([]);
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex gap-2 rounded-2xl bg-white p-2 shadow-md ring-1 ring-neutral-200">
        {ITEMS.map((it, i) => {
          const showDot = it.unread && !read.includes(i);
          return (
            <button
              key={it.label}
              type="button"
              onClick={() => {
                setActive(i);
                setRead((r) => (r.includes(i) ? r : [...r, i]));
              }}
              className={
                'relative flex flex-col items-center gap-1 rounded-xl px-4 py-2 text-xs transition-colors ' +
                (active === i ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:bg-neutral-100')
              }
            >
              <span className="text-lg leading-none">{it.icon}</span>
              {it.label}
              {showDot && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute right-2 top-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"
                />
              )}
            </button>
          );
        })}
      </nav>
      <p className="text-xs text-neutral-500">点击带红点的导航项，红点消失表示已读</p>
    </div>
  );
}
