import { useState } from 'react';

/**
 * 主开关级联：主开关翻动后三个子开关以 80ms 间隔依次跟随，
 * 子开关不一致时主开关显示琥珀色半选态。
 */
const CHILDREN = ['客厅灯', '卧室灯', '走廊灯'];

function MiniSwitch({
  checked,
  mixed,
  onClick,
  label,
}: {
  checked: boolean;
  mixed?: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onClick}
      className={`relative h-6 w-11 shrink-0 rounded-full p-0.5 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-500 ${
        mixed ? 'bg-amber-500' : checked ? 'bg-emerald-500' : 'bg-neutral-300'
      }`}
    >
      <span
        className={`block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
          mixed ? 'translate-x-[10px]' : checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function MasterSwitchCascade() {
  const [kids, setKids] = useState([false, false, false]);
  const allOn = kids.every(Boolean);
  const someOn = kids.some(Boolean);
  const toggleMaster = () => {
    const target = !allOn;
    CHILDREN.forEach((_, i) => {
      window.setTimeout(() => {
        setKids((prev) => {
          const next = [...prev];
          next[i] = target;
          return next;
        });
      }, i * 80);
    });
  };
  const toggleKid = (i: number) =>
    setKids((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="w-48 rounded-2xl bg-neutral-100 p-3 ring-1 ring-neutral-200">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
          <span className="text-sm font-medium text-neutral-800">全部灯光</span>
          <MiniSwitch checked={allOn} mixed={someOn && !allOn} onClick={toggleMaster} label="全部灯光" />
        </div>
        {CHILDREN.map((c, i) => (
          <div key={c} className="flex items-center justify-between py-2 last:pb-0">
            <span className="text-xs text-neutral-600">{c}</span>
            <MiniSwitch checked={kids[i]} onClick={() => toggleKid(i)} label={c} />
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">主开关翻动 · 子开关 80ms 间隔依次跟随</p>
    </div>
  );
}
