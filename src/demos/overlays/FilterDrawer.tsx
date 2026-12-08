import { useState } from 'react';

const GROUPS = [
  { key: 'price', label: '价格', options: ['¥0–100', '¥100–300', '¥300+'] },
  { key: 'brand', label: '品牌', options: ['北面', '优衣库', '无印良品'] },
  { key: 'color', label: '颜色', options: ['黑色', '白色', '米色'] },
];

/**
 * 筛选抽屉
 * 抽屉 300ms 内从左侧滑入；筛选项以胶囊芯片呈现，选中时 150ms 内
 * 背景变黑、文字变白；点「应用」后触发按钮上出现已选数量角标
 */
export default function FilterDrawer() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [applied, setApplied] = useState(0);

  const toggle = (opt: string) =>
    setPicked((list) => (list.includes(opt) ? list.filter((x) => x !== opt) : [...list, opt]));

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        筛选
        {applied > 0 && (
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
            {applied}
          </span>
        )}
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute bottom-0 left-0 top-0 flex w-60 flex-col bg-white shadow-2xl transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
          <p className="text-sm font-semibold">筛选</p>
          <button
            type="button"
            onClick={() => setPicked([])}
            className="text-xs text-sky-600"
          >
            清空
          </button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {GROUPS.map((g) => (
            <div key={g.key}>
              <p className="text-xs font-semibold text-neutral-500">{g.label}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {g.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggle(opt)}
                    className={`rounded-full border px-3 py-1 text-xs transition-all duration-150 ${picked.includes(opt) ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-neutral-100 p-4">
          <button
            type="button"
            onClick={() => {
              setApplied(picked.length);
              setOpen(false);
            }}
            className="w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white"
          >
            应用筛选{picked.length > 0 ? `（${picked.length}）` : ''}
          </button>
        </div>
      </div>
    </div>
  );
}
