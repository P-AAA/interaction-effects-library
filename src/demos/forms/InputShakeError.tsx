import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 输入错误抖动
 * 提交空值或格式错误时，输入框左右抖动并变红提示
 */
export default function InputShakeError() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const submit = () => {
    if (!value.trim()) {
      setError('用户名不能为空');
    } else if (value.trim().length < 4) {
      setError('用户名至少 4 个字符');
    } else {
      setError('');
      return;
    }
    setShakeKey((k) => k + 1);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <motion.input
        key={shakeKey}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setError('');
        }}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        animate={shakeKey > 0 ? { x: [0, -12, 12, -9, 9, -4, 0] } : { x: 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        placeholder="输入用户名（至少 4 个字符）"
        className={
          'w-full max-w-xs rounded-xl border bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition ' +
          (error
            ? 'border-red-500 ring-2 ring-red-200'
            : 'border-neutral-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200')
        }
      />
      <p className={'h-4 text-xs ' + (error ? 'font-medium text-red-500' : 'text-neutral-500')}>
        {error || '输入后点提交或按回车校验'}
      </p>
      <button
        type="button"
        onClick={submit}
        className="rounded-full bg-neutral-900 px-5 py-2 text-xs font-medium text-white transition hover:bg-neutral-700 active:scale-95"
      >
        提交校验
      </button>
    </div>
  );
}
