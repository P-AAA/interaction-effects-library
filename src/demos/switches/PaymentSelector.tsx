import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 支付方式选择
 * 支付宝 / 微信 / 银行卡三选一，选中行左侧出现蓝色竖条并上浮，右侧出现 ✓
 */
const METHODS = [
  { id: 'alipay', label: '支付宝', desc: '尾号 8888 · 免密支付' },
  { id: 'wechat', label: '微信支付', desc: '尾号 6666 · 免密支付' },
  { id: 'card', label: '银行卡', desc: '招商银行 · 尾号 1234' },
];

export default function PaymentSelector() {
  const [sel, setSel] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-6">
      {METHODS.map((m, i) => (
        <motion.button
          key={m.id}
          type="button"
          onClick={() => setSel(i)}
          whileTap={{ scale: 0.98 }}
          animate={{ y: sel === i ? -2 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 26 }}
          className={`relative flex w-full max-w-[260px] items-center gap-3 overflow-hidden rounded-2xl border-2 px-4 py-3 text-left transition-colors duration-150 ${
            sel === i ? 'border-sky-500 bg-sky-50' : 'border-neutral-200 bg-white'
          }`}
        >
          {sel === i && (
            <motion.span
              layoutId="pay-bar"
              className="absolute left-0 top-0 bottom-0 w-1 bg-sky-500"
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            />
          )}
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-neutral-100 text-sm font-bold text-neutral-600">
            {m.label[0]}
          </span>
          <span className="flex-1">
            <span className="block text-sm font-semibold text-neutral-800">{m.label}</span>
            <span className="block text-xs text-neutral-400">{m.desc}</span>
          </span>
          {sel === i && (
            <motion.span
              className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-[10px] text-white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            >
              ✓
            </motion.span>
          )}
        </motion.button>
      ))}
      <p className="mt-1 text-xs text-neutral-500">已选：{METHODS[sel].label} · 点击行切换</p>
    </div>
  );
}
