import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SECTIONS = [
  { id: 1, title: '外观与材质', body: '铝合金边框 + 磨砂玻璃背板，重量 186g，支持 IP68 防尘防水。' },
  { id: 2, title: '性能与续航', body: '新一代芯片，日常使用续航约 26 小时，快充 30 分钟可达 60%。' },
  { id: 3, title: '价格与保修', body: '售价 ¥4,299 起，享一年保修与 7 天无理由退换。' },
];

/**
 * 手风琴卡片
 * 点击任一分区标题，该区内容在 0.28s 内展开，其余分区同步收起，同一时间只开一个
 */
export default function AccordionCard() {
  const [openId, setOpenId] = useState(1);

  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-72 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white shadow-lg">
        {SECTIONS.map((s) => {
          const open = openId === s.id;
          return (
            <div key={s.id}>
              <button
                type="button"
                onClick={() => setOpenId(open ? 0 : s.id)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
              >
                {s.title}
                <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="text-neutral-400">
                  ⌄
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    key="c"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-xs leading-5 text-neutral-500">{s.body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
