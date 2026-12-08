import { useState } from 'react';

/**
 * 勾选描边复选框
 * 点击后 SVG 对勾按 stroke-dashoffset 在 0.35s 内描绘出来
 */
export default function CheckboxDraw() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => setChecked(!checked)}
        className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg border-2 transition-colors duration-200"
          style={{
            borderColor: checked ? '#0ea5e9' : '#d4d4d4',
            background: checked ? '#e0f2fe' : '#ffffff',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 12.5 L9.5 18 L20 6.5"
              stroke="#0284c7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="30"
              strokeDashoffset={checked ? 0 : 30}
              opacity={checked ? 1 : 0}
              style={{ transition: 'stroke-dashoffset 350ms ease-out, opacity 200ms ease' }}
            />
          </svg>
        </span>
        <span className="text-sm font-medium text-neutral-700">
          我已阅读并同意服务条款
        </span>
      </button>
      <p className="text-xs text-neutral-500">点击勾选 · 对勾描边 0.35s 画出</p>
    </div>
  );
}
