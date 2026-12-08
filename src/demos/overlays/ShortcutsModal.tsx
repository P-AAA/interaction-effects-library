import { useState } from 'react';

const KEYS = [
  { keys: ['⌘', 'K'], desc: '打开全局搜索' },
  { keys: ['⌘', 'S'], desc: '保存当前修改' },
  { keys: ['⌘', 'Z'], desc: '撤销上一步操作' },
  { keys: ['⌘', 'Shift', 'P'], desc: '打开命令面板' },
  { keys: ['Esc'], desc: '关闭当前弹窗' },
];

/**
 * 快捷键弹窗
 * 弹窗 220ms 内从 scale(0.94) + 下移 8px 放大回正；快捷键行从第一个起
 * 各错开 30ms 淡入上浮，kbd 按键带立体下边框
 */
export default function ShortcutsModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        查看快捷键
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-2xl transition-all duration-[220ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-2 scale-[0.94] opacity-0'}`}
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">键盘快捷键</p>
          <button type="button" onClick={() => setOpen(false)} className="text-sm text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>
        <div className="mt-3 space-y-1">
          {KEYS.map((k, i) => (
            <div
              key={k.desc}
              style={{ transitionDelay: `${i * 30}ms` }}
              className={`flex items-center justify-between rounded-lg px-2 py-2 transition-all duration-200 ${open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'} hover:bg-neutral-50`}
            >
              <span className="text-xs text-neutral-600">{k.desc}</span>
              <span className="flex gap-1">
                {k.keys.map((key) => (
                  <kbd
                    key={key}
                    className="rounded-md border border-neutral-200 border-b-2 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-neutral-700 shadow-sm"
                  >
                    {key}
                  </kbd>
                ))}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] text-neutral-400">按 Esc 可随时关闭本弹窗</p>
      </div>
    </div>
  );
}
