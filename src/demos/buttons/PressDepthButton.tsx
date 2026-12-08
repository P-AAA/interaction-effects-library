import { motion } from 'framer-motion';
export default function PressDepthButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ y: 5, boxShadow: '0 1px 0 rgba(0,0,0,0.25)' }} transition={{ duration: 0.12 }} className="rounded-2xl bg-amber-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_6px_0_rgba(0,0,0,0.25)]">
        按下去试试
      </motion.button>
      <p className="text-xs text-neutral-500">按压 0.12s 下沉 5px，底部阴影从 6px 压到 1px</p>
    </div>
  );
}
