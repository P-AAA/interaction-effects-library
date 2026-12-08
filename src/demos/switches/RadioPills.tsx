import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 单选药丸组
 * 四个药丸形选项单选，点击后选中项填充深色并带弹簧缩放，指示点同步移动
 */
const OPTS = ['全部', '待办', '进行中', '已完成'];

export default function RadioPills() {
  const [sel, setSel] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex flex-wrap justify-center gap-2">
        {OPTS.map((o, i) => (
          <motion.button
            key={o}
            type="button"
            onClick={() => setSel(i)}
            whileTap={{ scale: 0.92 }}
            animate={{ scale: sel === i ? 1.08 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
              sel === i ? 'bg-neutral-900 text-white shadow' : 'bg-white text-neutral-600 ring-1 ring-neutral-200'
            }`}
          >
            {o}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">当前筛选：{OPTS[sel]} · 点击药丸切换</p>
    </div>
  );
}
