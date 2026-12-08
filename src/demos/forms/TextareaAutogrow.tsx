import { useEffect, useRef, useState } from 'react';

/**
 * 自适应文本框
 * 随内容增高，输入越多框越高，最多长到 160px 后内部滚动
 */
export default function TextareaAutogrow() {
  const [value, setValue] = useState('第一行\n');
  const ref = useRef<HTMLTextAreaElement>(null);

  const resize = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(160, el.scrollHeight) + 'px';
  };

  const lines = value.split('\n').length;

  useEffect(() => {
    resize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <textarea
        ref={ref}
        value={value}
        rows={1}
        onChange={(e) => {
          setValue(e.target.value);
          resize();
        }}
        onFocus={resize}
        placeholder="输入文字，文本框会随内容增高…"
        className="w-full max-w-xs resize-none overflow-y-auto rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm leading-relaxed text-neutral-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
      />
      <p className="text-xs text-neutral-500">
        {lines} 行 · {value.length} 字 · 高度随内容自适应，上限 160px
      </p>
    </div>
  );
}
