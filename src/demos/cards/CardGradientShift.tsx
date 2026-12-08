import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片渐变流动
 * 悬停时卡片背景渐变在 0.8s 内由左向右流动（background-position 0% → 100%），
 * 文字由深灰变白，移出后渐变流回原位
 */
export default function CardGradientShift() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        animate={{ backgroundPosition: hover ? '100% 50%' : '0% 50%' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        style={{
          backgroundImage: 'linear-gradient(120deg, #fde68a, #fca5a5, #c4b5fd, #93c5fd, #fde68a)',
          backgroundSize: '300% 100%',
        }}
        className={'w-64 cursor-pointer rounded-2xl p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-colors duration-500 ' + (hover ? 'text-white' : 'text-neutral-800')}
      >
        <p className="text-2xl">◐</p>
        <p className="mt-2 font-semibold">卡片渐变流动</p>
        <p className={'mt-1 text-xs leading-5 ' + (hover ? 'text-white/85' : 'text-neutral-500')}>悬停时背景渐变在 0.8s 内从左向右流动，文字同步变白；移出后流回。</p>
      </motion.div>
    </div>
  );
}
