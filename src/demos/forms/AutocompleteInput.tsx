import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 自动完成输入
 * 边输入边匹配城市名，选中后填入并收起，匹配字高亮显示
 */
const CITIES = ['北京', '上海', '深圳', '广州', '杭州', '成都', '武汉', '南京', '西安', '重庆', '苏州', '天津'];

export default function AutocompleteInput() {
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const list = CITIES.filter((c) => value.trim() && c.includes(value.trim())).slice(0, 6);

  const highlight = (city: string) => {
    const idx = city.indexOf(value.trim());
    if (idx < 0) return city;
    return (
      <>
        {city.slice(0, idx)}
        <span className="font-semibold text-sky-600">{city.slice(idx, idx + value.trim().length)}</span>
        {city.slice(idx + value.trim().length)}
      </>
    );
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          placeholder="输入城市名，如“上”"
          className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
        <AnimatePresence>
          {open && list.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="absolute left-4 right-4 top-[calc(50%+28px)] z-10 mx-auto w-full max-w-xs origin-top overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
            >
              {list.map((city) => (
                <li key={city}>
                  <button
                    type="button"
                    onMouseDown={() => {
                      setValue(city);
                      setOpen(false);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-neutral-700 transition hover:bg-sky-50"
                  >
                    <span className="text-neutral-400">⌖</span>
                    {highlight(city)}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">
        {value ? (list.length ? '匹配到 ' + list.length + ' 个城市' : '没有匹配的城市') : '输入 1 个字即可自动补全'}
      </p>
    </div>
  );
}
