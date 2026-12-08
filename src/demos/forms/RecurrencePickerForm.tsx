import { useState } from 'react';
import { motion } from 'framer-motion';

const FREQS = ['每天', '每周', '每月'];
const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日'];

/**
 * 重复规则表单
 * 选频率与星期后，规则实时写成一句话，下方预览同步变化
 */
export default function RecurrencePickerForm() {
  const [freq, setFreq] = useState('每周');
  const [days, setDays] = useState<string[]>(['一', '三', '五']);
  const [time, setTime] = useState('09:00');

  function toggleDay(d: string) {
    setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  }

  const sentence =
    freq === '每天'
      ? '每天 ' + time + ' 重复'
      : freq === '每周'
        ? '每周' + (days.length ? ' ' + days.map((d) => '周' + d).join('、') : '（未选星期）') + ' ' + time + ' 重复'
        : '每月 1 日 ' + time + ' 重复';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex gap-2">
          {FREQS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFreq(f)}
              className={
                'relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 ' +
                (freq === f ? 'text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200')
              }
            >
              {freq === f && (
                <motion.span
                  layoutId="freq-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-neutral-900"
                />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        {freq === '每周' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-3 flex gap-1.5"
          >
            {WEEKDAYS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => toggleDay(d)}
                className={
                  'flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-all duration-150 active:scale-90 ' +
                  (days.includes(d) ? 'bg-sky-500 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200')
                }
              >
                {d}
              </button>
            ))}
          </motion.div>
        )}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-neutral-500">时间</span>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-lg border border-neutral-300 px-2 py-1.5 text-sm outline-none focus:border-sky-500"
          />
        </div>
        <p className="mt-3 rounded-lg bg-sky-50 px-3 py-2 text-xs font-medium text-sky-800">{sentence}</p>
      </div>
      <p className="text-xs text-neutral-500">改频率或星期 · 规则句子 200ms 内淡入更新</p>
    </div>
  );
}
