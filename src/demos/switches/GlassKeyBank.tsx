import { useState } from 'react';

/**
 * 玻璃按键选择组：四个磨砂玻璃按键纵向排列，点击后选中键 300ms 内亮起，
 * 右侧指示灯同步变绿。
 */
const KEYS = [
  { label: 'A', desc: '自动模式' },
  { label: 'B', desc: '节能模式' },
  { label: 'C', desc: '性能模式' },
  { label: 'D', desc: '静音模式' },
];

export default function GlassKeyBank() {
  const [idx, setIdx] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex flex-col gap-1.5 rounded-2xl bg-gradient-to-b from-sky-200/60 to-indigo-200/60 p-2 shadow-inner">
        {KEYS.map((k, i) => (
          <button
            key={k.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`flex w-36 items-center gap-3 rounded-xl px-3 py-2 text-left backdrop-blur transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              i === idx ? 'bg-white/80 shadow-md ring-1 ring-white' : 'bg-white/30 hover:bg-white/50'
            }`}
          >
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm font-bold transition-colors duration-300 ${
                i === idx ? 'bg-sky-500 text-white' : 'bg-white/70 text-neutral-600'
              }`}
            >
              {k.label}
            </span>
            <span className="text-xs font-medium text-neutral-700">{k.desc}</span>
            <span
              className={`ml-auto h-2 w-2 rounded-full transition-colors duration-300 ${
                i === idx ? 'bg-emerald-500' : 'bg-neutral-300'
              }`}
            />
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">玻璃按键组 · 选中键 300ms 亮起 · 指示灯同步</p>
    </div>
  );
}
