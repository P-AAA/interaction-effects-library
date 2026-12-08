import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 富文本工具栏
 * 点 B / I / U 切换加粗斜体下划线，选中态按钮变蓝，预览区实时生效
 */
export default function RichTextToolbar() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [size, setSize] = useState(16);
  const [text, setText] = useState('在这里输入文字，工具栏效果实时预览');

  const btn = (active: boolean) =>
    'flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold transition active:scale-90 ' +
    (active ? 'bg-sky-500 text-white' : 'bg-white text-neutral-700 hover:bg-neutral-100');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-1 rounded-t-xl border border-neutral-200 border-b-0 bg-neutral-50 px-2 py-1.5">
          <button type="button" aria-pressed={bold} onClick={() => setBold((b) => !b)} className={btn(bold)}>
            B
          </button>
          <button type="button" aria-pressed={italic} onClick={() => setItalic((i) => !i)} className={btn(italic)}>
            <span className="italic">I</span>
          </button>
          <button type="button" aria-pressed={underline} onClick={() => setUnderline((u) => !u)} className={btn(underline)}>
            <span className="underline">U</span>
          </button>
          <span className="mx-1 h-5 w-px bg-neutral-300" />
          <button
            type="button"
            onClick={() => setSize((s) => Math.max(12, s - 2))}
            aria-label="减小字号"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm text-neutral-700 hover:bg-neutral-100 active:scale-90"
          >
            A−
          </button>
          <button
            type="button"
            onClick={() => setSize((s) => Math.min(24, s + 2))}
            aria-label="增大字号"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm text-neutral-700 hover:bg-neutral-100 active:scale-90"
          >
            A＋
          </button>
          <span className="ml-auto text-xs tabular-nums text-neutral-400">{size}px</span>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-b-xl border border-neutral-200 bg-white px-3 py-2.5 outline-none transition focus:border-sky-500"
          style={{ fontWeight: bold ? 700 : 400, fontStyle: italic ? 'italic' : 'normal', textDecoration: underline ? 'underline' : 'none', fontSize: size }}
        />
      </div>
      <motion.p
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 0.3 }}
        className="text-xs text-neutral-500"
      >
        {bold ? '加粗' : '常规'}
        {italic ? ' · 斜体' : ''}
        {underline ? ' · 下划线' : ''} · 字号 {size}px
      </motion.p>
    </div>
  );
}
