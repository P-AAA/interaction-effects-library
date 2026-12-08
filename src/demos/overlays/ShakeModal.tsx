import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 抖动弹窗
 * 邀请码为空时点提交，弹窗左右抖动 400ms（x: 0,-10,10,-8,8,-4,0），
 * 输入框边框变红并显示错误提示；填入后恢复
 */
export default function ShakeModal() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [shake, setShake] = useState(0);
  const [error, setError] = useState(false);

  const submit = () => {
    if (!code.trim()) {
      setError(true);
      setShake((s) => s + 1);
      return;
    }
    setOpen(false);
    setError(false);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          输入邀请码
        </button>
        <p className="text-xs text-neutral-500">留空提交时弹窗会左右抖动提示</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key={shake}
              className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: shake > 0 ? ['-50%', 'calc(-50% - 10px)', 'calc(-50% + 10px)', 'calc(-50% - 8px)', 'calc(-50% + 8px)', 'calc(-50% - 4px)', '-50%'] : '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              transition={{ duration: shake > 0 ? 0.4 : 0.2 }}
            >
              <p className="text-sm font-semibold">输入邀请码</p>
              <input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError(false);
                }}
                placeholder="如 ABC-1234"
                className={
                  'mt-3 w-full rounded-lg border px-3 py-2 text-sm outline-none ' +
                  (error ? 'border-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-neutral-900')
                }
              />
              {error && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1.5 text-[11px] text-red-500">
                  邀请码不能为空
                </motion.p>
              )}
              <button
                type="button"
                onClick={submit}
                className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
              >
                提交
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
