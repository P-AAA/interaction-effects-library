import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 表单填写进度
 * 根据已填字段实时算完成度，进度条由灰变蓝，100% 时显示可提交
 */
const FIELDS = [
  { key: 'name', label: '姓名', placeholder: '输入姓名' },
  { key: 'email', label: '邮箱', placeholder: '输入邮箱' },
  { key: 'phone', label: '手机号', placeholder: '输入手机号' },
  { key: 'city', label: '城市', placeholder: '输入城市' },
];

export default function FormFillProgress() {
  const [values, setValues] = useState<Record<string, string>>({});

  const filled = FIELDS.filter((f) => (values[f.key] || '').trim().length > 0).length;
  const pct = Math.round((filled / FIELDS.length) * 100);
  const done = pct === 100;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-medium text-neutral-700">填写进度</span>
          <span className={'font-semibold tabular-nums ' + (done ? 'text-green-600' : 'text-sky-600')}>
            {done ? '✓ 100% · 可以提交' : pct + '% · 已填 ' + filled + ' / ' + FIELDS.length + ' 项'}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-neutral-200">
          <motion.div
            animate={{ width: pct + '%' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={'h-full rounded-full ' + (done ? 'bg-green-500' : 'bg-sky-500')}
          />
        </div>
        <div className="mt-3 space-y-2">
          {FIELDS.map((f) => {
            const ok = (values[f.key] || '').trim().length > 0;
            return (
              <div key={f.key} className="flex items-center gap-2">
                <span
                  className={
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] text-white transition ' +
                    (ok ? 'bg-green-500' : 'bg-neutral-300')
                  }
                >
                  {ok ? '✓' : '·'}
                </span>
                <input
                  value={values[f.key] || ''}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
