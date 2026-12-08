import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 行内编辑输入框
 * 文字就地变成输入框，回车保存、Esc 取消，保存时打勾确认
 */
export default function InlineEditInput() {
  const [value, setValue] = useState('我的项目名称');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saved, setSaved] = useState(false);

  function save() {
    const next = draft.trim() || value;
    setValue(next);
    setDraft(next);
    setEditing(false);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1200);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      {editing ? (
        <motion.div
          initial={{ scale: 0.97, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="flex w-full max-w-xs items-center gap-2 rounded-xl border border-sky-500 bg-white px-3 py-2 shadow-[0_0_0_3px_rgba(14,165,233,0.2)]"
        >
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save();
              if (e.key === 'Escape') {
                setDraft(value);
                setEditing(false);
              }
            }}
            onBlur={save}
            className="min-w-0 flex-1 text-sm text-neutral-900 outline-none"
          />
          <span className="text-xs text-neutral-400">↵ 保存 · Esc 取消</span>
        </motion.div>
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="group flex w-full max-w-xs items-center gap-2 rounded-xl border border-transparent px-3 py-2 text-left text-sm font-medium text-neutral-900 transition-colors duration-150 hover:border-neutral-300 hover:bg-white"
        >
          <span className="flex-1">{value}</span>
          <span className="text-xs text-neutral-400 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            ✎ 点击编辑
          </span>
        </button>
      )}
      <p className="text-xs text-neutral-500">
        {saved ? '✓ 已保存为「' + value + '」' : '点文字就地编辑，180ms 淡入为输入框'}
      </p>
    </div>
  );
}
