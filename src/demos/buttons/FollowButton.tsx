import { useState } from 'react';
import { motion } from 'framer-motion';
export default function FollowButton() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onClick={() => setOn(!on)} whileTap={{ scale: 0.95 }} animate={{ backgroundColor: on ? '#e5e5e5' : '#ef4444', color: on ? '#525252' : '#ffffff' }} transition={{ duration: 0.25 }} className="rounded-full px-7 py-2.5 text-sm font-semibold shadow-sm">
        {on ? '✓ 已关注' : '+ 关注'}
      </motion.button>
      <p className="text-xs text-neutral-500">点击 0.25s 在红底关注与灰底已关注之间切换</p>
    </div>
  );
}
