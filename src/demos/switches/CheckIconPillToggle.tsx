import { useState } from 'react';

/**
 * 勾选图标胶囊开关：开启后滑块内的对勾用 stroke-dashoffset 在 300ms 内
 * 一笔描绘出来，延迟 100ms 等滑块先到位。
 */
export default function CheckIconPillToggle() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={`relative h-9 w-20 rounded-full px-1 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          on ? 'bg-[#1175c7]' : 'bg-neutral-300'
        }`}
      >
        <span
          className={`grid h-7 w-7 place-items-center rounded-full bg-white shadow transition-transform duration-300 ${
            on ? 'translate-x-11' : 'translate-x-0'
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#1175c7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M4 12.5l5 5L20 6.5"
              strokeDasharray="24"
              strokeDashoffset={on ? 0 : 24}
              style={{ transition: 'stroke-dashoffset 300ms ease 100ms' }}
            />
          </svg>
        </span>
      </button>
      <p className="text-xs text-neutral-500">开启后对勾 300ms 描边绘出 · 延迟 100ms</p>
    </div>
  );
}
