import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 提及输入框
 * 输入 @ 弹出成员列表，点选插入蓝色 @提及，提及以整体芯片显示
 */
const MEMBERS = ['小明', '小红', '阿强', '莉莉', '大伟', '小美'];

export default function MentionInput() {
  const [value, setValue] = useState('大家好，');
  const [open, setOpen] = useState(false);

  const atPos = value.lastIndexOf('@');
  const query = atPos >= 0 ? value.slice(atPos + 1) : '';
  const show = open && atPos >= 0 && !/\s/.test(query);
  const list = MEMBERS.filter((m) => m.includes(query));

  const insert = (name: string) => {
    setValue(value.slice(0, atPos) + '@' + name + ' ' + value.slice(atPos + 1 + query.length));
    setOpen(false);
  };

  const parts = value.split(/(@[^\s@]+)/g);

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="rounded-xl border border-neutral-300 bg-white px-3 py-2.5 transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
          <div className="pointer-events-none min-h-6 text-sm leading-6">
            {parts.map((p, i) =>
              p.startsWith('@') ? (
                <span key={i} className="rounded bg-sky-100 px-1 font-medium text-sky-700">
                  {p}
                </span>
              ) : (
                <span key={i} className="text-neutral-900">
                  {p || ' '}
                </span>
              ),
            )}
          </div>
          <textarea
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setOpen(e.target.value.includes('@'));
            }}
            onFocus={() => setOpen(value.includes('@'))}
            rows={2}
            placeholder="输入 @ 提及同事"
            className="mt-1 w-full resize-none text-sm outline-none"
          />
        </div>
        <AnimatePresence>
          {show && list.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="absolute left-4 right-4 top-[calc(50%+28px)] z-10 mx-auto w-full max-w-xs origin-top overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
            >
              {list.map((m) => (
                <li key={m}>
                  <button
                    type="button"
                    onMouseDown={() => insert(m)}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-neutral-700 transition hover:bg-sky-50"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-xs font-semibold text-sky-700">
                      {m[0]}
                    </span>
                    {m}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">输入 @ 弹出成员列表，点选插入提及</p>
    </div>
  );
}
