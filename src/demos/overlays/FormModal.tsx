import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 表单弹窗
 * 弹窗从下方 16px 上浮淡入；填写后提交，按钮变加载态 800ms，
 * 随后整窗切换为成功态（打勾 + 完成文案）
 */
export default function FormModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!name.trim() || saving) return;
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setDone(true);
    }, 800);
  };

  const close = () => {
    setOpen(false);
    setDone(false);
    setName('');
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          新建项目
        </button>
        <p className="text-xs text-neutral-500">表单弹窗 · 提交后切换成功态</p>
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
              onClick={close}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-64 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, x: '-50%', y: 'calc(-50% + 16px)' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.95, x: '-50%', y: 'calc(-50% + 12px)' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {done ? (
                <div className="py-4 text-center">
                  <motion.div
                    className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-xl text-emerald-600"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    ✓
                  </motion.div>
                  <p className="mt-3 text-sm font-semibold">项目「{name}」已创建</p>
                  <button
                    type="button"
                    onClick={close}
                    className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
                  >
                    完成
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-sm font-semibold">新建项目</p>
                  <label className="mt-3 block text-xs text-neutral-500">
                    项目名称
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="输入名称，如 官网改版"
                      className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-neutral-900"
                    />
                  </label>
                  <label className="mt-2 block text-xs text-neutral-500">
                    负责人
                    <input
                      defaultValue="林小北"
                      className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-neutral-900"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={submit}
                    disabled={!name.trim()}
                    className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white disabled:opacity-40"
                  >
                    {saving ? '创建中…' : '创建项目'}
                  </button>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
