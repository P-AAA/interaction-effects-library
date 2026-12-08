import { useState } from 'react';

/**
 * 卡片边框描绘
 * 悬停时一道 2px 蓝色描边沿卡片边缘顺时针描绘一圈（stroke-dashoffset 840 → 0，0.8s），
 * 移出后描边反向擦除
 */
export default function CardBorderDraw() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative w-64 cursor-pointer rounded-2xl bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <rect
            x="1"
            y="1"
            width="254"
            height="158"
            rx="16"
            fill="none"
            stroke="#0284c7"
            strokeWidth="2"
            strokeDasharray="840"
            strokeDashoffset={hover ? 0 : 840}
            style={{ transition: 'stroke-dashoffset .8s ease-in-out' }}
          />
        </svg>
        <p className="text-2xl text-sky-600">▭</p>
        <p className="mt-2 font-semibold">卡片边框描绘</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">悬停时蓝色描边沿边缘顺时针画满一圈，0.8s 完成；移出后反向擦除。</p>
      </div>
    </div>
  );
}
