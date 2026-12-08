import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 错误抖动
 * 提交空输入时，输入框在 400ms 内左右抖动 5 次并变红，提示错误原因
 */
export default function ErrorShake() {
  const [value, setValue] = useState('');
  const [shake, setShake] = useState(0);
  const [error, setError] = useState('');

  const submit = () => {
    if (value.trim().length < 4) {
      setError('密码至少 4 位，请重新输入');
      setShake((s) => s + 1);
    } else {
      setError('');
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <motion.div
        key={shake}
        animate={shake > 0 ? { x: [0, -12, 12, -8, 8, -4, 0] } : { x: 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="w-full max-w-xs"
      >
        <input
          type="password"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError('');
          }}
          placeholder="请输入密码（至少 4 位）"
          className={
            'w-full rounded-xl border-2 bg-white px-4 py-3 text-sm outline-none transition-colors ' +
            (error ? 'border-red-500' : 'border-neutral-200 focus:border-sky-500')
          }
        />
      </motion.div>
      <p className={'h-4 text-xs ' + (error ? 'text-red-500' : 'text-neutral-400')}>
        {error || '输入少于 4 位后点提交，输入框会左右抖动'}
      </p>
      <button
        type="button"
        onClick={submit}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        提交
      </button>
    </div>
  );
}
