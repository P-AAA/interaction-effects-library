import { motion } from 'framer-motion';
export default function GlowPulseButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.96 }} animate={{ boxShadow: ['0 0 0px rgba(168,85,247,0.0)', '0 0 32px rgba(168,85,247,0.65)', '0 0 0px rgba(168,85,247,0.0)'] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} className="rounded-2xl bg-purple-600 px-8 py-3.5 text-sm font-semibold text-white">
        开始创作
      </motion.button>
      <p className="text-xs text-neutral-500">紫色辉光每 1.8s 呼吸一次，从 0 扩到 32px 再收回</p>
    </div>
  );
}
