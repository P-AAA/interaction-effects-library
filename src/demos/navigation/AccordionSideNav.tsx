import { useState } from 'react';

/**
 * 手风琴侧边导航
 * 点击分组标题展开子菜单：grid-template-rows 0fr→1fr 在 300ms 内平滑撑开，
 * 箭头旋转 90°，同时只允许一个分组展开
 */
const GROUPS = [
  { title: '工作台', items: ['总览', '我的项目', '收藏夹'] },
  { title: '内容库', items: ['文章', '视频', '图片'] },
  { title: '设置', items: ['账号', '通知', '外观'] },
];

export default function AccordionSideNav() {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="w-56 rounded-2xl bg-neutral-900 p-2 text-sm text-neutral-300">
        {GROUPS.map((g, gi) => {
          const isOpen = open === gi;
          return (
            <div key={g.title}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : gi)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-medium text-white hover:bg-white/10"
              >
                {g.title}
                <span
                  className={`text-xs text-neutral-400 transition-transform duration-300 ${
                    isOpen ? 'rotate-90' : ''
                  }`}
                >
                  ›
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  {g.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="block w-full rounded-lg px-3 py-2 pl-7 text-left text-neutral-400 hover:bg-white/10 hover:text-white"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </nav>
      <p className="text-xs text-neutral-500">点击分组展开子菜单 · 箭头旋转 90° · 300ms</p>
    </div>
  );
}
