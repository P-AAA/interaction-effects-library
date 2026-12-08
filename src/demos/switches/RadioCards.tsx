import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 单选卡片组
 * 三张套餐卡片，点击后选中卡片边框变蓝、顶部出现勾选徽章并整体上浮 4px
 */
const PLANS = [
  { name: '基础版', price: '¥0', desc: '个人轻度使用' },
  { name: '专业版', price: '¥29', desc: '团队协作首选' },
  { name: '旗舰版', price: '¥99', desc: '全部高级功能' },
];

export default function RadioCards() {
  const [sel, setSel] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-[300px] gap-2">
        {PLANS.map((p, i) => (
          <motion.button
            key={p.name}
            type="button"
            onClick={() => setSel(i)}
            className={`relative flex-1 rounded-2xl border-2 p-3 text-left transition-colors duration-200 ${
              sel === i ? 'border-sky-500 bg-sky-50' : 'border-neutral-200 bg-white'
            }`}
            animate={{ y: sel === i ? -4 : 0, scale: sel === i ? 1.02 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            whileTap={{ scale: 0.97 }}
          >
            {sel === i && (
              <motion.span
                className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-[10px] text-white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
              >
                ✓
              </motion.span>
            )}
            <span className="block text-xs font-semibold text-neutral-800">{p.name}</span>
            <span className="block text-base font-bold text-neutral-900">{p.price}</span>
            <span className="block text-[10px] leading-tight text-neutral-500">{p.desc}</span>
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">已选：{PLANS[sel].name} · 点击卡片切换</p>
    </div>
  );
}
