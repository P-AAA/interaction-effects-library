import type { SortKey } from '../lib/sort';

const OPTIONS: Array<{ key: SortKey; label: string }> = [
  { key: 'hot', label: '热度' },
  { key: 'favorites', label: '收藏最多' },
  { key: 'views', label: '浏览最多' },
  { key: 'clicks', label: '点击最多' },
  { key: 'newest', label: '最新' },
];

interface SortControlProps {
  value: SortKey;
  onChange: (k: SortKey) => void;
}

/**
 * 排序切换：受控组件，默认选中哪项由父组件控制（传 value='hot' 即默认热度）。
 * 样式与首页筛选 chips 一致。
 */
export default function SortControl({ value, onChange }: SortControlProps) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="排序方式">
      {OPTIONS.map((opt) => (
        <button
          key={opt.key}
          type="button"
          aria-pressed={value === opt.key}
          onClick={() => onChange(opt.key)}
          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition ${
            value === opt.key
              ? 'bg-neutral-900 text-white'
              : 'bg-white text-neutral-600 ring-1 ring-neutral-200 hover:ring-neutral-300'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
