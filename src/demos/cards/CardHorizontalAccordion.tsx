import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片横向手风琴
 * 三块横向面板并排，点击一块它在 0.4s 内横向展开到 3 倍宽，其余收缩，内容淡入
 */
const PANELS = [
  { key: '设计', icon: '✦', color: 'bg-rose-400', text: '设计规范、组件库与视觉语言，全部收录于此。' },
  { key: '开发', icon: '⌘', color: 'bg-sky-400', text: '接口文档、代码片段与上线清单，一键直达。' },
  { key: '运营', icon: '♪', color: 'bg-emerald-400', text: '数据看板、用户反馈与活动排期，实时同步。' },
];

export default function CardHorizontalAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-40 w-[19rem] gap-2">
        {PANELS.map((p, i) => (
          <motion.button
            key={p.key}
            type="button"
            onClick={() => setOpen(i)}
            animate={{ flexGrow: open === i ? 3 : 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className={'relative overflow-hidden rounded-2xl p-4 text-left text-white shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ' + p.color}
          >
            <span className="text-xl">{p.icon}</span>
            <span className="absolute bottom-4 left-4 text-sm font-semibold">{p.key}</span>
            {open === i && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                className="absolute inset-x-4 top-12 text-xs leading-5 text-white/90"
              >
                {p.text}
              </motion.p>
            )}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">已展开：{PANELS[open].key} · 展开动画 spring(260, 26)</p>
    </div>
  );
}
