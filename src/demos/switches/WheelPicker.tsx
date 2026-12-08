import { useEffect, useRef, useState } from 'react';

/**
 * 滚轮选择器：iOS 风格滚轮，滚动靠浏览器惯性，松手后 scroll-snap 吸附到整行，
 * 居中行放大加粗，上下行渐隐。
 */
const VALUES = Array.from({ length: 12 }, (_, i) => i + 1);

export default function WheelPicker() {
  const [value, setValue] = useState(6);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = (6 - 1) * 32;
  }, []);
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const idx = Math.round(el.scrollTop / 32);
    setValue(VALUES[Math.max(0, Math.min(VALUES.length - 1, idx))]);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-32 w-24 overflow-hidden rounded-xl bg-neutral-100 ring-1 ring-neutral-200">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-8 -translate-y-1/2 border-y border-sky-400 bg-sky-400/10" />
        <div
          ref={ref}
          onScroll={onScroll}
          className="h-full snap-y snap-mandatory overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="h-12" />
          {VALUES.map((v) => (
            <div
              key={v}
              className={`flex h-8 snap-center items-center justify-center text-sm transition-all duration-200 ${
                v === value ? 'font-bold text-neutral-900' : 'scale-90 text-neutral-400'
              }`}
            >
              {v}
            </div>
          ))}
          <div className="h-12" />
        </div>
      </div>
      <p className="text-xs text-neutral-500">选中 {value} · 滚动惯性 + snap 吸附 · 居中行放大 200ms</p>
    </div>
  );
}
