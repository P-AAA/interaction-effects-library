import { useState } from 'react';
import { motion } from 'framer-motion';

const TABS = [
  { icon: '⌂', label: '首页' },
  { icon: '▦', label: '发现' },
  { icon: '✉', label: '消息', badge: 3 },
  { icon: '◉', label: '我的' },
];

/**
 * 底部标签栏
 * 点击切换标签，选中图标上浮并变蓝，角标随选中清除
 */
export default function BottomTabBar() {
  const [active, setActive] = useState(0);
  const [badge, setBadge] = useState(3);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex h-32 w-full items-center justify-center rounded-xl bg-neutral-100 text-sm text-neutral-500">
        当前页面：{TABS[active].label}
      </div>
      <nav className="flex w-full justify-around rounded-2xl border border-neutral-200 bg-white px-2 py-2 shadow-lg">
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            onClick={() => {
              setActive(i);
              if (t.label === '消息') setBadge(0);
            }}
            className="relative flex w-14 flex-col items-center gap-1"
          >
            <motion.span
              animate={active === i ? { y: -4, scale: 1.15 } : { y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              className={'text-xl leading-none ' + (active === i ? 'text-sky-600' : 'text-neutral-400')}
            >
              {t.icon}
            </motion.span>
            <span className={'text-[11px] ' + (active === i ? 'font-semibold text-sky-600' : 'text-neutral-500')}>{t.label}</span>
            {t.badge !== undefined && badge > 0 && (
              <span className="absolute -top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[10px] text-white">
                {badge}
              </span>
            )}
            {active === i && <motion.span layoutId="bottom-tab-dot" className="h-1 w-1 rounded-full bg-sky-600" />}
          </button>
        ))}
      </nav>
    </div>
  );
}
