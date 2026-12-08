import { useState } from 'react';
import { motion } from 'framer-motion';

const MEMBERS = [
  { id: 1, name: '林', color: 'bg-rose-400' },
  { id: 2, name: '陈', color: 'bg-amber-400' },
  { id: 3, name: '王', color: 'bg-emerald-400' },
  { id: 4, name: '李', color: 'bg-sky-400' },
  { id: 5, name: '赵', color: 'bg-violet-400' },
];

/**
 * 卡片头像叠加
 * 5 个头像默认以 12px 间距重叠成一排；悬停头像区时在 0.25s 内散开到 32px 间距，
 * 并显示“+5 位成员”，移出后收拢
 */
export default function CardAvatarStack() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <p className="font-semibold">设计周刊编辑部</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">每周三更新，由 5 位编辑共同维护。</p>
        <div
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="mt-4 flex cursor-pointer items-center gap-2"
        >
          <div className="relative h-9 w-44 shrink-0">
            {MEMBERS.map((m, i) => (
              <motion.span
                key={m.id}
                animate={{ x: hover ? (i - 2) * 32 : (i - 2) * 12 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={'absolute left-1/2 -ml-[18px] flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ring-2 ring-white ' + m.color}
              >
                {m.name}
              </motion.span>
            ))}
          </div>
          <motion.span
            animate={{ opacity: hover ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="whitespace-nowrap text-xs text-neutral-400"
          >
            +5 位成员
          </motion.span>
        </div>
        <p className="mt-2 text-xs text-neutral-400">悬停头像区，头像散开并显示成员数</p>
      </div>
    </div>
  );
}
