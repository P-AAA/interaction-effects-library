import { useState } from 'react';
import { Reorder, motion } from 'framer-motion';

const INITIAL = ['首页', '发现', '消息', '我的'];

/**
 * 拖拽排序标签：横向拖动标签换位，点击切换选中态
 */
export default function DragSortTabs() {
  const [tabs, setTabs] = useState(INITIAL);
  const [active, setActive] = useState('首页');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <Reorder.Group
        axis="x"
        values={tabs}
        onReorder={setTabs}
        className="flex w-full max-w-xs gap-1 rounded-full bg-neutral-100 p-1 ring-1 ring-neutral-200"
      >
        {tabs.map((t) => (
          <Reorder.Item
            key={t}
            value={t}
            onClick={() => setActive(t)}
            className={`relative flex-1 cursor-grab rounded-full py-2 text-center text-xs font-medium select-none active:cursor-grabbing ${
              active === t ? 'text-white' : 'text-neutral-500'
            }`}
          >
            {active === t && (
              <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-neutral-900" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
            )}
            <span className="relative z-10">{t}</span>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <p className="text-xs text-neutral-500">
        当前「{active}」· 顺序：{tabs.join(' › ')} · 拖动标签换位
      </p>
    </div>
  );
}
