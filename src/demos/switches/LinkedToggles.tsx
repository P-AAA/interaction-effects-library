import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 开关联动
 * 打开主开关时两个子开关依次弹入并自动开启，关闭主开关时子开关依次收起
 */
const SUBS = ['推送通知', '声音提醒'];

export default function LinkedToggles() {
  const [master, setMaster] = useState(false);
  const [subs, setSubs] = useState([false, false]);

  const toggleMaster = () => {
    const next = !master;
    setMaster(next);
    setSubs([next, next]);
  };
  const toggleSub = (i: number) => {
    setSubs((s) => {
      const next = [...s];
      next[i] = !next[i];
      return next;
    });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <button
        type="button"
        role="switch"
        aria-checked={master}
        onClick={toggleMaster}
        className={`flex w-full max-w-[240px] items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold shadow-sm transition-colors duration-200 ${
          master ? 'bg-sky-500 text-white' : 'bg-white text-neutral-800'
        }`}
      >
        全部通知
        <span className={`relative h-6 w-11 rounded-full p-0.5 ${master ? 'bg-white/30' : 'bg-neutral-200'}`}>
          <motion.span
            className="block h-5 w-5 rounded-full bg-white shadow"
            animate={{ x: master ? 20 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </span>
      </button>
      {SUBS.map((label, i) => (
        <motion.button
          key={label}
          type="button"
          role="switch"
          aria-checked={subs[i]}
          onClick={() => toggleSub(i)}
          className="flex w-full max-w-[240px] items-center justify-between rounded-xl bg-white px-4 py-2.5 text-sm text-neutral-700 shadow-sm"
          initial={false}
          animate={{ opacity: master ? 1 : 0.35, x: master ? 0 : -12, scale: master ? 1 : 0.96 }}
          transition={{ delay: master ? 0.08 + i * 0.1 : 0, type: 'spring', stiffness: 400, damping: 26 }}
        >
          {label}
          <span className={`relative h-5 w-9 rounded-full p-0.5 ${subs[i] ? 'bg-sky-500' : 'bg-neutral-200'}`}>
            <motion.span
              className="block h-4 w-4 rounded-full bg-white shadow"
              animate={{ x: subs[i] ? 16 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </span>
        </motion.button>
      ))}
      <p className="text-xs text-neutral-500">主开关控制全部 · 子开关可单独切换</p>
    </div>
  );
}
