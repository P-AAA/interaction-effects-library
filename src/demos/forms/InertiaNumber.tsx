import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 数字惯性减速
 * 点击拨动数字，获得初速度后按摩擦力减速，最终停稳在整数上
 */
export default function InertiaNumber() {
  const [value, setValue] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const velRef = useRef(0);
  const valRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const tick = () => {
      velRef.current *= 0.94;
      if (Math.abs(velRef.current) < 0.05) {
        velRef.current = 0;
        valRef.current = Math.round(valRef.current);
        setValue(valRef.current);
        setVelocity(0);
        return;
      }
      valRef.current += velRef.current;
      setValue(Math.round(valRef.current));
      setVelocity(velRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    if (velocity !== 0) rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [velocity !== 0]);

  const flick = (v: number) => {
    cancelAnimationFrame(rafRef.current);
    velRef.current = v;
    setVelocity(v);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <p className="text-xs text-neutral-500">点一下拨动数字，它会惯性减速停稳</p>
      <motion.div
        whileTap={{ scale: 0.96 }}
        className="rounded-2xl border border-neutral-200 bg-white px-8 py-4 text-center shadow-sm"
      >
        <span className="text-4xl font-bold tabular-nums text-neutral-900">{value}</span>
        <span className="ml-2 text-xs text-neutral-400">速度 {Math.abs(velocity).toFixed(1)}/帧</span>
      </motion.div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => flick(-(18 + Math.random() * 22))}
          className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-neutral-700 active:scale-95"
        >
          ◀ 向左甩
        </button>
        <button
          type="button"
          onClick={() => flick(18 + Math.random() * 22)}
          className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-neutral-700 active:scale-95"
        >
          向右甩 ▶
        </button>
        <button
          type="button"
          onClick={() => {
            cancelAnimationFrame(rafRef.current);
            velRef.current = 0;
            valRef.current = 0;
            setValue(0);
            setVelocity(0);
          }}
          className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50 active:scale-95"
        >
          归零
        </button>
      </div>
      <div className="h-1.5 w-48 overflow-hidden rounded-full bg-neutral-100">
        <div
          className="h-full rounded-full bg-sky-500 transition-[width] duration-75"
          style={{ width: Math.min(100, Math.abs(velocity) * 2.5) + '%' }}
        />
      </div>
    </div>
  );
}
