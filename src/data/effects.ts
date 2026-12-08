import PressBounce from '../demos/buttons/PressBounce';
import SpringToggle from '../demos/switches/SpringToggle';
import LiquidGlassDock from '../demos/navigation/LiquidGlassDock';
import MorphBurger from '../demos/navigation/MorphBurger';
import BottomDrawer from '../demos/overlays/BottomDrawer';
import { effectsButtons } from './effects-buttons';
import { effectsSwitches } from './effects-switches';
import { effectsCards } from './effects-cards';
import { effectsNavigation } from './effects-navigation';
import { effectsForms } from './effects-forms';
import { effectsOverlays } from './effects-overlays';
import { effectsFeedback } from './effects-feedback';
import { effectsGestures } from './effects-gestures';
import type { ComponentCategory, Effect, InteractionType } from '../types';

/** 一级分类（固定 8 类，顺序与需求一致） */
export const COMPONENT_CATEGORIES: { value: ComponentCategory; label: string }[] = [
  { value: '按钮与触发器', label: '按钮与触发器' },
  { value: '开关与选择器', label: '开关与选择器' },
  { value: '卡片与容器', label: '卡片与容器' },
  { value: '导航与标签', label: '导航与标签' },
  { value: '输入与表单', label: '输入与表单' },
  { value: '覆盖层', label: '覆盖层（弹窗/抽屉/气泡）' },
  { value: '加载与反馈', label: '加载与反馈' },
  { value: '手势与拖拽', label: '手势与拖拽' },
];

/** 二级分类（固定 8 类） */
export const INTERACTION_TYPES: InteractionType[] = [
  '按压/点击反馈',
  '悬停过渡',
  '状态切换',
  '展开/折叠',
  '拖拽/滑动',
  '物理回弹/惯性',
  '形变/变形',
  '粒子/特效',
];

/**
 * 效果数据（共 105 条：第一轮 5 条代表性效果 + 第二轮 100 条扩充）
 * 新增效果按相同结构追加到对应分类文件（src/data/effects-<分类>.ts），
 * 见 README「如何新增一个效果」
 */
export const effects: Effect[] = [
  {
    id: 'button-press-bounce',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '按压回弹按钮',
    titleEn: 'Press Bounce Button',
    description:
      '按下时缩小到 0.92，松手后弹簧回弹并过冲到 1.05 再落回 1.0，点击有计数反馈。',
    demoComponent: PressBounce,
    promptZh:
      '按钮按下时 scale(0.92)，松手时用 spring(stiffness:300, damping:20) 弹到 1.05，再回落到 1.0，全程不超过 200ms。',
    promptEn:
      'On press, scale to 0.92. On release, overshoot to 1.05 via spring(stiffness:300, damping:20), then settle back to 1.0. Total duration ≤ 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn {
    border: 0; border-radius: 16px; padding: 14px 28px;
    background: #171717; color: #fff; font: 600 15px/1 system-ui; cursor: pointer;
    transition: transform 180ms cubic-bezier(.34, 1.56, .64, 1), box-shadow 180ms ease;
    box-shadow: 0 10px 24px rgba(0, 0, 0, .25);
  }
  .btn:active { transform: scale(.92); box-shadow: 0 4px 10px rgba(0, 0, 0, .2); }
</style>
</head>
<body>
  <button class="btn" type="button">按住我试试</button>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spring-toggle',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '弹性开关',
    titleEn: 'Spring Toggle',
    description: '点击切换开/关，滑块沿轨道滑动 28px，终点弹簧回弹约 2px，轨道同步变绿。',
    demoComponent: SpringToggle,
    promptZh:
      '点击开关时，滑块在 220ms 内沿轨道滑动 28px，终点用 spring(stiffness:500, damping:28) 产生约 2px 的回弹过冲；轨道背景色在 200ms 内从 #d4d4d8 过渡到 #22c55e。',
    promptEn:
      'On tap, the knob slides 28px along the track within 220ms, overshooting ~2px at the end via spring(stiffness:500, damping:28); the track color transitions from #d4d4d8 to #22c55e within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .switch { width: 60px; height: 32px; border: 0; border-radius: 999px; background: #d4d4d8; padding: 4px; cursor: pointer; transition: background 200ms ease; }
  .switch[aria-checked="true"] { background: #22c55e; }
  .knob { display: block; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.3); transition: transform 220ms cubic-bezier(.34, 1.56, .64, 1); }
  .switch[aria-checked="true"] .knob { transform: translateX(28px); }
</style>
</head>
<body>
  <button class="switch" type="button" role="switch" aria-checked="false" onclick="this.setAttribute('aria-checked', this.getAttribute('aria-checked') !== 'true')">
    <span class="knob"></span>
  </button>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'liquid-glass-dock',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '液态玻璃 Dock',
    titleEn: 'Liquid Glass Dock',
    description:
      '鼠标横向划过 Dock 时，附近图标按距离余弦放大、最大 1.6 倍并上浮，容器为毛玻璃质感。',
    demoComponent: LiquidGlassDock,
    promptZh:
      '鼠标在 Dock 上横向移动时，距离光标 60px 内的图标按余弦衰减放大，最大 scale(1.6) 并上浮 12px，图标间距保持 8px；离开时 150ms 内用 ease-out 回到 scale(1)；容器为 backdrop-blur(20px) 的液态玻璃，边框 1px 半透明白。',
    promptEn:
      'As the pointer moves across the Dock, icons within 60px scale up with cosine falloff to max scale(1.6) and lift 12px, gap stays 8px; on leave, ease-out back to scale(1) within 150ms; the container is liquid glass with backdrop-blur(20px) and a 1px translucent white border.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: linear-gradient(135deg, #dbeafe, #e0e7ff); }
  .dock { display: flex; align-items: flex-end; gap: 8px; padding: 10px 12px 8px; border-radius: 24px;
    background: rgba(255,255,255,.45); border: 1px solid rgba(255,255,255,.7);
    box-shadow: 0 12px 32px rgba(30,58,138,.18); backdrop-filter: blur(20px); }
  .icon { width: 44px; height: 44px; border: 0; border-radius: 14px; font-size: 20px; color: #fff; cursor: pointer;
    transition: transform 150ms ease-out; transform-origin: bottom center; }
  .i1 { background: linear-gradient(#38bdf8, #2563eb); }
  .i2 { background: linear-gradient(#fb7185, #e11d48); }
  .i3 { background: linear-gradient(#7dd3fc, #0284c7); }
  .i4 { background: linear-gradient(#fcd34d, #ea580c); }
  .i5 { background: linear-gradient(#fde047, #d97706); }
  .i6 { background: linear-gradient(#a3a3a3, #525252); }
</style>
</head>
<body>
  <div class="dock" id="dock">
    <button class="icon i1" type="button">⌘</button>
    <button class="icon i2" type="button">♪</button>
    <button class="icon i3" type="button">✉</button>
    <button class="icon i4" type="button">◍</button>
    <button class="icon i5" type="button">✎</button>
    <button class="icon i6" type="button">⚙</button>
  </div>
<script>
  var dock = document.getElementById('dock');
  dock.addEventListener('mousemove', function (e) {
    dock.querySelectorAll('.icon').forEach(function (el) {
      var r = el.getBoundingClientRect();
      var d = Math.abs(e.clientX - (r.left + r.width / 2));
      var s = d > 60 ? 1 : 1 + 0.6 * Math.cos((d / 60) * Math.PI / 2);
      el.style.transform = 'scale(' + s.toFixed(3) + ') translateY(' + (-12 * (s - 1) / 0.6).toFixed(1) + 'px)';
    });
  });
  dock.addEventListener('mouseleave', function () {
    dock.querySelectorAll('.icon').forEach(function (el) { el.style.transform = ''; });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'morph-burger',
    componentCategory: '导航与标签',
    interactionType: '形变/变形',
    titleZh: '汉堡形变按钮',
    titleEn: 'Morph Burger Button',
    description: '点击后三条横线在 240ms 内形变为 X，再点一次变回汉堡，带中间横线收缩淡出。',
    demoComponent: MorphBurger,
    promptZh:
      '点击时三条横线在 240ms 内形变：上横线下移 7px 并旋转 45°，中横线横向收缩至 0 并淡出，下横线下移 -7px 并旋转 -45°，三线合成 X；使用 cubic-bezier(0.22, 1, 0.36, 1)。',
    promptEn:
      'On tap, the three bars morph within 240ms: top bar moves down 7px and rotates 45°, middle bar scales to 0 and fades out, bottom bar moves up 7px and rotates -45°, forming an X; easing cubic-bezier(0.22, 1, 0.36, 1).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .burger { position: relative; width: 48px; height: 48px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; cursor: pointer; }
  .burger span { position: absolute; left: 12px; width: 24px; height: 2px; border-radius: 2px; background: #171717; transition: all 240ms cubic-bezier(.22,1,.36,1); }
  .burger span:nth-child(1) { top: 15px; }
  .burger span:nth-child(2) { top: 22px; }
  .burger span:nth-child(3) { top: 29px; }
  .burger.open span:nth-child(1) { top: 22px; transform: rotate(45deg); }
  .burger.open span:nth-child(2) { transform: scaleX(0); opacity: 0; }
  .burger.open span:nth-child(3) { top: 22px; transform: rotate(-45deg); }
</style>
</head>
<body>
  <button class="burger" id="burger" type="button" aria-label="菜单"><span></span><span></span><span></span></button>
<script>
  var b = document.getElementById('burger');
  b.addEventListener('click', function () { b.classList.toggle('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bottom-drawer-snap',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '底部抽屉半屏停留',
    titleEn: 'Bottom Drawer with Snap Points',
    description:
      '点击上滑到半屏，拖拽把手可上下滑动，松手按位置与速度吸附到半屏、全屏或关闭三档。',
    demoComponent: BottomDrawer,
    promptZh:
      '点击按钮时抽屉从屏幕底部以 cubic-bezier(0.22, 1, 0.36, 1) 在 320ms 内上滑到半屏（50vh）；拖拽把手可上下滑动，松手时按位置与速度吸附到半屏（50vh）、全屏（92vh）或关闭三档；下滑速度超过 600px/s 时直接关闭；背景遮罩同步淡入到 40% 黑。',
    promptEn:
      'On tap, the sheet slides up from the bottom to half screen (50vh) in 320ms with cubic-bezier(0.22, 1, 0.36, 1); drag the handle to move it, and on release it snaps to half (50vh), full (92vh), or closed based on position and velocity; a downward velocity over 600px/s dismisses it; the backdrop fades to 40% black in sync.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .open { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 320ms ease; }
  .sheet { position: absolute; left: 0; right: 0; bottom: 0; height: 100%; background: #fff; border-radius: 16px 16px 0 0; box-shadow: 0 -8px 30px rgba(0,0,0,.2); transform: translateY(100%); }
  .handle { padding: 10px 0 4px; cursor: grab; touch-action: none; }
  .bar { width: 40px; height: 6px; margin: 0 auto; border-radius: 999px; background: #d4d4d4; }
  .body { padding: 12px 16px; font-size: 13px; color: #525252; line-height: 1.7; }
  .line { height: 8px; border-radius: 4px; background: #f5f5f5; margin-top: 10px; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开抽屉</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="sheet" id="sheet">
      <div class="handle" id="handle"><div class="bar"></div></div>
      <div class="body">
        <b style="color:#171717">底部抽屉</b><br>
        拖住把手上下滑：向上到全屏，向下关闭；松手自动吸附半屏 / 全屏 / 关闭。
        <div class="line"></div><div class="line" style="width:80%"></div><div class="line" style="width:60%"></div>
      </div>
    </div>
  </div>
<script>
  var sheet = document.getElementById('sheet');
  var backdrop = document.getElementById('backdrop');
  var handle = document.getElementById('handle');
  var mode = 'closed'; // closed | half | full
  var dragging = false, startY = 0, dy = 0, lastY = 0, lastT = 0;
  function base() { return mode === 'closed' ? 100 : mode === 'half' ? 50 : 8; }
  function apply(y, animate) {
    sheet.style.transition = animate ? 'transform 320ms cubic-bezier(.22,1,.36,1)' : 'none';
    sheet.style.transform = 'translateY(' + y + '%)';
  }
  function open(m) {
    mode = m;
    apply(base(), true);
    backdrop.style.opacity = mode === 'closed' ? '0' : '0.4';
    backdrop.style.pointerEvents = mode === 'closed' ? 'none' : 'auto';
  }
  document.getElementById('openBtn').addEventListener('click', function () { open('half'); });
  backdrop.addEventListener('click', function () { open('closed'); });
  handle.addEventListener('pointerdown', function (e) {
    dragging = true; startY = e.clientY; lastY = e.clientY; lastT = performance.now(); dy = 0;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dy = e.clientY - startY;
    var pct = base() + (dy / 320) * 100;
    apply(Math.max(8, Math.min(100, pct)), false);
    lastY = e.clientY; lastT = performance.now();
  });
  handle.addEventListener('pointerup', function (e) {
    if (!dragging) return;
    dragging = false;
    var v = (e.clientY - lastY) / Math.max(1, performance.now() - lastT); // px/ms
    if (v > 0.6 || dy > 90) open('closed');
    else if (dy < -90) open('full');
    else open(mode === 'closed' ? 'half' : mode);
    dy = 0;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  // 第二轮扩充：100 个新效果（8 个分类文件）
  ...effectsButtons,
  ...effectsSwitches,
  ...effectsCards,
  ...effectsNavigation,
  ...effectsForms,
  ...effectsOverlays,
  ...effectsFeedback,
  ...effectsGestures,
];

export function getEffectById(id: string): Effect | undefined {
  return effects.find((e) => e.id === id);
}
