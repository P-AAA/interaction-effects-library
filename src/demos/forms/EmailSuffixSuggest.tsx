import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 邮箱后缀补全
 * 输入 @ 后弹出常用域名后缀，点选自动补全并收起
 */
const DOMAINS = ['qq.com', '163.com', 'gmail.com', 'outlook.com', 'foxmail.com', '126.com'];

export default function EmailSuffixSuggest() {
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);

  const atIdx = value.indexOf('@');
  const prefix = atIdx >= 0 ? value.slice(0, atIdx) : value;
  const typed = atIdx >= 0 ? value.slice(atIdx + 1) : '';
  const show = open && atIdx >= 0 && prefix.length > 0;
  const list = DOMAINS.filter((d) => d.startsWith(typed));

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value.replace(/\s/g, ''));
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          placeholder="输入邮箱，输 @ 看后缀补全"
          className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
        <AnimatePresence>
          {show && list.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="absolute left-4 right-4 top-[calc(50%+28px)] z-10 mx-auto w-full max-w-xs origin-top overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
            >
              {list.map((d) => (
                <li key={d}>
                  <button
                    type="button"
                    onMouseDown={() => {
                      setValue(prefix + '@' + d);
                      setOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-neutral-700 transition hover:bg-sky-50"
                  >
                    {prefix}
                    <span className="font-medium text-sky-600">@{d}</span>
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">
        {atIdx >= 0 ? '已匹配 ' + list.length + ' 个域名后缀' : '先输入用户名，再输入 @'}
      </p>
    </div>
  );
}
