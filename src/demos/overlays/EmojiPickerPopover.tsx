import { useState } from 'react';

const EMOJIS = ['😀', '😂', '😍', '🤔', '😢', '😡', '👍', '🎉', '🔥', '✨', '💡', '🚀'];

/**
 * 表情选择气泡
 * 点击按钮后表情面板 180ms 内从 scale(0.95) + 下移 4px 放大淡入，
 * 悬停表情 120ms 内放大到 1.3 倍；点选后表情落入按钮并关闭面板
 */
export default function EmojiPickerPopover() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('😀');

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-sm">
        <span className="text-sm text-neutral-500">此刻心情：</span>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-xl transition-transform duration-150 hover:scale-110 active:scale-95"
          >
            {picked}
          </button>
          <div
            className={`absolute bottom-full left-1/2 z-10 mb-2 w-44 -translate-x-1/2 rounded-2xl border border-neutral-100 bg-white p-2 shadow-xl transition-all duration-[180ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-1 scale-95 opacity-0'}`}
          >
            <div className="grid grid-cols-6 gap-1">
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => {
                    setPicked(e);
                    setOpen(false);
                  }}
                  className="flex h-8 items-center justify-center rounded-lg text-lg transition-transform duration-[120ms] hover:scale-[1.3] hover:bg-neutral-100"
                >
                  {e}
                </button>
              ))}
            </div>
            <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-white" />
          </div>
        </div>
        <span className="text-sm font-medium">今天过得不错</span>
      </div>
      <p className="mt-4 text-xs text-neutral-400">点表情打开选择气泡</p>
    </div>
  );
}
