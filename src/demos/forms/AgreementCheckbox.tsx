import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 协议勾选
 * 勾选服务协议后提交按钮才可用，未勾选点提交时复选框抖动提示
 */
export default function AgreementCheckbox() {
  const [agreed, setAgreed] = useState(false);
  const [shook, setShook] = useState(false);

  const submit = () => {
    if (!agreed) {
      setShook(true);
      setTimeout(() => setShook(false), 450);
    }
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-4">
        <p className="text-sm font-semibold text-neutral-900">注册账号</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
          创建账号即表示你已阅读并同意相关条款。
        </p>
        <motion.button
          type="button"
          animate={shook ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => setAgreed((a) => !a)}
          aria-pressed={agreed}
          className="mt-4 flex items-start gap-2 text-left"
        >
          <span
            className={
              'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-xs text-white transition ' +
              (agreed ? 'border-sky-500 bg-sky-500' : 'border-neutral-300 bg-white')
            }
          >
            {agreed && (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }}>
                ✓
              </motion.span>
            )}
          </span>
          <span className="text-xs leading-relaxed text-neutral-600">
            我已阅读并同意
            <span className="mx-0.5 font-medium text-sky-600 underline underline-offset-2">《服务协议》</span>
            与
            <span className="mx-0.5 font-medium text-sky-600 underline underline-offset-2">《隐私政策》</span>
          </span>
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: agreed ? 0.97 : 1 }}
          onClick={submit}
          className={
            'mt-4 w-full rounded-full py-2.5 text-sm font-semibold text-white transition ' +
            (agreed ? 'bg-sky-500' : 'cursor-not-allowed bg-neutral-300')
          }
        >
          {agreed ? '创建账号' : '请先勾选协议'}
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">
        {agreed ? '已同意协议，可以提交' : '未勾选时点提交，复选框会抖动提醒'}
      </p>
    </div>
  );
}
