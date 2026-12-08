import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 登录弹窗
 * 弹窗从 scale(0.92) 弹入；密码可见开关切换时眼睛图标翻转；
 * 账号密码都填了才能登录，登录后显示欢迎态
 */
export default function LoginModal() {
  const [open, setOpen] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [account, setAccount] = useState('');
  const [pw, setPw] = useState('');
  const [logged, setLogged] = useState(false);
  const canLogin = account.trim() !== '' && pw.trim() !== '';

  const close = () => {
    setOpen(false);
    setLogged(false);
    setAccount('');
    setPw('');
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {logged ? '已登录 · 退出' : '登录'}
        </button>
        <p className="text-xs text-neutral-500">{logged ? '欢迎回来，林小北' : '登录弹窗 · 填入账号密码后可登录'}</p>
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
              className="absolute left-1/2 top-1/2 w-64 rounded-2xl bg-white p-5 shadow-2xl"
              initial={{ opacity: 0, scale: 0.92, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-base font-semibold">欢迎回来</p>
                  <p className="mt-0.5 text-[11px] text-neutral-400">登录后继续使用案例库</p>
                </div>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={close}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100"
                >
                  ✕
                </button>
              </div>
              <input
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="手机号 / 邮箱"
                className="mt-4 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-neutral-900"
              />
              <div className="relative mt-2">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  placeholder="密码"
                  className="w-full rounded-lg border border-neutral-200 px-3 py-2 pr-10 text-sm outline-none focus:border-neutral-900"
                />
                <button
                  type="button"
                  aria-label={showPw ? '隐藏密码' : '显示密码'}
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-neutral-400"
                >
                  {showPw ? '◉' : '○'}
                </button>
              </div>
              <button
                type="button"
                disabled={!canLogin}
                onClick={() => {
                  setLogged(true);
                  close();
                }}
                className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white disabled:opacity-40"
              >
                登录
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
