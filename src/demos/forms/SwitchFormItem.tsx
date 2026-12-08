import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 开关表单项
 * 每个表单行右侧带开关，开启时滑块右移变蓝，行内说明同步变化
 */
const ITEMS = [
  { key: 'notify', label: '新消息通知', hint: '开启后收到订单与活动提醒' },
  { key: 'sound', label: '提示音', hint: '通知到达时播放提示音' },
  { key: 'auto', label: '自动同步', hint: '每小时自动同步一次数据' },
];

export default function SwitchFormItem() {
  const [state, setState] = useState<Record<string, boolean>>({ notify: true, sound: false, auto: true });

  const toggle = (key: string) => setState((s) => ({ ...s, [key]: !s[key] }));
  const onCount = ITEMS.filter((i) => state[i.key]).length;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white">
        {ITEMS.map((item) => {
          const on = !!state[item.key];
          return (
            <div key={item.key} className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-neutral-900">{item.label}</p>
                <p className="text-xs text-neutral-400">{item.hint}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={item.label}
                onClick={() => toggle(item.key)}
                className={
                  'relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ' +
                  (on ? 'bg-sky-500' : 'bg-neutral-300')
                }
              >
                <motion.span
                  animate={{ x: on ? 20 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow"
                />
              </button>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">已开启 {onCount} / {ITEMS.length} 项</p>
    </div>
  );
}
