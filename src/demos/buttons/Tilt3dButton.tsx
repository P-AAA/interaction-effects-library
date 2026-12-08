import { useState } from 'react';
import { motion } from 'framer-motion';
export default function Tilt3dButton() {
  const [r, setR] = useState({ x: 0, y: 0 });
  const move = (e: React.MouseEvent<HTMLButtonElement>) => { const b = e.currentTarget.getBoundingClientRect(); const px = (e.clientX - b.left) / b.width - 0.5; const py = (e.clientY - b.top) / b.height - 0.5; setR({ x: -py * 18, y: px * 18 }); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onMouseMove={move} onMouseLeave={() => setR({ x: 0, y: 0 })} whileTap={{ scale: 0.96 }} style={{ transform: 'perspective(600px) rotateX(' + r.x + 'deg) rotateY(' + r.y + 'deg)' }} transition={{ duration: 0.15 }} className="rounded-2xl bg-gradient-to-br from-sky-500 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-xl">
        移动光标倾斜我
      </motion.button>
      <p className="text-xs text-neutral-500">光标在按钮上移动，按钮最大倾斜 18° 跟随光标</p>
    </div>
  );
}
