import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 数字键盘输入
 * 自定义九宫格数字键盘，点数字逐位填入金额，点退格删除最后一位
 */
export default function NumberKeypad() {
  const [value, setValue] = useState('0');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];

  const press = (k: string) => {
    if (k === '⌫') {
      setValue((v) => (v.length <= 1 ? '0' : v.slice(0, -1)));
      return;
    }
    setValue((v) => {
      if (k === '.' && v.includes('.')) return v;
      const next = v === '0' && k !== '.' ? k : v + k;
      return next.length > 8 ? v : next;
    });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-right">
          <span className="text-xs text-neutral-400">金额</span>
          <p className="text-2xl font-bold tabular-nums text-neutral-900">¥{value}</p>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {keys.map((k) => (
            <motion.button
              key={k}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => press(k)}
              aria-label={k === '⌫' ? '删除' : '输入 ' + k}
              className={
                'flex h-11 items-center justify-center rounded-xl border text-base font-medium transition ' +
                (k === '⌫'
                  ? 'border-neutral-200 bg-neutral-100 text-neutral-500'
                  : 'border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50')
              }
            >
              {k}
            </motion.button>
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">点键盘输入金额，⌫ 删除最后一位</p>
    </div>
  );
}
