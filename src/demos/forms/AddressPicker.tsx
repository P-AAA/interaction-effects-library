import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 地区选择器
 * 省 / 市 / 区三级联动，选上级后下级列表刷新并重置
 */
const DATA: Record<string, Record<string, string[]>> = {
  浙江省: { 杭州市: ['西湖区', '余杭区', '滨江区'], 宁波市: ['海曙区', '鄞州区', '江北区'] },
  江苏省: { 南京市: ['玄武区', '秦淮区', '江宁区'], 苏州市: ['姑苏区', '吴中区', '昆山市'] },
  广东省: { 广州市: ['天河区', '越秀区', '海珠区'], 深圳市: ['南山区', '福田区', '宝安区'] },
};

export default function AddressPicker() {
  const [province, setProvince] = useState('浙江省');
  const [city, setCity] = useState('杭州市');
  const [district, setDistrict] = useState('西湖区');
  const [open, setOpen] = useState(false);

  const provinces = Object.keys(DATA);
  const cities = Object.keys(DATA[province]);
  const districts = DATA[province][city];

  const pickProvince = (p: string) => {
    setProvince(p);
    const firstCity = Object.keys(DATA[p])[0];
    setCity(firstCity);
    setDistrict(DATA[p][firstCity][0]);
  };
  const pickCity = (c: string) => {
    setCity(c);
    setDistrict(DATA[province][c][0]);
  };

  const col = (title: string, list: string[], active: string, onPick: (v: string) => void) => (
    <div className="flex-1">
      <p className="mb-1 text-center text-xs font-medium text-neutral-400">{title}</p>
      <div className="max-h-36 overflow-y-auto">
        {list.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => onPick(v)}
            className={
              'block w-full rounded-lg py-1.5 text-center text-sm transition active:scale-95 ' +
              (v === active ? 'bg-sky-500 font-semibold text-white' : 'text-neutral-700 hover:bg-neutral-100')
            }
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={
          'flex w-full max-w-xs items-center justify-between rounded-xl border bg-white px-3 py-2.5 text-sm outline-none transition ' +
          (open ? 'border-sky-500 ring-2 ring-sky-200' : 'border-neutral-300 hover:border-neutral-400')
        }
      >
        <span className="text-neutral-900">
          {province} {city} {district}
        </span>
        <span className="text-neutral-400">▾</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-[calc(50%+28px)] z-10 flex w-full max-w-xs origin-top gap-2 rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl"
          >
            {col('省', provinces, province, pickProvince)}
            {col('市', cities, city, pickCity)}
            {col('区', districts, district, (d) => {
              setDistrict(d);
              setOpen(false);
            })}
          </motion.div>
        )}
      </AnimatePresence>
      <p className="text-xs text-neutral-500">三级联动：改省份后市、区自动重置</p>
    </div>
  );
}
