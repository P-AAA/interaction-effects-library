import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 表单验证提示
 * 逐项实时校验：通过变绿打勾，失败变红抖动并显示原因
 */
export default function FormValidation() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);

  const nameErr = name.trim().length === 0 ? '姓名不能为空' : name.trim().length < 2 ? '姓名至少 2 个字符' : '';
  const emailErr =
    email.length === 0 ? '邮箱不能为空' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : '邮箱格式不正确';
  const ok = !nameErr && !emailErr;

  const fieldCls = (err: string, value: string) =>
    'w-full rounded-xl border bg-white px-3 py-2.5 text-sm outline-none transition ' +
    (touched && err
      ? 'border-red-400 ring-2 ring-red-100'
      : value && !err
        ? 'border-green-500 ring-2 ring-green-100'
        : 'border-neutral-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs space-y-3">
        <div>
          <motion.input
            animate={touched && nameErr ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="姓名（至少 2 个字符）"
            className={fieldCls(nameErr, name)}
          />
          <p className="mt-1 h-4 text-xs text-red-500">{touched ? nameErr : ''}</p>
        </div>
        <div>
          <motion.input
            animate={touched && emailErr ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="邮箱，如 name@example.com"
            className={fieldCls(emailErr, email)}
          />
          <p className="mt-1 h-4 text-xs text-red-500">{touched ? emailErr : ''}</p>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => setTouched(true)}
          className={
            'w-full rounded-full py-2.5 text-sm font-semibold text-white transition ' +
            (touched && ok ? 'bg-green-500' : 'bg-neutral-900')
          }
        >
          {touched && ok ? '✓ 验证通过' : '提交验证'}
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">
        {touched ? (ok ? '两项全部通过' : '请修正上方标红的字段') : '输入后点提交逐项校验'}
      </p>
    </div>
  );
}
