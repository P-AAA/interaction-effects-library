import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 密码强度条
 * 随输入实时算分，强度条分 4 段由红变绿，文字同步提示弱 / 中 / 强
 */
const LEVELS = [
  { label: '太弱', color: '#ef4444', width: '25%' },
  { label: '较弱', color: '#f59e0b', width: '50%' },
  { label: '中等', color: '#eab308', width: '75%' },
  { label: '很强', color: '#22c55e', width: '100%' },
];

export default function PasswordStrength() {
  const [value, setValue] = useState('');

  let score = 0;
  if (value.length >= 6) score++;
  if (value.length >= 10) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  const level = value.length === 0 ? -1 : Math.min(3, Math.floor((score - 1) / 1.25));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <input
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="输入密码查看强度"
          className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
        <div className="mt-3 flex gap-1.5">
          {LEVELS.map((lv, i) => (
            <div key={lv.label} className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200">
              <motion.div
                animate={{
                  width: level >= i ? '100%' : '0%',
                  backgroundColor: level >= 0 ? LEVELS[level].color : '#e5e5e5',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="h-full rounded-full"
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="font-medium" style={{ color: level >= 0 ? LEVELS[level].color : '#a3a3a3' }}>
            {level >= 0 ? '强度：' + LEVELS[level].label : '尚未输入'}
          </span>
          <span className="text-neutral-400 tabular-nums">得分 {score} / 5</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
          加分项：长度 ≥6、长度 ≥10、大小写混用、含数字、含符号
        </p>
      </div>
    </div>
  );
}
