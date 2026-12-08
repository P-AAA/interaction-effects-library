import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STARS = [1, 2, 3, 4, 5];
const PARTICLES = [0, 1, 2, 3, 4, 5, 6, 7];

/**
 * 评分提交反馈
 * 点亮星星后提交，星星处爆出 8 颗金色粒子并弹出感谢提示
 */
export default function RatingSubmitFeedback() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => { if (timer.current) window.clearTimeout(timer.current); };
  }, []);

  const submit = () => {
    if (rating === 0) return;
    setSubmitted(true);
    timer.current = window.setTimeout(() => setSubmitted(false), 2200);
  };
  const shown = hover || rating;

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-5">
      <p className="text-sm text-neutral-500">为本次体验打个分吧</p>
      <div className="relative flex gap-1">
        {STARS.map((s) => (
          <motion.button key={s} type="button" onClick={() => setRating(s)} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} whileTap={{ scale: 1.25 }} className="text-4xl outline-none focus-visible:ring-2 focus-visible:ring-amber-400" aria-label={'评 ' + s + ' 星'}>
            <span className={s <= shown ? 'text-amber-400' : 'text-neutral-300'}>★</span>
          </motion.button>
        ))}
        <AnimatePresence>
          {submitted && PARTICLES.map((i) => {
            const angle = (i / PARTICLES.length) * Math.PI * 2;
            return (
              <motion.span key={i} className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-amber-400" initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={{ x: Math.cos(angle) * 72, y: Math.sin(angle) * 72 - 12, opacity: 0, scale: 0.4 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }} />
            );
          })}
        </AnimatePresence>
      </div>
      <button type="button" onClick={submit} disabled={rating === 0} className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-amber-400">提交评分</button>
      <AnimatePresence>
        {submitted && (
          <motion.p className="text-sm font-semibold text-amber-600" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            感谢你的 {rating} 星好评！
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
