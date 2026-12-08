import { useState } from 'react';
import { motion } from 'framer-motion';

const ITEMS = [
  { id: 1, label: '设计规范', detail: '包含色彩、字体、间距与圆角的完整规范文档。', color: 'bg-rose-400' },
  { id: 2, label: '组件库', detail: '42 个常用组件，支持主题切换与暗色模式。', color: 'bg-amber-400' },
  { id: 3, label: '动效案例', detail: '105 个可运行的交互效果，附提示词与代码。', color: 'bg-emerald-400' },
  { id: 4, label: '上线清单', detail: '发布前逐项核对的检查表，含回滚预案。', color: 'bg-sky-400' },
];

/**
 * 卡片网格展开
 * 点击网格中的一张卡片，它在 0.35s 内横跨两列展开并显示详情文字，
 * 其余卡片 layout 平滑让位；再点收起
 */
export default function CardGridExpand() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="flex h-full items-center justify-center">
      <div className="grid w-64 grid-cols-2 gap-2">
        {ITEMS.map((item) => {
          const isOpen = expanded === item.id;
          return (
            <motion.div
              key={item.id}
              layout
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={() => setExpanded(isOpen ? null : item.id)}
              className={'cursor-pointer rounded-xl p-3 text-white shadow-sm ' + item.color + (isOpen ? ' col-span-2' : '')}
            >
              <p className="text-sm font-semibold">{item.label}</p>
              {isOpen && <p className="mt-1 text-xs leading-5 text-white/85">{item.detail}</p>}
              {!isOpen && <p className="mt-1 text-xs text-white/70">点击展开详情 →</p>}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
