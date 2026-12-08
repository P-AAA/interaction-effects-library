import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 多选标签组
 * 点标签切换选中态，选中标签变蓝并上浮，底部汇总已选
 */
const TAGS = ['设计', '动效', '前端', '产品', '运营', '数据', '插画', '视频'];

export default function MultiSelectTags() {
  const [selected, setSelected] = useState<string[]>(['设计', '动效']);

  const toggle = (tag: string) =>
    setSelected((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-xs flex-wrap justify-center gap-2">
        {TAGS.map((tag) => {
          const active = selected.includes(tag);
          return (
            <motion.button
              key={tag}
              type="button"
              whileTap={{ scale: 0.9 }}
              animate={{ y: active ? -2 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              onClick={() => toggle(tag)}
              aria-pressed={active}
              className={
                'rounded-full border px-3.5 py-1.5 text-sm transition-colors ' +
                (active
                  ? 'border-sky-500 bg-sky-500 font-medium text-white shadow-md shadow-sky-200'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400')
              }
            >
              {tag}
            </motion.button>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">
        已选 {selected.length} 个：{selected.length ? selected.join('、') : '未选'}
      </p>
    </div>
  );
}
