import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 网格选择器
 * 3×3 图标网格单选，点击后选中格放大 1.12 倍、背景变蓝并弹出 ✓ 徽章
 */
const ITEMS = [
  { icon: '⌂', label: '首页' },
  { icon: '⌕', label: '搜索' },
  { icon: '✉', label: '消息' },
  { icon: '♪', label: '音乐' },
  { icon: '☰', label: '菜单' },
  { icon: '☆', label: '收藏' },
  { icon: '⚙', label: '设置' },
  { icon: '◐', label: '相册' },
  { icon: '✎', label: '笔记' },
];

export default function GridPicker() {
  const [sel, setSel] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="grid grid-cols-3 gap-2">
        {ITEMS.map((item, i) => (
          <motion.button
            key={item.label}
            type="button"
            onClick={() => setSel(i)}
            whileTap={{ scale: 0.92 }}
            animate={{ scale: sel === i ? 1.12 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className={`relative flex h-16 w-16 flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors duration-150 ${
              sel === i ? 'bg-sky-500 text-white shadow-lg' : 'bg-white text-neutral-600 ring-1 ring-neutral-200'
            }`}
          >
            {sel === i && (
              <motion.span
                className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] text-white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
              >
                ✓
              </motion.span>
            )}
            <span className="text-lg leading-none">{item.icon}</span>
            <span className="text-[10px]">{item.label}</span>
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">已选：{ITEMS[sel].label} · 点击网格切换</p>
    </div>
  );
}
