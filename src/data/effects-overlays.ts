import ModalScaleIn from '../demos/overlays/ModalScaleIn';
import TooltipBubble from '../demos/overlays/TooltipBubble';
import ImageLightbox from '../demos/overlays/ImageLightbox';
import ContextMenu from '../demos/overlays/ContextMenu';
import PopoverMenu from '../demos/overlays/PopoverMenu';
import DrawerLeft from '../demos/overlays/DrawerLeft';
import ConfirmDialog from '../demos/overlays/ConfirmDialog';
import HoverCard from '../demos/overlays/HoverCard';
import ActionSheet from '../demos/overlays/ActionSheet';
import FullscreenOverlay from '../demos/overlays/FullscreenOverlay';
import NotificationStack from '../demos/overlays/NotificationStack';
import ModalDraggable from '../demos/overlays/ModalDraggable';
import CenterScaleModal from '../demos/overlays/CenterScaleModal';
import FormModal from '../demos/overlays/FormModal';
import VideoLightbox from '../demos/overlays/VideoLightbox';
import RightDrawer from '../demos/overlays/RightDrawer';
import TopNoticeBar from '../demos/overlays/TopNoticeBar';
import LoadingMask from '../demos/overlays/LoadingMask';
import ActionMenu from '../demos/overlays/ActionMenu';
import TooltipGroup from '../demos/overlays/TooltipGroup';
import ShareModal from '../demos/overlays/ShareModal';
import LoginModal from '../demos/overlays/LoginModal';
import GuideMask from '../demos/overlays/GuideMask';
import ExitConfirm from '../demos/overlays/ExitConfirm';
import SlideUpModal from '../demos/overlays/SlideUpModal';
import BlurFadeModal from '../demos/overlays/BlurFadeModal';
import TopDrawer from '../demos/overlays/TopDrawer';
import BottomToast from '../demos/overlays/BottomToast';
import ProgressToast from '../demos/overlays/ProgressToast';
import CalendarPopover from '../demos/overlays/CalendarPopover';
import SearchOverlay from '../demos/overlays/SearchOverlay';
import CommandPalette from '../demos/overlays/CommandPalette';
import ImageMagnifier from '../demos/overlays/ImageMagnifier';
import DropdownSelect from '../demos/overlays/DropdownSelect';
import ColorPickerPopover from '../demos/overlays/ColorPickerPopover';
import StepWizardModal from '../demos/overlays/StepWizardModal';
import NotificationCenter from '../demos/overlays/NotificationCenter';
import NestedContextMenu from '../demos/overlays/NestedContextMenu';
import FollowTooltip from '../demos/overlays/FollowTooltip';
import LongPressTooltip from '../demos/overlays/LongPressTooltip';
import FloatingPanel from '../demos/overlays/FloatingPanel';
import ShakeModal from '../demos/overlays/ShakeModal';
import FlipModal from '../demos/overlays/FlipModal';
import MorphModal from '../demos/overlays/MorphModal';
import ConfettiModal from '../demos/overlays/ConfettiModal';
import CountdownModal from '../demos/overlays/CountdownModal';
import FullscreenMenu from '../demos/overlays/FullscreenMenu';
import InfoPopover from '../demos/overlays/InfoPopover';
import QuickViewModal from '../demos/overlays/QuickViewModal';
import RatingModal from '../demos/overlays/RatingModal';
import CouponModal from '../demos/overlays/CouponModal';
import ExitIntentModal from '../demos/overlays/ExitIntentModal';
import MinimizableModal from '../demos/overlays/MinimizableModal';
import ElasticModal from '../demos/overlays/ElasticModal';
import RotateModal from '../demos/overlays/RotateModal';
import CartDrawer from '../demos/overlays/CartDrawer';
import FilterDrawer from '../demos/overlays/FilterDrawer';
import NestedDrawer from '../demos/overlays/NestedDrawer';
import ChatDrawer from '../demos/overlays/ChatDrawer';
import HelpBubble from '../demos/overlays/HelpBubble';
import OnboardingBubble from '../demos/overlays/OnboardingBubble';
import EmojiPickerPopover from '../demos/overlays/EmojiPickerPopover';
import FeedbackModal from '../demos/overlays/FeedbackModal';
import ShortcutsModal from '../demos/overlays/ShortcutsModal';
import UpdateModal from '../demos/overlays/UpdateModal';
import PaymentModal from '../demos/overlays/PaymentModal';
import DraggableBubble from '../demos/overlays/DraggableBubble';
import CollapsibleModal from '../demos/overlays/CollapsibleModal';
import AddressDrawer from '../demos/overlays/AddressDrawer';
import type { Effect } from '../types';

/** 覆盖层效果数据（12 条） */
export const effectsOverlays: Effect[] = [
  {
    id: 'modal-scale-in',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '弹窗缩放进入',
    titleEn: 'Modal Scale In',
    description: '点击按钮后遮罩淡入，弹窗从中心由 scale(0.9) 放大并淡入，关闭时缩回淡出。',
    demoComponent: ModalScaleIn,
    promptZh:
      '点击按钮时，遮罩在 200ms 内从透明淡入到 45% 黑；弹窗从 scale(0.9) + opacity(0) 出发，用 spring(stiffness:380, damping:26) 放大到 scale(1.0) 并轻微过冲；关闭时在 180ms 内缩回 scale(0.92) 并淡出。',
    promptEn:
      'On tap, the backdrop fades from transparent to 45% black within 200ms; the modal starts at scale(0.9) and opacity(0), then springs to scale(1.0) with a slight overshoot via spring(stiffness:380, damping:26); on close it shrinks back to scale(0.92) and fades out within 180ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 220px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 200ms ease, transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .modal p { margin: 8px 0 12px; font-size: 12px; line-height: 1.7; color: #525252; }
  .modal .ok { width: 100%; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 8px; font: 600 12px/1 system-ui; cursor: pointer; }
  .x { position: absolute; top: 10px; right: 12px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <button class="x" id="closeBtn" type="button">✕</button>
      <h3>缩放弹窗</h3>
      <p>弹窗从中心缩放淡入，关闭时缩回 0.92 并淡出；点击遮罩也可以关闭。</p>
      <button class="ok" id="okBtn" type="button">知道了</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('closeBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('okBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tooltip-bubble',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '气泡提示',
    titleEn: 'Tooltip Bubble',
    description: '悬停按钮时气泡从下方 6px 上浮出现，带小三角箭头，离开后快速淡出。',
    demoComponent: TooltipBubble,
    promptZh:
      '鼠标悬停按钮时，气泡在 160ms 内从下方 6px + opacity(0) + scale(0.95) 上浮到原位并完全不透明，底部带 6px 小三角箭头指向按钮；鼠标离开后 120ms 内淡出并下移 4px。',
    promptEn:
      'On hover, the bubble rises into place within 160ms from 6px below with opacity(0) and scale(0.95), ending fully opaque, with a 6px arrow pointing at the button; on leave it fades out and drops 4px within 120ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 12px; }
  .cell { position: relative; }
  .btn { border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 10px 16px; font: 600 14px/1 system-ui; color: #404040; cursor: pointer; }
  .tip { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 6px) scale(.95); margin-bottom: 8px; white-space: nowrap; border-radius: 8px; background: #171717; color: #fff; padding: 6px 10px; font-size: 12px; opacity: 0; pointer-events: none; transition: opacity 160ms ease, transform 160ms cubic-bezier(.22,1,.36,1); }
  .tip::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 6px solid transparent; border-top-color: #171717; }
  .cell:hover .tip { opacity: 1; transform: translate(-50%, 0) scale(1); }
</style>
</head>
<body>
  <div class="row">
    <div class="cell"><button class="btn" type="button">保存</button><span class="tip">保存当前修改到草稿</span></div>
    <div class="cell"><button class="btn" type="button">分享</button><span class="tip">复制链接，分享给同事</span></div>
    <div class="cell"><button class="btn" type="button">删除</button><span class="tip">删除后可在回收站恢复</span></div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'image-lightbox',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '图片灯箱',
    titleEn: 'Image Lightbox',
    description: '点击缩略图后灯箱淡入，图片从 scale(0.85) 放大居中展示，左右箭头可切换。',
    demoComponent: ImageLightbox,
    promptZh:
      '点击缩略图时，70% 黑遮罩在 200ms 内淡入；大图从 scale(0.85) + opacity(0) 出发，用 spring(stiffness:320, damping:24) 放大到 scale(1.0) 并居中；左右箭头切换图片时新图重新从 0.85 放大，点击遮罩或关闭按钮退出。',
    promptEn:
      'On tap, a 70% black backdrop fades in within 200ms; the large image springs from scale(0.85) and opacity(0) to scale(1.0) centered via spring(stiffness:320, damping:24); arrow buttons switch images with the same zoom-in, and tapping the backdrop or the close button exits.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: flex; align-items: center; justify-content: center; gap: 12px; }
  .thumb { width: 96px; height: 80px; border: 0; border-radius: 12px; cursor: pointer; color: #fff; font: 600 12px/1 system-ui; text-align: left; padding: 8px; transition: transform 150ms ease; }
  .thumb:hover { transform: scale(1.05); }
  .t1 { background: linear-gradient(135deg,#f59e0b,#ef4444,#7c3aed); }
  .t2 { background: linear-gradient(135deg,#34d399,#0ea5e9,#1e3a8a); }
  .t3 { background: linear-gradient(135deg,#f9a8d4,#c084fc,#6366f1); }
  .box { position: absolute; inset: 0; background: rgba(0,0,0,.7); display: none; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
  .box.show { display: flex; animation: fade 200ms ease; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .big { width: 192px; height: 128px; border-radius: 16px; display: flex; align-items: flex-end; padding: 10px; color: #fff; font-weight: 600; font-size: 14px; animation: zoom 260ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes zoom { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: scale(1); } }
  .nav { display: flex; gap: 8px; align-items: center; }
  .nav button { border: 0; border-radius: 999px; cursor: pointer; color: #fff; background: rgba(255,255,255,.15); width: 32px; height: 32px; font-size: 16px; }
  .nav .close { width: auto; padding: 0 14px; background: #fff; color: #171717; font-size: 12px; font-weight: 600; height: 32px; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="thumb t1" type="button" data-i="0">日落海岸</button>
    <button class="thumb t2" type="button" data-i="1">森林晨雾</button>
    <button class="thumb t3" type="button" data-i="2">粉色晚霞</button>
    <div class="box" id="box">
      <div class="big t1" id="big">日落海岸</div>
      <div class="nav">
        <button type="button" id="prev">‹</button>
        <button type="button" class="close" id="closeBtn">关闭 ✕</button>
        <button type="button" id="next">›</button>
      </div>
    </div>
  </div>
<script>
  var names = ['日落海岸', '森林晨雾', '粉色晚霞'];
  var classes = ['t1', 't2', 't3'];
  var box = document.getElementById('box');
  var big = document.getElementById('big');
  var idx = 0;
  function show(i) {
    idx = (i + names.length) % names.length;
    big.className = 'big ' + classes[idx];
    big.textContent = names[idx];
    big.style.animation = 'none';
    void big.offsetWidth;
    big.style.animation = '';
    box.classList.add('show');
  }
  document.querySelectorAll('.thumb').forEach(function (el) {
    el.addEventListener('click', function () { show(parseInt(el.getAttribute('data-i'), 10)); });
  });
  document.getElementById('prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  document.getElementById('next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  document.getElementById('closeBtn').addEventListener('click', function () { box.classList.remove('show'); });
  box.addEventListener('click', function () { box.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'context-menu',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '右键菜单',
    titleEn: 'Context Menu',
    description: '在区域内右键，菜单在光标处从 scale(0.92) 放大淡入，贴近边缘时自动收进容器内。',
    demoComponent: ContextMenu,
    promptZh:
      '在指定区域右键时，菜单出现在光标位置，120ms 内从 scale(0.92) + opacity(0) 放大淡入到原位，缓动 cubic-bezier(0.22, 1, 0.36, 1)；菜单超出容器边缘时自动向内收 150px 宽的菜单；点击任意处或选中一项后菜单关闭。',
    promptEn:
      'On right-click inside the area, the menu appears at the cursor and scales from scale(0.92) and opacity(0) into place within 120ms with cubic-bezier(0.22, 1, 0.36, 1); if it would overflow the container it shifts inward to fit its 150px width; clicking anywhere or picking an item closes it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .zone { border: 1px dashed #d4d4d4; border-radius: 16px; background: #fafafa; padding: 28px 24px; text-align: center; font-size: 14px; color: #404040; }
  .zone small { display: block; margin-top: 6px; font-size: 12px; color: #a3a3a3; }
  .menu { position: absolute; width: 144px; padding: 4px 0; border-radius: 12px; background: #fff; border: 1px solid #e5e5e5; box-shadow: 0 12px 30px rgba(0,0,0,.18); display: none; }
  .menu.show { display: block; animation: pop 120ms cubic-bezier(.22,1,.36,1); }
  @keyframes pop { from { opacity: 0; transform: scale(.92); } to { opacity: 1; transform: scale(1); } }
  .menu button { display: block; width: 100%; border: 0; background: none; text-align: left; padding: 8px 12px; font-size: 12px; color: #404040; cursor: pointer; }
  .menu button:hover { background: #f5f5f5; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="zone" id="zone">在此区域右键试试<small>菜单会在光标处弹出</small></div>
    <div class="menu" id="menu">
      <button type="button">打开</button>
      <button type="button">重命名</button>
      <button type="button">复制链接</button>
      <button type="button">移到回收站</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var menu = document.getElementById('menu');
  wrap.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    var r = wrap.getBoundingClientRect();
    var x = Math.min(e.clientX - r.left, r.width - 150);
    var y = Math.min(e.clientY - r.top, r.height - 150);
    menu.style.left = x + 'px';
    menu.style.top = y + 'px';
    menu.classList.add('show');
  });
  document.addEventListener('click', function () { menu.classList.remove('show'); });
  menu.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { menu.classList.remove('show'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'popover-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '弹出菜单',
    titleEn: 'Popover Menu',
    description: '点击按钮后菜单在下方从 scale(0.95) 放大淡入，菜单项依次错开 20ms 滑入。',
    demoComponent: PopoverMenu,
    promptZh:
      '点击按钮时，菜单在按钮下方 180ms 内从 scale(0.95) + 下移 4px 放大淡入，缓动 cubic-bezier(0.22, 1, 0.36, 1)；菜单项从第一个起各错开 20ms、从左侧 6px 外滑入；点击外部或选中一项后菜单 150ms 内淡出关闭。',
    promptEn:
      'On tap, the menu appears below the button within 180ms, scaling from scale(0.95) and 4px down with cubic-bezier(0.22, 1, 0.36, 1); items stagger in from 6px left, each delayed 20ms after the previous; clicking outside or picking an item fades it out within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .anchor { position: relative; }
  .btn { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .menu { position: absolute; left: 0; top: 100%; margin-top: 8px; width: 160px; padding: 4px 0; border-radius: 12px; background: #fff; border: 1px solid #e5e5e5; box-shadow: 0 12px 30px rgba(0,0,0,.18); opacity: 0; transform: scale(.95) translateY(-4px); transform-origin: top; pointer-events: none; transition: opacity 180ms cubic-bezier(.22,1,.36,1), transform 180ms cubic-bezier(.22,1,.36,1); }
  .menu.show { opacity: 1; transform: scale(1) translateY(0); pointer-events: auto; }
  .menu button { display: flex; gap: 8px; width: 100%; border: 0; background: none; text-align: left; padding: 8px 12px; font-size: 12px; color: #404040; cursor: pointer; }
  .menu button:hover { background: #f5f5f5; }
  .menu.show button { animation: slide 150ms ease both; }
  .menu.show button:nth-child(2) { animation-delay: 20ms; }
  .menu.show button:nth-child(3) { animation-delay: 40ms; }
  .menu.show button:nth-child(4) { animation-delay: 60ms; }
  @keyframes slide { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: translateX(0); } }
</style>
</head>
<body>
  <div class="anchor">
    <button class="btn" id="btn" type="button">操作菜单 ▾</button>
    <div class="menu" id="menu">
      <button type="button">✎ 编辑</button>
      <button type="button">⧉ 复制</button>
      <button type="button">↑ 置顶</button>
      <button type="button">✕ 删除</button>
    </div>
  </div>
<script>
  var menu = document.getElementById('menu');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function (e) { e.stopPropagation(); menu.classList.toggle('show'); });
  document.addEventListener('click', function () { menu.classList.remove('show'); });
  menu.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { menu.classList.remove('show'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drawer-left',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '左侧抽屉',
    titleEn: 'Left Drawer',
    description: '点击后抽屉 300ms 内从左侧滑入，遮罩同步淡入；向左拖拽超过 80px 可滑出关闭。',
    demoComponent: DrawerLeft,
    promptZh:
      '点击按钮时，抽屉在 300ms 内从左侧 x(-100%) 滑入到 x(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)，遮罩同步淡入到 40% 黑；向左拖拽抽屉，松手时位移超过 80px 或速度超过 500px/s 即关闭，否则 240ms 内弹回原位。',
    promptEn:
      'On tap, the drawer slides in from the left within 300ms, from x(-100%) to x(0) with cubic-bezier(0.22, 1, 0.36, 1), while the backdrop fades to 40% black; drag it left and release: it closes if the offset exceeds 80px or velocity exceeds 500px/s, otherwise it springs back within 240ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .drawer { position: absolute; top: 0; bottom: 0; left: 0; width: 208px; background: #fff; box-shadow: 0 0 40px rgba(0,0,0,.25); transform: translateX(-100%); transition: transform 300ms cubic-bezier(.22,1,.36,1); touch-action: none; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .drawer { transform: translateX(0); }
  .drawer header { display: flex; justify-content: space-between; align-items: center; padding: 16px; border-bottom: 1px solid #f5f5f5; font-weight: 600; font-size: 14px; }
  .drawer header button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .drawer ul { list-style: none; margin: 0; padding: 12px; }
  .drawer li { padding: 10px 12px; border-radius: 8px; font-size: 14px; color: #525252; }
  .drawer li:hover { background: #f5f5f5; }
  .drawer small { display: block; padding: 0 16px; font-size: 11px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开左侧抽屉</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="drawer" id="drawer">
      <header>菜单 <button type="button" id="xBtn">✕</button></header>
      <ul><li>首页</li><li>发现</li><li>收藏</li><li>设置</li></ul>
      <small>向左拖动抽屉也可关闭</small>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var drawer = document.getElementById('drawer');
  var dragging = false, startX = 0, dx = 0, lastX = 0, lastT = 0;
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  function close() { wrap.classList.remove('open'); drawer.style.transform = ''; }
  document.getElementById('backdrop').addEventListener('click', close);
  document.getElementById('xBtn').addEventListener('click', close);
  drawer.addEventListener('pointerdown', function (e) {
    dragging = true; startX = e.clientX; lastX = e.clientX; lastT = performance.now(); dx = 0;
    drawer.style.transition = 'none';
    drawer.setPointerCapture(e.pointerId);
  });
  drawer.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = Math.min(0, e.clientX - startX);
    drawer.style.transform = 'translateX(' + dx + 'px)';
    lastX = e.clientX; lastT = performance.now();
  });
  drawer.addEventListener('pointerup', function (e) {
    if (!dragging) return;
    dragging = false;
    drawer.style.transition = '';
    var v = (e.clientX - lastX) / Math.max(1, performance.now() - lastT);
    if (v < -0.5 || dx < -80) close();
    else drawer.style.transform = '';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'confirm-dialog',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '确认对话框',
    titleEn: 'Confirm Dialog',
    description: '点击删除后对话框从 scale(0.94) 弹出，确认后按钮变为已删除状态，取消则直接关闭。',
    demoComponent: ConfirmDialog,
    promptZh:
      '点击删除按钮时，遮罩在 180ms 内淡入到 45% 黑；对话框从 scale(0.94) + 下移 8px 出发，180ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 放大到 scale(1.0) 并回到原位；点「确认删除」后关闭并把触发按钮置为已删除状态，点「取消」或遮罩直接关闭。',
    promptEn:
      'On tap, the backdrop fades to 45% black within 180ms; the dialog pops from scale(0.94) and 8px down to scale(1.0) in place within 180ms with cubic-bezier(0.22, 1, 0.36, 1); confirming closes it and marks the trigger as deleted, while cancel or tapping the backdrop just closes it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .del { border: 0; border-radius: 12px; background: #dc2626; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .dlg { position: absolute; left: 50%; top: 50%; width: 240px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.94) translateY(8px); pointer-events: none; transition: opacity 180ms ease, transform 180ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .dlg { opacity: 1; transform: translate(-50%,-50%) scale(1) translateY(0); pointer-events: auto; }
  .dlg h3 { margin: 0; font-size: 14px; }
  .dlg p { margin: 8px 0 14px; font-size: 12px; line-height: 1.7; color: #525252; }
  .row { display: flex; gap: 8px; }
  .row button { flex: 1; border-radius: 8px; padding: 9px 0; font: 600 12px/1 system-ui; cursor: pointer; }
  .cancel { border: 1px solid #e5e5e5; background: #fff; color: #404040; }
  .ok { border: 0; background: #dc2626; color: #fff; }
  .done { text-align: center; font-size: 12px; color: #16a34a; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="del" id="delBtn" type="button">删除文件</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="dlg">
      <h3>确认删除？</h3>
      <p>「设计稿-v3.fig」将被移入回收站，30 天后彻底删除。</p>
      <div class="row">
        <button class="cancel" id="cancelBtn" type="button">取消</button>
        <button class="ok" id="okBtn" type="button">确认删除</button>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var delBtn = document.getElementById('delBtn');
  function close() { wrap.classList.remove('open'); }
  delBtn.addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', close);
  document.getElementById('cancelBtn').addEventListener('click', close);
  document.getElementById('okBtn').addEventListener('click', function () {
    close();
    delBtn.textContent = '已删除「设计稿-v3.fig」';
    delBtn.style.background = '#16a34a';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'hover-card',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '悬停卡片',
    titleEn: 'Hover Card',
    description: '悬停用户名时详情卡从下方 8px 上浮出现，带头像、简介与数据，离开后淡出。',
    demoComponent: HoverCard,
    promptZh:
      '悬停用户名时，详情卡在 180ms 内从下方 8px + opacity(0) + scale(0.97) 上浮到原位并完全不透明，顶部带 7px 小三角箭头，缓动 cubic-bezier(0.22, 1, 0.36, 1)；鼠标离开后 150ms 内淡出并下移 6px。',
    promptEn:
      'On hover, the detail card floats up into place within 180ms from 8px below with opacity(0) and scale(0.97), ending fully opaque, with a 7px arrow on top and cubic-bezier(0.22, 1, 0.36, 1) easing; on leave it fades out and drops 6px within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .anchor { position: relative; }
  .user { display: flex; align-items: center; gap: 10px; border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; padding: 6px 16px 6px 6px; font: 600 14px/1 system-ui; color: #262626; cursor: pointer; }
  .av { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg,#38bdf8,#6366f1); color: #fff; display: grid; place-items: center; font-size: 12px; }
  .card { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 8px) scale(.97); margin-bottom: 12px; width: 224px; border-radius: 16px; background: #fff; border: 1px solid #f5f5f5; box-shadow: 0 16px 40px rgba(0,0,0,.18); padding: 16px; opacity: 0; pointer-events: none; transition: opacity 180ms ease, transform 180ms cubic-bezier(.22,1,.36,1); }
  .card::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 7px solid transparent; border-top-color: #fff; }
  .anchor:hover .card { opacity: 1; transform: translate(-50%, 0) scale(1); pointer-events: auto; }
  .card .top { display: flex; gap: 12px; align-items: center; }
  .card .top .av { width: 40px; height: 40px; font-size: 14px; }
  .card b { font-size: 14px; }
  .card small { display: block; margin-top: 2px; font-size: 11px; color: #a3a3a3; font-weight: 400; }
  .card p { margin: 12px 0; font-size: 12px; line-height: 1.7; color: #525252; }
  .card .stats { font-size: 11px; color: #737373; }
  .card .stats b { color: #262626; margin-right: 2px; }
  .card .stats span + span { margin-left: 16px; }
</style>
</head>
<body>
  <div class="anchor">
    <button class="user" type="button"><span class="av">林</span>林小北</button>
    <div class="card">
      <div class="top"><span class="av">林</span><div><b>林小北</b><small>产品设计师 · 北京</small></div></div>
      <p>专注交互动效与设计系统，正在做一套覆盖层动效案例库。</p>
      <div class="stats"><span><b>128</b> 关注</span><span><b>3.2k</b> 粉丝</span></div>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'action-sheet',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '动作表单',
    titleEn: 'Action Sheet',
    description: '点击后操作面板 280ms 内从底部上滑，操作项各错开 30ms 淡入，遮罩同步淡入。',
    demoComponent: ActionSheet,
    promptZh:
      '点击按钮时，遮罩在 280ms 内淡入到 40% 黑；面板从底部 y(110%) 出发，280ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 上滑到原位；每个操作项从第一个起各错开 30ms、从下方 10px 淡入上移；点遮罩或「取消」后 240ms 内下滑关闭。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 280ms; the sheet slides up from y(110%) into place within 280ms with cubic-bezier(0.22, 1, 0.36, 1); each action item fades in from 10px below, staggered 30ms apart; tapping the backdrop or Cancel slides it back down within 240ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 280ms ease; }
  .sheet { position: absolute; left: 12px; right: 12px; bottom: 12px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); transform: translateY(110%); transition: transform 280ms cubic-bezier(.22,1,.36,1); padding: 8px; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .sheet { transform: translateY(0); }
  .bar { width: 40px; height: 6px; margin: 4px auto 6px; border-radius: 999px; background: #d4d4d4; }
  .sheet button { display: flex; gap: 12px; width: 100%; border: 0; background: none; text-align: left; padding: 10px 12px; border-radius: 12px; font-size: 14px; color: #404040; cursor: pointer; }
  .sheet button:hover { background: #f5f5f5; }
  .sheet .cancel { background: #f5f5f5; justify-content: center; font-weight: 600; color: #404040; margin-top: 4px; }
  .wrap.open .sheet button { animation: rise 200ms ease both; }
  .wrap.open .sheet button:nth-child(2) { animation-delay: 110ms; }
  .wrap.open .sheet button:nth-child(3) { animation-delay: 140ms; }
  .wrap.open .sheet button:nth-child(4) { animation-delay: 170ms; }
  @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">更多操作</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="sheet">
      <div class="bar"></div>
      <button type="button">◉ 拍照</button>
      <button type="button">▦ 从相册选择</button>
      <button type="button">⌜⌝ 扫一扫</button>
      <button type="button" class="cancel" id="cancelBtn">取消</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('cancelBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'fullscreen-overlay',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '全屏覆盖层',
    titleEn: 'Fullscreen Overlay',
    description: '点击后深色覆盖层 300ms 淡入铺满容器，内容从 scale(0.96) 放大并从下方上移入场。',
    demoComponent: FullscreenOverlay,
    promptZh:
      '点击按钮时，深色覆盖层在 300ms 内从透明淡入铺满整个容器；内容从 scale(0.96) + 下移 12px 出发，300ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 放大并上移到原位；关闭时整体在 240ms 内淡出并下移 8px。',
    promptEn:
      'On tap, the dark overlay fades in to cover the whole container within 300ms; its content scales up from scale(0.96) and 12px below into place within 300ms with cubic-bezier(0.22, 1, 0.36, 1); on close the whole layer fades out and drops 8px within 240ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .layer { position: absolute; inset: 0; background: #171717; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .layer.show { opacity: 1; pointer-events: auto; }
  .layer .inner { display: flex; flex-direction: column; align-items: center; gap: 12px; opacity: 0; transform: scale(.96) translateY(12px); transition: opacity 300ms cubic-bezier(.22,1,.36,1), transform 300ms cubic-bezier(.22,1,.36,1); }
  .layer.show .inner { opacity: 1; transform: scale(1) translateY(0); }
  .star { width: 48px; height: 48px; border-radius: 16px; background: rgba(255,255,255,.1); color: #fff; display: grid; place-items: center; font-size: 20px; }
  .layer h3 { margin: 0; color: #fff; font-size: 16px; }
  .layer p { margin: 0; max-width: 224px; text-align: center; color: rgba(255,255,255,.6); font-size: 12px; line-height: 1.7; }
  .layer .close { border: 0; border-radius: 999px; background: #fff; color: #171717; padding: 8px 16px; font: 600 12px/1 system-ui; cursor: pointer; }
  .layer .x { position: absolute; top: 12px; right: 12px; width: 32px; height: 32px; border: 0; border-radius: 50%; background: rgba(255,255,255,.1); color: #fff; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="open" id="openBtn" type="button">打开全屏</button>
    <div class="layer" id="layer">
      <button class="x" id="xBtn" type="button">✕</button>
      <div class="inner">
        <div class="star">✦</div>
        <h3>全屏覆盖层</h3>
        <p>覆盖层铺满整个演示容器，内容淡入上浮；关闭按钮在右上角。</p>
        <button class="close" id="closeBtn" type="button">关闭全屏</button>
      </div>
    </div>
  </div>
<script>
  var layer = document.getElementById('layer');
  document.getElementById('openBtn').addEventListener('click', function () { layer.classList.add('show'); });
  document.getElementById('closeBtn').addEventListener('click', function () { layer.classList.remove('show'); });
  document.getElementById('xBtn').addEventListener('click', function () { layer.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'notification-stack',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '通知堆叠',
    titleEn: 'Notification Stack',
    description: '点击发送后通知从右侧 40px 外滑入右上角堆叠，3.5 秒后自动上滑淡出。',
    demoComponent: NotificationStack,
    promptZh:
      '点击发送时，通知卡片在 260ms 内从右侧 40px 外 + opacity(0) + scale(0.96) 滑入右上角堆叠，缓动 cubic-bezier(0.22, 1, 0.36, 1)，最多保留 3 条；每条 3.5 秒后自动向右滑出并淡出，点 ✕ 可立即关闭，关闭后下方卡片上移补位。',
    promptEn:
      'On tap, a notification slides into the top-right stack within 260ms from 40px right with opacity(0) and scale(0.96), using cubic-bezier(0.22, 1, 0.36, 1), keeping at most 3 items; each auto-dismisses after 3.5s by sliding right and fading, or immediately via its ✕ button, with the cards below moving up to fill the gap.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .send { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .stack { position: absolute; top: 12px; right: 12px; width: 208px; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
  .note { display: flex; gap: 10px; align-items: flex-start; padding: 12px; border-radius: 12px; background: #fff; border: 1px solid #f5f5f5; box-shadow: 0 12px 30px rgba(0,0,0,.16); pointer-events: auto; animation: in 260ms cubic-bezier(.22,1,.36,1); }
  @keyframes in { from { opacity: 0; transform: translateX(40px) scale(.96); } to { opacity: 1; transform: translateX(0) scale(1); } }
  .note.out { animation: out 200ms ease forwards; }
  @keyframes out { to { opacity: 0; transform: translateX(24px) scale(.97); } }
  .dot { width: 8px; height: 8px; margin-top: 4px; border-radius: 50%; flex-shrink: 0; }
  .note b { display: block; font-size: 12px; }
  .note span { display: block; margin-top: 2px; font-size: 11px; color: #737373; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .note .x { border: 0; background: none; color: #d4d4d4; font-size: 12px; cursor: pointer; margin-left: auto; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="send" id="sendBtn" type="button">发送通知</button>
    <div class="stack" id="stack"></div>
  </div>
<script>
  var kinds = [
    { t: '上传完成', b: '设计稿-v3.fig 已同步到云端', c: '#10b981' },
    { t: '新评论', b: '林小北 回复了你的原型', c: '#0ea5e9' },
    { t: '系统提醒', b: '每周备份将于今晚 02:00 执行', c: '#f59e0b' }
  ];
  var stack = document.getElementById('stack');
  var n = 0;
  function remove(el) {
    el.classList.add('out');
    setTimeout(function () { el.remove(); }, 200);
  }
  document.getElementById('sendBtn').addEventListener('click', function () {
    var k = kinds[n % kinds.length];
    n += 1;
    var el = document.createElement('div');
    el.className = 'note';
    el.innerHTML = '<span class="dot" style="background:' + k.c + '"></span><div><b>' + k.t + '</b><span>' + k.b + '</span></div><button class="x" type="button">✕</button>';
    el.querySelector('.x').addEventListener('click', function () { remove(el); });
    stack.appendChild(el);
    while (stack.children.length > 3) stack.removeChild(stack.firstChild);
    setTimeout(function () { if (el.parentNode) remove(el); }, 3500);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-draggable',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '可拖拽弹窗',
    titleEn: 'Draggable Modal',
    description: '点击打开后弹窗缩放淡入，按住标题栏可自由拖动，拖动时放大到 1.02，双击标题栏回正。',
    demoComponent: ModalDraggable,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 35% 黑，弹窗从 scale(0.92) 用 spring(stiffness:340, damping:26) 放大淡入；按住标题栏可自由拖动，拖动范围限制在左右 90px、上下 70px 内，拖动时弹窗放大到 1.02 且阴影加深；双击标题栏弹窗回到容器中心。',
    promptEn:
      'On tap, the backdrop fades to 35% black within 200ms and the modal springs in from scale(0.92) via spring(stiffness:340, damping:26); drag it by the header anywhere within ±90px horizontally and ±70px vertically, scaling to 1.02 with a deeper shadow while dragging; double-click the header to snap it back to the center.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.35); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; margin-left: -120px; margin-top: -80px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: scale(.92); pointer-events: none; transition: opacity 200ms ease, transform 220ms cubic-bezier(.34,1.56,.64,1), box-shadow 150ms ease; overflow: hidden; }
  .modal.dragging { transform: scale(1.02); box-shadow: 0 28px 60px rgba(0,0,0,.4); transition: box-shadow 150ms ease; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: scale(1); pointer-events: auto; }
  .head { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #fafafa; cursor: grab; user-select: none; touch-action: none; font-weight: 600; font-size: 14px; }
  .head button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .body { padding: 16px; font-size: 12px; line-height: 1.7; color: #525252; }
  .line { height: 8px; border-radius: 4px; background: #f5f5f5; margin-top: 10px; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开可拖拽弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal" id="modal">
      <div class="head" id="head">可拖拽弹窗 <button type="button" id="xBtn">✕</button></div>
      <div class="body">
        按住上方标题栏拖动我，松手后停在原地；拖动时阴影加深并放大到 1.02。
        <div class="line"></div><div class="line" style="width:80%"></div>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var modal = document.getElementById('modal');
  var head = document.getElementById('head');
  var ox = 0, oy = 0, sx = 0, sy = 0, dragging = false;
  function place() { modal.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + (dragging ? 1.02 : 1) + ')'; }
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function (e) { e.stopPropagation(); wrap.classList.remove('open'); });
  head.addEventListener('pointerdown', function (e) {
    if (e.target.id === 'xBtn') return;
    dragging = true; sx = e.clientX - ox; sy = e.clientY - oy;
    modal.classList.add('dragging');
    modal.style.transition = 'box-shadow 150ms ease';
    head.setPointerCapture(e.pointerId);
  });
  head.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    ox = Math.max(-90, Math.min(90, e.clientX - sx));
    oy = Math.max(-70, Math.min(70, e.clientY - sy));
    place();
  });
  head.addEventListener('pointerup', function () {
    dragging = false;
    modal.classList.remove('dragging');
    modal.style.transition = '';
    place();
  });
  head.addEventListener('dblclick', function () {
    ox = 0; oy = 0;
    modal.style.transition = 'transform 200ms cubic-bezier(.22,1,.36,1)';
    place();
    setTimeout(function () { modal.style.transition = ''; }, 200);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-center-scale',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '居中缩放弹窗',
    titleEn: 'Center Scale Modal',
    description: '点击后毛玻璃遮罩淡入，弹窗从 scale(0.8) 弹簧放大居中，内容行依次错开上浮。',
    demoComponent: CenterScaleModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内从透明淡入到 40% 黑并带 4px 毛玻璃模糊；弹窗从 scale(0.8) + opacity(0) 出发，用 spring(stiffness:380, damping:26) 放大到 scale(1.0) 并居中；内容行从第一个起各错开 40ms、从下方 8px 上浮淡入；关闭时 180ms 内缩回 scale(0.85) 并淡出。',
    promptEn:
      'On tap, the backdrop fades to 40% black with a 4px blur within 200ms; the modal springs from scale(0.8) and opacity(0) to scale(1.0) centered via spring(stiffness:380, damping:26); content rows rise 8px and fade in, staggered 40ms apart; on close it shrinks to scale(0.85) and fades out within 180ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); backdrop-filter: blur(4px); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 220px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.8); pointer-events: none; transition: opacity 200ms ease, transform 240ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .row { margin-top: 8px; border-radius: 8px; background: #f5f5f5; padding: 8px 10px; font-size: 12px; color: #525252; }
  .wrap.open .row { animation: rise 200ms ease both; }
  .wrap.open .row:nth-child(3) { animation-delay: 40ms; }
  .wrap.open .row:nth-child(4) { animation-delay: 80ms; }
  @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .x { position: absolute; top: 10px; right: 12px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开居中弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <button class="x" id="closeBtn" type="button">✕</button>
      <h3>最近文件</h3>
      <div class="row">设计稿-v3.fig</div>
      <div class="row">原型评审记录</div>
      <div class="row">动效案例库</div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('closeBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-form',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '表单弹窗',
    titleEn: 'Form Modal',
    description: '弹窗从下方 16px 上浮淡入，填表提交后按钮变加载态，随后整窗切换为成功态。',
    demoComponent: FormModal,
    promptZh:
      '点击按钮时，遮罩在 180ms 内淡入到 45% 黑；弹窗从 scale(0.95) + 下移 16px 出发，220ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 上浮到原位；提交后按钮变加载态 800ms，随后整窗淡入切换为成功态（打勾图标从 scale(0.5) 弹簧放大）；名称为空时提交按钮置灰不可点。',
    promptEn:
      'On tap, the backdrop fades to 45% black within 180ms; the modal rises from scale(0.95) and 16px below into place within 220ms with cubic-bezier(0.22, 1, 0.36, 1); on submit the button shows a loading state for 800ms, then the whole window cross-fades to a success state with a checkmark springing from scale(0.5); the submit button is disabled while the name field is empty.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,calc(-50% + 16px)) scale(.95); pointer-events: none; transition: opacity 220ms ease, transform 220ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .modal label { display: block; margin-top: 10px; font-size: 11px; color: #737373; }
  .modal input { width: 100%; box-sizing: border-box; margin-top: 4px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 8px 10px; font-size: 13px; outline: none; }
  .modal input:focus { border-color: #171717; }
  .submit { width: 100%; margin-top: 14px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
  .submit:disabled { opacity: .4; cursor: default; }
  .ok { display: none; text-align: center; padding: 16px 0 8px; }
  .ok .tick { width: 48px; height: 48px; margin: 0 auto; border-radius: 50%; background: #dcfce7; color: #16a34a; display: grid; place-items: center; font-size: 20px; animation: pop 300ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .ok p { margin: 10px 0 0; font-size: 13px; font-weight: 600; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">新建项目</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div id="formBox">
        <h3>新建项目</h3>
        <label>项目名称<input id="nameInput" placeholder="输入名称，如 官网改版"></label>
        <label>负责人<input value="林小北"></label>
        <button class="submit" id="submitBtn" type="button" disabled>创建项目</button>
      </div>
      <div class="ok" id="okBox">
        <div class="tick">✓</div>
        <p id="okText">项目已创建</p>
        <button class="submit" id="doneBtn" type="button">完成</button>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var nameInput = document.getElementById('nameInput');
  var submitBtn = document.getElementById('submitBtn');
  function close() { wrap.classList.remove('open'); document.getElementById('formBox').style.display = 'block'; document.getElementById('okBox').style.display = 'none'; nameInput.value = ''; submitBtn.disabled = true; }
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', close);
  document.getElementById('doneBtn').addEventListener('click', close);
  nameInput.addEventListener('input', function () { submitBtn.disabled = nameInput.value.trim() === ''; });
  submitBtn.addEventListener('click', function () {
    submitBtn.textContent = '创建中…';
    submitBtn.disabled = true;
    setTimeout(function () {
      document.getElementById('okText').textContent = '项目「' + nameInput.value + '」已创建';
      document.getElementById('formBox').style.display = 'none';
      document.getElementById('okBox').style.display = 'block';
      submitBtn.textContent = '创建项目';
    }, 800);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'video-lightbox',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '视频灯箱',
    titleEn: 'Video Lightbox',
    description: '点击缩略图后 80% 黑灯箱淡入，播放器从 scale(0.9) 放大，播放时进度条匀速前进。',
    demoComponent: VideoLightbox,
    promptZh:
      '点击缩略图时，80% 黑灯箱在 200ms 内淡入；播放器从 scale(0.9) + opacity(0) 出发，用 spring(stiffness:320, damping:24) 放大到 scale(1.0)；点播放后进度条每 100ms 前进 1%，播到 100% 自动暂停并回到开头；点关闭按钮退出灯箱。',
    promptEn:
      'On tap, an 80% black lightbox fades in within 200ms; the player springs from scale(0.9) and opacity(0) to scale(1.0) via spring(stiffness:320, damping:24); pressing play advances the progress bar 1% every 100ms, and at 100% it pauses and resets to the start; the close button exits the lightbox.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .thumb { position: relative; width: 180px; height: 108px; border: 0; border-radius: 12px; background: linear-gradient(135deg,#38bdf8,#6366f1,#8b5cf6); cursor: pointer; color: #fff; font: 600 12px/1 system-ui; text-align: left; padding: 10px; }
  .thumb span { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,.9); color: #171717; display: grid; place-items: center; font-size: 13px; }
  .box { position: absolute; inset: 0; background: rgba(0,0,0,.8); display: none; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
  .box.show { display: flex; animation: fade 200ms ease; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .player { width: 240px; border-radius: 12px; overflow: hidden; background: #171717; animation: zoom 260ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes zoom { from { opacity: 0; transform: scale(.9); } to { opacity: 1; transform: scale(1); } }
  .screen { height: 120px; background: linear-gradient(135deg,#38bdf8,#6366f1,#8b5cf6); display: grid; place-items: center; color: #fff; font-size: 24px; cursor: pointer; border: 0; width: 100%; }
  .bar { height: 4px; background: rgba(255,255,255,.2); }
  .bar i { display: block; height: 100%; width: 0; background: #fff; }
  .meta { display: flex; justify-content: space-between; padding: 8px 10px; color: rgba(255,255,255,.7); font-size: 11px; }
  .close { border: 0; border-radius: 999px; background: #fff; color: #171717; padding: 7px 16px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="thumb" id="thumb" type="button">产品演示 · 01:24<span>▶</span></button>
    <div class="box" id="box">
      <div class="player">
        <button class="screen" id="screen" type="button">▶</button>
        <div class="bar"><i id="fill"></i></div>
        <div class="meta"><span id="state">已暂停 · 0%</span><span>01:24</span></div>
      </div>
      <button class="close" id="closeBtn" type="button">关闭 ✕</button>
    </div>
  </div>
<script>
  var box = document.getElementById('box');
  var screen = document.getElementById('screen');
  var fill = document.getElementById('fill');
  var state = document.getElementById('state');
  var p = 0, playing = false, timer = null;
  function tick() {
    p += 1;
    if (p >= 100) { p = 0; playing = false; screen.textContent = '▶'; clearInterval(timer); }
    fill.style.width = p + '%';
    state.textContent = (playing ? '播放中 · ' : '已暂停 · ') + p + '%';
  }
  document.getElementById('thumb').addEventListener('click', function () { box.classList.add('show'); });
  document.getElementById('closeBtn').addEventListener('click', function () { box.classList.remove('show'); playing = false; clearInterval(timer); screen.textContent = '▶'; });
  screen.addEventListener('click', function () {
    playing = !playing;
    screen.textContent = playing ? '❚❚' : '▶';
    if (playing) timer = setInterval(tick, 100);
    else clearInterval(timer);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drawer-right',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '右侧抽屉',
    titleEn: 'Right Drawer',
    description: '点击后抽屉 300ms 内从右侧滑入，遮罩同步淡入；向右拖拽超过 80px 可滑出关闭。',
    demoComponent: RightDrawer,
    promptZh:
      '点击按钮时，抽屉在 300ms 内从右侧 x(100%) 滑入到 x(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)，遮罩同步淡入到 40% 黑；向右拖拽抽屉，松手时位移超过 80px 或速度超过 500px/s 即关闭，否则 240ms 内弹回原位。',
    promptEn:
      'On tap, the drawer slides in from the right within 300ms, from x(100%) to x(0) with cubic-bezier(0.22, 1, 0.36, 1), while the backdrop fades to 40% black; drag it right and release: it closes if the offset exceeds 80px or velocity exceeds 500px/s, otherwise it springs back within 240ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .drawer { position: absolute; top: 0; bottom: 0; right: 0; width: 208px; background: #fff; box-shadow: 0 0 40px rgba(0,0,0,.25); transform: translateX(100%); transition: transform 300ms cubic-bezier(.22,1,.36,1); touch-action: none; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .drawer { transform: translateX(0); }
  .drawer header { display: flex; justify-content: space-between; align-items: center; padding: 16px; border-bottom: 1px solid #f5f5f5; font-weight: 600; font-size: 14px; }
  .drawer header button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .drawer ul { list-style: none; margin: 0; padding: 12px; }
  .drawer li { padding: 10px 12px; border-radius: 8px; font-size: 14px; color: #525252; }
  .drawer li:hover { background: #f5f5f5; }
  .drawer small { display: block; padding: 0 16px; font-size: 11px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开右侧抽屉</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="drawer" id="drawer">
      <header>个人中心 <button type="button" id="xBtn">✕</button></header>
      <ul><li>我的订单</li><li>收货地址</li><li>优惠券</li><li>客服中心</li><li>设置</li></ul>
      <small>向右拖动抽屉也可关闭</small>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var drawer = document.getElementById('drawer');
  var dragging = false, startX = 0, dx = 0, lastX = 0, lastT = 0;
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  function close() { wrap.classList.remove('open'); drawer.style.transform = ''; }
  document.getElementById('backdrop').addEventListener('click', close);
  document.getElementById('xBtn').addEventListener('click', close);
  drawer.addEventListener('pointerdown', function (e) {
    dragging = true; startX = e.clientX; lastX = e.clientX; lastT = performance.now(); dx = 0;
    drawer.style.transition = 'none';
    drawer.setPointerCapture(e.pointerId);
  });
  drawer.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = Math.max(0, e.clientX - startX);
    drawer.style.transform = 'translateX(' + dx + 'px)';
    lastX = e.clientX; lastT = performance.now();
  });
  drawer.addEventListener('pointerup', function (e) {
    if (!dragging) return;
    dragging = false;
    drawer.style.transition = '';
    var v = (e.clientX - lastX) / Math.max(1, performance.now() - lastT);
    if (v > 0.5 || dx > 80) close();
    else drawer.style.transform = '';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'top-notice-bar',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '顶部通知条',
    titleEn: 'Top Notice Bar',
    description: '点击推送后通知条 260ms 内从顶部滑入，停留 4 秒后自动上滑收起。',
    demoComponent: TopNoticeBar,
    promptZh:
      '点击按钮时，通知条在 260ms 内从顶部 y(-120%) 滑入到 y(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)；停留 4 秒后自动在 260ms 内上滑收起；点「查看」或 ✕ 立即关闭，查看后下方文案变为已查看状态。',
    promptEn:
      'On tap, the notice bar slides in from the top within 260ms, from y(-120%) to y(0) with cubic-bezier(0.22, 1, 0.36, 1); after 4 seconds it slides back up and dismisses itself within 260ms; tapping View or ✕ closes it immediately, and viewing updates the hint text to a read state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .send { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .bar { position: absolute; left: 12px; right: 12px; top: 12px; display: flex; align-items: center; gap: 10px; border-radius: 12px; background: #171717; color: #fff; padding: 10px 12px; box-shadow: 0 12px 30px rgba(0,0,0,.3); transform: translateY(-140%); opacity: 0; transition: transform 260ms cubic-bezier(.22,1,.36,1), opacity 260ms ease; }
  .bar.show { transform: translateY(0); opacity: 1; }
  .bar .ic { width: 28px; height: 28px; border-radius: 50%; background: #0ea5e9; display: grid; place-items: center; font-size: 12px; flex-shrink: 0; }
  .bar .txt { flex: 1; min-width: 0; }
  .bar b { display: block; font-size: 12px; }
  .bar span { display: block; font-size: 11px; color: rgba(255,255,255,.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bar .view { border: 0; border-radius: 999px; background: #fff; color: #171717; padding: 5px 10px; font: 600 11px/1 system-ui; cursor: pointer; }
  .bar .x { border: 0; background: none; color: rgba(255,255,255,.5); font-size: 12px; cursor: pointer; }
  .hint { font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="send" id="sendBtn" type="button">推送一条通知</button>
    <p class="hint" id="hint">通知条从顶部滑入，4 秒后自动收起</p>
    <div class="bar" id="bar">
      <span class="ic">✉</span>
      <div class="txt"><b>系统更新完成</b><span>v2.4.0 已上线，新增 12 个动效案例</span></div>
      <button class="view" id="viewBtn" type="button">查看</button>
      <button class="x" id="xBtn" type="button">✕</button>
    </div>
  </div>
<script>
  var bar = document.getElementById('bar');
  var hint = document.getElementById('hint');
  var timer = null;
  function hide() { bar.classList.remove('show'); if (timer) clearTimeout(timer); }
  document.getElementById('sendBtn').addEventListener('click', function () {
    hint.textContent = '通知条从顶部滑入，4 秒后自动收起';
    bar.classList.add('show');
    if (timer) clearTimeout(timer);
    timer = setTimeout(hide, 4000);
  });
  document.getElementById('viewBtn').addEventListener('click', function () {
    hint.textContent = '已查看最新通知';
    hide();
  });
  document.getElementById('xBtn').addEventListener('click', hide);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'loading-mask',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '加载遮罩',
    titleEn: 'Loading Mask',
    description: '点击开始后半透明遮罩淡入，环形 spinner 持续旋转，进度到 100% 切换为完成态。',
    demoComponent: LoadingMask,
    promptZh:
      '点击开始加载时，半透明遮罩在 180ms 内淡入覆盖内容区并带 2px 毛玻璃模糊；环形 spinner 以 0.8 秒一圈匀速旋转，进度条每 120ms 前进 5%；到 100% 时切换为完成态，打勾图标从 scale(0.5) 弹簧放大，点「关闭遮罩」退出。',
    promptEn:
      'On tap, a translucent mask fades in over the content within 180ms with a 2px blur; a ring spinner rotates at one turn per 0.8s while the progress bar advances 5% every 120ms; at 100% it switches to a done state with a checkmark springing from scale(0.5), and the Close button dismisses the mask.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .box { display: grid; place-items: center; width: 160px; height: 80px; border-radius: 12px; background: #f5f5f5; font-size: 12px; color: #737373; }
  .start { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .mask { position: absolute; inset: 0; background: rgba(255,255,255,.7); backdrop-filter: blur(2px); display: none; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
  .mask.show { display: flex; animation: fade 180ms ease; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .spin { width: 36px; height: 36px; border-radius: 50%; border: 3px solid #e5e5e5; border-top-color: #171717; animation: rot .8s linear infinite; }
  @keyframes rot { to { transform: rotate(360deg); } }
  .bar { width: 128px; height: 4px; border-radius: 999px; background: #e5e5e5; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: #171717; }
  .mask p { margin: 0; font-size: 12px; color: #525252; }
  .tick { width: 44px; height: 44px; border-radius: 50%; background: #16a34a; color: #fff; display: grid; place-items: center; font-size: 18px; animation: pop 300ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(.5); } to { transform: scale(1); } }
  .close { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 7px 14px; font: 600 11px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="box">页面内容区域</div>
    <button class="start" id="startBtn" type="button">开始加载</button>
    <div class="mask" id="mask">
      <div id="loadingBox" style="display:flex;flex-direction:column;align-items:center;gap:12px">
        <div class="spin"></div>
        <p id="pct">正在加载… 0%</p>
        <div class="bar"><i id="fill"></i></div>
      </div>
      <div id="doneBox" style="display:none;flex-direction:column;align-items:center;gap:12px">
        <div class="tick">✓</div>
        <p>加载完成</p>
        <button class="close" id="closeBtn" type="button">关闭遮罩</button>
      </div>
    </div>
  </div>
<script>
  var mask = document.getElementById('mask');
  var fill = document.getElementById('fill');
  var pct = document.getElementById('pct');
  var p = 0, timer = null;
  document.getElementById('startBtn').addEventListener('click', function () {
    p = 0;
    fill.style.width = '0';
    document.getElementById('loadingBox').style.display = 'flex';
    document.getElementById('doneBox').style.display = 'none';
    mask.classList.add('show');
    timer = setInterval(function () {
      p = Math.min(100, p + 5);
      fill.style.width = p + '%';
      pct.textContent = '正在加载… ' + p + '%';
      if (p >= 100) {
        clearInterval(timer);
        document.getElementById('loadingBox').style.display = 'none';
        document.getElementById('doneBox').style.display = 'flex';
      }
    }, 120);
  });
  document.getElementById('closeBtn').addEventListener('click', function () { mask.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'action-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '操作菜单',
    titleEn: 'Action Menu',
    description: '点击按钮后菜单在下方从 scale(0.95) 放大淡入，菜单项各错开 25ms 从左侧滑入。',
    demoComponent: ActionMenu,
    promptZh:
      '点击按钮时，菜单在按钮下方 180ms 内从 scale(0.95) + 下移 4px 放大淡入，缓动 cubic-bezier(0.22, 1, 0.36, 1)；菜单项从第一个起各错开 25ms、从左侧 6px 外滑入；选中一项后菜单关闭，下方文案显示已执行的操作。',
    promptEn:
      'On tap, the menu appears below the button within 180ms, scaling from scale(0.95) and 4px down with cubic-bezier(0.22, 1, 0.36, 1); items slide in from 6px left, staggered 25ms apart; picking an item closes the menu and shows the executed action in the hint text below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .anchor { position: relative; }
  .btn { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .menu { position: absolute; left: 0; top: 100%; margin-top: 8px; width: 176px; padding: 4px; border-radius: 12px; background: #fff; border: 1px solid #e5e5e5; box-shadow: 0 12px 30px rgba(0,0,0,.18); opacity: 0; transform: scale(.95) translateY(-4px); transform-origin: top; pointer-events: none; transition: opacity 180ms cubic-bezier(.22,1,.36,1), transform 180ms cubic-bezier(.22,1,.36,1); }
  .menu.show { opacity: 1; transform: scale(1) translateY(0); pointer-events: auto; }
  .menu button { display: flex; gap: 8px; width: 100%; border: 0; background: none; text-align: left; padding: 8px 12px; border-radius: 8px; font-size: 12px; color: #404040; cursor: pointer; }
  .menu button:hover { background: #f5f5f5; }
  .menu.show button { animation: slide 150ms ease both; }
  .menu.show button:nth-child(2) { animation-delay: 25ms; }
  .menu.show button:nth-child(3) { animation-delay: 50ms; }
  .menu.show button:nth-child(4) { animation-delay: 75ms; }
  @keyframes slide { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: translateX(0); } }
  .hint { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="anchor">
      <button class="btn" id="btn" type="button">更多操作 ▾</button>
      <div class="menu" id="menu">
        <button type="button">✎ 编辑文档</button>
        <button type="button">⧉ 创建副本</button>
        <button type="button">↗ 导出 PDF</button>
        <button type="button">✕ 移到回收站</button>
      </div>
    </div>
    <p class="hint" id="hint">点击按钮展开操作菜单</p>
  </div>
<script>
  var menu = document.getElementById('menu');
  var hint = document.getElementById('hint');
  document.getElementById('btn').addEventListener('click', function (e) { e.stopPropagation(); menu.classList.toggle('show'); });
  document.addEventListener('click', function () { menu.classList.remove('show'); });
  menu.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { hint.textContent = '已执行：' + b.textContent; menu.classList.remove('show'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tooltip-group',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '提示气泡组',
    titleEn: 'Tooltip Group',
    description: '一组图标按钮，悬停时对应气泡 160ms 内从下方上浮出现，同一时刻只显示一个。',
    demoComponent: TooltipGroup,
    promptZh:
      '悬停任一图标按钮时，对应气泡在 160ms 内从下方 6px + opacity(0) + scale(0.95) 上浮到原位并完全不透明，底部带 5px 小三角箭头；同一时刻只显示一个气泡，鼠标移开后 120ms 内淡出并下移 4px。',
    promptEn:
      'On hover, the matching bubble rises into place within 160ms from 6px below with opacity(0) and scale(0.95), ending fully opaque, with a 5px arrow underneath; only one bubble shows at a time, and on leave it fades out and drops 4px within 120ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .bar { display: flex; gap: 8px; padding: 8px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  .cell { position: relative; }
  .btn { width: 40px; height: 40px; border: 0; border-radius: 12px; background: #fff; font-size: 18px; color: #525252; cursor: pointer; }
  .btn:hover { background: #f5f5f5; }
  .tip { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 6px) scale(.95); margin-bottom: 8px; white-space: nowrap; border-radius: 8px; background: #171717; color: #fff; padding: 6px 10px; font-size: 11px; opacity: 0; pointer-events: none; transition: opacity 160ms ease, transform 160ms cubic-bezier(.22,1,.36,1); }
  .tip::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 5px solid transparent; border-top-color: #171717; }
  .cell:hover .tip { opacity: 1; transform: translate(-50%, 0) scale(1); }
  .hint { margin-top: 16px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="bar">
      <div class="cell"><button class="btn" type="button">▣</button><span class="tip">保存到云端</span></div>
      <div class="cell"><button class="btn" type="button">↗</button><span class="tip">分享给同事</span></div>
      <div class="cell"><button class="btn" type="button">♪</button><span class="tip">开启更新提醒</span></div>
      <div class="cell"><button class="btn" type="button">✉</button><span class="tip">发送邮件通知</span></div>
      <div class="cell"><button class="btn" type="button">⚙</button><span class="tip">打开设置</span></div>
    </div>
    <p class="hint">悬停任一图标，查看它的提示气泡</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'share-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '分享弹窗',
    titleEn: 'Share Modal',
    description: '弹窗从下方 20px 上浮淡入，分享渠道图标各错开 30ms 弹入，复制链接后变已复制态。',
    demoComponent: ShareModal,
    promptZh:
      '点击按钮时，遮罩在 180ms 内淡入到 45% 黑；弹窗从 scale(0.94) + 下移 20px 出发，220ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 上浮到原位；6 个分享渠道图标从第一个起各错开 30ms、从 scale(0.7) 弹簧弹入；点「复制链接」后按钮 1.2 秒内变为已复制态。',
    promptEn:
      'On tap, the backdrop fades to 45% black within 180ms; the modal rises from scale(0.94) and 20px below into place within 220ms with cubic-bezier(0.22, 1, 0.36, 1); six channel icons spring in from scale(0.7), staggered 30ms apart; tapping Copy Link switches the button to a copied state for 1.2 seconds.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,calc(-50% + 20px)) scale(.94); pointer-events: none; transition: opacity 220ms ease, transform 220ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px; }
  .grid button { border: 0; background: none; padding: 10px 0; border-radius: 12px; cursor: pointer; }
  .grid button:hover { background: #f5f5f5; }
  .grid .ic { width: 36px; height: 36px; margin: 0 auto; border-radius: 50%; background: #f5f5f5; display: grid; place-items: center; font-size: 16px; }
  .grid small { display: block; margin-top: 6px; font-size: 11px; color: #525252; }
  .wrap.open .grid .ic { animation: pop 260ms cubic-bezier(.34,1.56,.64,1) both; }
  .wrap.open .grid button:nth-child(2) .ic { animation-delay: 30ms; }
  .wrap.open .grid button:nth-child(3) .ic { animation-delay: 60ms; }
  .wrap.open .grid button:nth-child(4) .ic { animation-delay: 90ms; }
  .wrap.open .grid button:nth-child(5) .ic { animation-delay: 120ms; }
  .wrap.open .grid button:nth-child(6) .ic { animation-delay: 150ms; }
  @keyframes pop { from { opacity: 0; transform: scale(.7); } to { opacity: 1; transform: scale(1); } }
  .copy { width: 100%; margin-top: 12px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
  .x { position: absolute; top: 10px; right: 12px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">分享这篇文章</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <button class="x" id="closeBtn" type="button">✕</button>
      <h3>分享到</h3>
      <div class="grid">
        <button type="button"><span class="ic">✉</span><small>邮件</small></button>
        <button type="button"><span class="ic">↗</span><small>链接</small></button>
        <button type="button"><span class="ic">◐</span><small>微信</small></button>
        <button type="button"><span class="ic">♪</span><small>音乐</small></button>
        <button type="button"><span class="ic">▣</span><small>收藏</small></button>
        <button type="button"><span class="ic">⎙</span><small>打印</small></button>
      </div>
      <button class="copy" id="copyBtn" type="button">复制链接</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var copyBtn = document.getElementById('copyBtn');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('closeBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  copyBtn.addEventListener('click', function () {
    copyBtn.textContent = '✓ 链接已复制';
    setTimeout(function () { copyBtn.textContent = '复制链接'; }, 1200);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'login-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '登录弹窗',
    titleEn: 'Login Modal',
    description: '弹窗从 scale(0.92) 弹簧弹入，密码可见开关可切换，账号密码填齐后才能登录。',
    demoComponent: LoginModal,
    promptZh:
      '点击登录时，遮罩在 180ms 内淡入到 45% 黑；弹窗从 scale(0.92) + opacity(0) 出发，用 spring(stiffness:360, damping:26) 放大到 scale(1.0)；密码框右侧的可见开关切换时图标在 150ms 内翻转；账号密码都填了登录按钮才可用，登录后触发按钮变为已登录态。',
    promptEn:
      'On tap, the backdrop fades to 45% black within 180ms; the modal springs from scale(0.92) and opacity(0) to scale(1.0) via spring(stiffness:360, damping:26); the password visibility toggle flips its icon within 150ms; the login button stays disabled until both fields are filled, and after login the trigger shows a logged-in state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.92); pointer-events: none; transition: opacity 200ms ease, transform 240ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 16px; }
  .modal small { display: block; margin-top: 2px; font-size: 11px; color: #a3a3a3; }
  .modal input { width: 100%; box-sizing: border-box; margin-top: 10px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 9px 10px; font-size: 13px; outline: none; }
  .modal input:focus { border-color: #171717; }
  .pw { position: relative; }
  .pw button { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; transition: transform 150ms ease; }
  .login { width: 100%; margin-top: 14px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
  .login:disabled { opacity: .4; cursor: default; }
  .x { position: absolute; top: 10px; right: 12px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">登录</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <button class="x" id="closeBtn" type="button">✕</button>
      <h3>欢迎回来</h3>
      <small>登录后继续使用案例库</small>
      <input id="acc" placeholder="手机号 / 邮箱">
      <div class="pw">
        <input id="pw" type="password" placeholder="密码" style="padding-right:36px">
        <button type="button" id="eyeBtn">○</button>
      </div>
      <button class="login" id="loginBtn" type="button" disabled>登录</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var acc = document.getElementById('acc');
  var pw = document.getElementById('pw');
  var loginBtn = document.getElementById('loginBtn');
  var openBtn = document.getElementById('openBtn');
  function check() { loginBtn.disabled = acc.value.trim() === '' || pw.value.trim() === ''; }
  acc.addEventListener('input', check);
  pw.addEventListener('input', check);
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('closeBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('eyeBtn').addEventListener('click', function () {
    var show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    document.getElementById('eyeBtn').textContent = show ? '◉' : '○';
  });
  loginBtn.addEventListener('click', function () {
    wrap.classList.remove('open');
    openBtn.textContent = '已登录 · 退出';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'guide-mask',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '引导蒙层',
    titleEn: 'Guide Mask',
    description: '蒙层淡入后聚光框框住目标，点下一步聚光框 300ms 平滑移到下一个目标，共 3 步。',
    demoComponent: GuideMask,
    promptZh:
      '点击开始引导时，蒙层在 240ms 内淡入到 55% 黑；聚光框（透明底 + 9999px 阴影 + 2px 天蓝描边）框住第一个目标；点「下一步」聚光框在 300ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 平滑移动并缩放到下一个目标，共 3 步；点「跳过」或最后一步的「完成引导」关闭蒙层。',
    promptEn:
      'On tap, the mask fades to 55% black within 240ms; a spotlight frame (transparent fill, a 9999px shadow and a 2px sky-blue outline) frames the first target; tapping Next moves and resizes the frame to the next target within 300ms with cubic-bezier(0.22, 1, 0.36, 1), for 3 steps total; Skip or Finish on the last step dismisses the mask.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .page { position: absolute; inset: 0; padding: 20px; }
  .fake { position: absolute; border-radius: 8px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.08); }
  .spot { position: absolute; z-index: 10; border: 2px solid #38bdf8; border-radius: 12px; box-shadow: 0 0 0 9999px rgba(0,0,0,.55); opacity: 0; transition: all 300ms cubic-bezier(.22,1,.36,1); pointer-events: none; }
  .spot.show { opacity: 1; }
  .card { position: absolute; left: 50%; bottom: 16px; z-index: 20; transform: translateX(-50%); width: 240px; border-radius: 12px; background: #fff; box-shadow: 0 16px 40px rgba(0,0,0,.25); padding: 12px; display: none; }
  .card.show { display: block; animation: up 250ms ease; }
  @keyframes up { from { opacity: 0; transform: translate(-50%, 12px); } to { opacity: 1; transform: translate(-50%, 0); } }
  .card b { font-size: 12px; }
  .card p { margin: 4px 0 10px; font-size: 11px; line-height: 1.6; color: #737373; }
  .row { display: flex; justify-content: space-between; }
  .row button { border: 0; border-radius: 8px; padding: 6px 12px; font: 600 11px/1 system-ui; cursor: pointer; }
  .skip { background: none; color: #a3a3a3; }
  .next { background: #171717; color: #fff; }
  .start { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 13px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="page">
      <div class="fake" style="left:18%;top:18%;width:150px;height:32px"></div>
      <div class="fake" style="left:12%;top:48%;width:110px;height:32px"></div>
      <div class="fake" style="left:58%;top:72%;width:120px;height:32px"></div>
    </div>
    <div class="spot" id="spot"></div>
    <div class="card" id="card">
      <b id="cardTitle"></b>
      <p id="cardTip"></p>
      <div class="row">
        <button class="skip" id="skipBtn" type="button">跳过</button>
        <button class="next" id="nextBtn" type="button">下一步 →</button>
      </div>
    </div>
    <button class="start" id="startBtn" type="button">开始新手引导</button>
  </div>
<script>
  var spots = [
    { t: '1 / 3 · 搜索框', d: '在这里按关键词搜索 50 个动效案例', x: '18%', y: '18%', w: 150, h: 32 },
    { t: '2 / 3 · 分类栏', d: '按一级分类筛选：按钮、覆盖层、手势…', x: '12%', y: '48%', w: 110, h: 32 },
    { t: '3 / 3 · 收藏按钮', d: '点星标把喜欢的效果收进收藏夹', x: '58%', y: '72%', w: 120, h: 32 }
  ];
  var spot = document.getElementById('spot');
  var card = document.getElementById('card');
  var step = -1;
  function go(i) {
    step = i;
    var s = spots[i];
    document.getElementById('cardTitle').textContent = s.t;
    document.getElementById('cardTip').textContent = s.d;
    document.getElementById('nextBtn').textContent = i >= 2 ? '完成引导' : '下一步 →';
    spot.style.left = s.x; spot.style.top = s.y; spot.style.width = s.w + 'px'; spot.style.height = s.h + 'px';
    spot.classList.add('show');
    card.classList.add('show');
    document.getElementById('startBtn').style.display = 'none';
  }
  function end() {
    spot.classList.remove('show');
    card.classList.remove('show');
    document.getElementById('startBtn').style.display = 'block';
  }
  document.getElementById('startBtn').addEventListener('click', function () { go(0); });
  document.getElementById('skipBtn').addEventListener('click', end);
  document.getElementById('nextBtn').addEventListener('click', function () { if (step >= 2) end(); else go(step + 1); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'exit-confirm',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '退出确认',
    titleEn: 'Exit Confirm',
    description: '退出确认框需按住确认按钮 1 秒，进度填满后才真正退出，中途松手进度回落。',
    demoComponent: ExitConfirm,
    promptZh:
      '点击退出时确认框从 scale(0.94) + 下移 8px 弹出，遮罩 180ms 淡入到 45% 黑；按住确认按钮后深色填充条每 50ms 前进 5%，1 秒填满后真正退出并把触发按钮置为已退出态；中途松手填充条立即回落到 0，避免误触。',
    promptEn:
      'On tap, the confirm box pops from scale(0.94) and 8px down while the backdrop fades to 45% black within 180ms; holding the confirm button fills a dark bar 5% every 50ms, and at 1 second it actually exits and marks the trigger as exited; releasing early resets the fill to 0 to prevent accidental taps.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .dlg { position: absolute; left: 50%; top: 50%; width: 240px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); text-align: center; opacity: 0; transform: translate(-50%,calc(-50% + 8px)) scale(.94); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .dlg { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .dlg h3 { margin: 0; font-size: 14px; }
  .dlg p { margin: 8px 0 14px; font-size: 12px; line-height: 1.7; color: #525252; }
  .hold { position: relative; width: 100%; overflow: hidden; border: 0; border-radius: 8px; background: #dc2626; color: #fff; padding: 10px 0; font: 600 12px/1 system-ui; cursor: pointer; user-select: none; }
  .hold i { position: absolute; inset: 0 auto 0 0; width: 0; background: rgba(0,0,0,.35); }
  .hold span { position: relative; }
  .cancel { width: 100%; margin-top: 8px; border: 1px solid #e5e5e5; border-radius: 8px; background: #fff; color: #404040; padding: 9px 0; font: 600 12px/1 system-ui; cursor: pointer; }
  .hint { font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">退出登录</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="dlg">
      <h3>确定要退出吗？</h3>
      <p>退出后需要重新登录才能查看收藏。</p>
      <button class="hold" id="holdBtn" type="button"><i id="fill"></i><span>按住 1 秒确认退出</span></button>
      <button class="cancel" id="cancelBtn" type="button">取消</button>
    </div>
    <p class="hint" id="hint" style="position:absolute;bottom:14px">确认框需按住按钮 1 秒才退出</p>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var fill = document.getElementById('fill');
  var hint = document.getElementById('hint');
  var p = 0, timer = null;
  function stop() { if (timer) clearInterval(timer); timer = null; p = 0; fill.style.width = '0'; }
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); stop(); });
  document.getElementById('cancelBtn').addEventListener('click', function () { wrap.classList.remove('open'); stop(); });
  var holdBtn = document.getElementById('holdBtn');
  holdBtn.addEventListener('pointerdown', function () {
    timer = setInterval(function () {
      p += 5;
      fill.style.width = p + '%';
      if (p >= 100) {
        clearInterval(timer);
        wrap.classList.remove('open');
        document.getElementById('openBtn').textContent = '已退出登录';
        hint.textContent = '已退出登录（按住确认 1 秒才生效）';
        stop();
      }
    }, 50);
  });
  holdBtn.addEventListener('pointerup', stop);
  holdBtn.addEventListener('pointerleave', stop);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-slide-up',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '底部上滑弹窗',
    titleEn: 'Slide Up Modal',
    description: '居中弹窗从下方 60px 上滑入场，关闭时下滑淡出，与底部抽屉的区别是弹窗居中带圆角。',
    demoComponent: SlideUpModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 45% 黑；居中弹窗从下方 60px + opacity(0) 出发，280ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 上滑到中心；关闭时 240ms 内下滑 40px 并淡出。',
    promptEn:
      'On tap, the backdrop fades to 45% black within 200ms; the centered modal slides up from 60px below with opacity(0) into place within 280ms with cubic-bezier(0.22, 1, 0.36, 1); on close it slides 40px down and fades out within 240ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 220px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,calc(-50% + 60px)); pointer-events: none; transition: opacity 280ms ease, transform 280ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .modal p { margin: 8px 0 12px; font-size: 12px; line-height: 1.7; color: #525252; }
  .line { height: 8px; border-radius: 4px; background: #f5f5f5; margin-top: 8px; }
  .ok { width: 100%; margin-top: 14px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开上滑弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <h3>上滑弹窗</h3>
      <p>弹窗从下方 60px 处上滑到中心，关闭时再滑回下方并淡出。</p>
      <div class="line"></div><div class="line" style="width:80%"></div>
      <button class="ok" id="okBtn" type="button">知道了</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('okBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-blur-fade',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '模糊渐显弹窗',
    titleEn: 'Blur Fade Modal',
    description: '打开时背景内容整体模糊 6px 并变暗，弹窗只做淡入与轻微缩放，关闭后模糊解除。',
    demoComponent: BlurFadeModal,
    promptZh:
      '点击按钮时，背景内容在 240ms 内整体模糊 6px 并变暗到 85% 亮度；弹窗本身只做淡入，从 scale(0.96) + opacity(0) 在 240ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 放大到原位；关闭后背景模糊在 240ms 内解除。',
    promptEn:
      'On tap, the background content blurs by 6px and dims to 85% brightness within 240ms; the modal itself only fades in, scaling from scale(0.96) and opacity(0) into place within 240ms with cubic-bezier(0.22, 1, 0.36, 1); on close the background blur lifts within 240ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .bg { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; height: 100%; transition: filter 240ms ease; }
  .wrap.open .bg { filter: blur(6px) brightness(.85); }
  .card { width: 176px; height: 64px; border-radius: 12px; background: linear-gradient(135deg,#fde68a,#fda4af); display: grid; place-items: center; font-size: 12px; font-weight: 600; color: #525252; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .modal { position: absolute; left: 50%; top: 50%; width: 220px; padding: 16px; border-radius: 16px; background: rgba(255,255,255,.92); backdrop-filter: blur(8px); box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.96); pointer-events: none; transition: opacity 240ms ease, transform 240ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .modal p { margin: 8px 0 12px; font-size: 12px; line-height: 1.7; color: #525252; }
  .ok { width: 100%; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
  .x { position: absolute; top: 10px; right: 12px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="bg">
      <div class="card">背景内容会被模糊</div>
      <button class="open" id="openBtn" type="button">打开模糊弹窗</button>
    </div>
    <div class="modal">
      <button class="x" id="closeBtn" type="button">✕</button>
      <h3>模糊渐显</h3>
      <p>弹窗本身只做淡入，视觉焦点靠背景整体模糊 6px + 变暗来衬托。</p>
      <button class="ok" id="okBtn" type="button">关闭</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('closeBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('okBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drawer-top',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '顶部抽屉',
    titleEn: 'Top Drawer',
    description: '点击后面板 280ms 内从顶部滑下，遮罩同步淡入；向上拖拽超过 60px 可关闭。',
    demoComponent: TopDrawer,
    promptZh:
      '点击按钮时，面板在 280ms 内从顶部 y(-100%) 滑下到 y(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)，遮罩同步淡入到 40% 黑；向上拖拽面板，松手时位移超过 60px 或速度超过 500px/s 即关闭，否则 240ms 内弹回原位。',
    promptEn:
      'On tap, the panel slides down from the top within 280ms, from y(-100%) to y(0) with cubic-bezier(0.22, 1, 0.36, 1), while the backdrop fades to 40% black; drag it up and release: it closes if the offset exceeds 60px or velocity exceeds 500px/s, otherwise it springs back within 240ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 280ms ease; }
  .panel { position: absolute; left: 0; right: 0; top: 0; border-radius: 0 0 16px 16px; background: #fff; box-shadow: 0 20px 40px rgba(0,0,0,.25); transform: translateY(-100%); transition: transform 280ms cubic-bezier(.22,1,.36,1); touch-action: none; padding: 16px; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .panel { transform: translateY(0); }
  .panel h3 { margin: 0; font-size: 14px; }
  .panel p { margin: 8px 0 0; font-size: 12px; line-height: 1.7; color: #525252; }
  .bar { width: 40px; height: 6px; margin: 12px auto 0; border-radius: 999px; background: #e5e5e5; }
  .x { position: absolute; top: 14px; right: 16px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开顶部抽屉</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="panel" id="panel">
      <button class="x" id="xBtn" type="button">✕</button>
      <h3>通知与公告</h3>
      <p>本周新增 37 个覆盖层动效案例，案例库总数达到 137 个。向上拖动面板也可关闭。</p>
      <div class="bar"></div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var panel = document.getElementById('panel');
  var dragging = false, startY = 0, dy = 0, lastY = 0, lastT = 0;
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  function close() { wrap.classList.remove('open'); panel.style.transform = ''; }
  document.getElementById('backdrop').addEventListener('click', close);
  document.getElementById('xBtn').addEventListener('click', close);
  panel.addEventListener('pointerdown', function (e) {
    dragging = true; startY = e.clientY; lastY = e.clientY; lastT = performance.now(); dy = 0;
    panel.style.transition = 'none';
    panel.setPointerCapture(e.pointerId);
  });
  panel.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dy = Math.min(0, e.clientY - startY);
    panel.style.transform = 'translateY(' + dy + 'px)';
    lastY = e.clientY; lastT = performance.now();
  });
  panel.addEventListener('pointerup', function (e) {
    if (!dragging) return;
    dragging = false;
    panel.style.transition = '';
    var v = (e.clientY - lastY) / Math.max(1, performance.now() - lastT);
    if (v < -0.5 || dy < -60) close();
    else panel.style.transform = '';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toast-bottom',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '底部提示条',
    titleEn: 'Bottom Toast',
    description: '点击后提示条 240ms 内从底部中心上浮出现，3 秒后自动下滑消失，点撤销可立即关闭。',
    demoComponent: BottomToast,
    promptZh:
      '点击删除按钮时，提示条在 240ms 内从底部 y(24px) + opacity(0) 上浮到原位，缓动 cubic-bezier(0.22, 1, 0.36, 1)；停留 3 秒后自动下滑 16px 并淡出；点「撤销」立即关闭，下方文案变为已撤销删除。',
    promptEn:
      'On tap, the toast rises from 24px below with opacity(0) into place within 240ms with cubic-bezier(0.22, 1, 0.36, 1); after 3 seconds it slides 16px down and fades out; tapping Undo closes it immediately and updates the hint to a reverted state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .del { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .toast { position: absolute; bottom: 16px; left: 50%; display: flex; align-items: center; gap: 12px; border-radius: 999px; background: #171717; color: #fff; padding: 8px 8px 8px 16px; font-size: 12px; box-shadow: 0 12px 30px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%, 24px); pointer-events: none; transition: opacity 240ms ease, transform 240ms cubic-bezier(.22,1,.36,1); }
  .toast.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
  .toast button { border: 0; border-radius: 999px; background: rgba(255,255,255,.15); color: #fff; padding: 5px 10px; font: 600 11px/1 system-ui; cursor: pointer; }
  .hint { position: absolute; bottom: 64px; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="del" id="delBtn" type="button">删除这条笔记</button>
    <p class="hint" id="hint">底部提示条 3 秒后自动消失</p>
    <div class="toast" id="toast">
      <span>笔记已删除</span>
      <button type="button" id="undoBtn">撤销</button>
    </div>
  </div>
<script>
  var toast = document.getElementById('toast');
  var hint = document.getElementById('hint');
  var timer = null;
  document.getElementById('delBtn').addEventListener('click', function () {
    hint.textContent = '底部提示条 3 秒后自动消失';
    toast.classList.add('show');
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 3000);
  });
  document.getElementById('undoBtn').addEventListener('click', function () {
    toast.classList.remove('show');
    hint.textContent = '已撤销删除';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toast-progress',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '进度提示条',
    titleEn: 'Progress Toast',
    description: '提示条从底部上浮，底部有一条 3.5 秒走完的进度线，走完自动关闭，点 ✕ 可提前关闭。',
    demoComponent: ProgressToast,
    promptZh:
      '点击同步按钮时，提示条在 240ms 内从底部 y(24px) 上浮出现；底部进度线从 100% 宽度开始，在 3.5 秒内以 linear 匀速缩到 0%，走完后提示条下滑淡出；点 ✕ 可提前关闭。',
    promptEn:
      'On tap, the toast rises from 24px below within 240ms; a progress line at its bottom shrinks from 100% to 0% width over 3.5 seconds with linear easing, then the toast slides down and fades out; tapping ✕ closes it early.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .send { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .toast { position: absolute; bottom: 16px; left: 50%; width: 240px; overflow: hidden; border-radius: 12px; background: #171717; color: #fff; box-shadow: 0 12px 30px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%, 24px); pointer-events: none; transition: opacity 240ms ease, transform 240ms cubic-bezier(.22,1,.36,1); }
  .toast.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
  .toast .row { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; font-size: 12px; }
  .toast .x { border: 0; background: none; color: rgba(255,255,255,.5); font-size: 12px; cursor: pointer; }
  .toast .bar { height: 2px; background: #10b981; }
  .toast.show .bar { animation: shrink 3.5s linear forwards; }
  @keyframes shrink { from { width: 100%; } to { width: 0; } }
</style>
</head>
<body>
  <div class="wrap">
    <button class="send" id="sendBtn" type="button">同步数据</button>
    <div class="toast" id="toast">
      <div class="row"><span>✓ 数据已同步到云端</span><button class="x" id="xBtn" type="button">✕</button></div>
      <div class="bar"></div>
    </div>
  </div>
<script>
  var toast = document.getElementById('toast');
  var timer = null;
  function hide() { toast.classList.remove('show'); if (timer) clearTimeout(timer); }
  document.getElementById('sendBtn').addEventListener('click', function () {
    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');
    if (timer) clearTimeout(timer);
    timer = setTimeout(hide, 3500);
  });
  document.getElementById('xBtn').addEventListener('click', hide);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'calendar-popover',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '日历选择浮层',
    titleEn: 'Calendar Popover',
    description: '点击输入框后日历浮层 180ms 内从上方 6px 下落淡入，点选日期后关闭并回填。',
    demoComponent: CalendarPopover,
    promptZh:
      '点击输入框时，日历浮层在 180ms 内从上方 6px + opacity(0) + scale(0.97) 下落淡入，缓动 cubic-bezier(0.22, 1, 0.36, 1)；点选某一天后浮层 150ms 内淡出关闭，输入框填入「2026 年 12 月 × 日」；已选日期在日历中以深色底高亮。',
    promptEn:
      'On tap, the calendar drops in from 6px above with opacity(0) and scale(0.97) within 180ms with cubic-bezier(0.22, 1, 0.36, 1); picking a day fades it out within 150ms and fills the input with the selected date; the chosen day stays highlighted with a dark background.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .anchor { position: relative; }
  .field { width: 224px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 10px 12px; font: 600 13px/1 system-ui; color: #404040; cursor: pointer; text-align: left; }
  .cal { position: absolute; left: 0; top: 100%; margin-top: 8px; width: 256px; border-radius: 16px; border: 1px solid #e5e5e5; background: #fff; box-shadow: 0 12px 30px rgba(0,0,0,.18); padding: 12px; opacity: 0; transform: translateY(-6px) scale(.97); pointer-events: none; transition: opacity 180ms ease, transform 180ms cubic-bezier(.22,1,.36,1); }
  .cal.show { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
  .cal h4 { margin: 0 0 8px; font-size: 12px; text-align: center; }
  .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; font-size: 11px; }
  .grid .w { color: #a3a3a3; padding: 4px 0; }
  .grid button { border: 0; background: none; border-radius: 6px; padding: 6px 0; font-size: 12px; color: #404040; cursor: pointer; }
  .grid button:hover { background: #f5f5f5; }
  .grid button.sel { background: #171717; color: #fff; font-weight: 600; }
</style>
</head>
<body>
  <div class="anchor">
    <button class="field" id="field" type="button">选择日期 <span style="float:right;color:#a3a3a3">▦</span></button>
    <div class="cal" id="cal">
      <h4>2026 年 12 月</h4>
      <div class="grid" id="grid"></div>
    </div>
  </div>
<script>
  var grid = document.getElementById('grid');
  var cal = document.getElementById('cal');
  var field = document.getElementById('field');
  var weeks = ['日', '一', '二', '三', '四', '五', '六'];
  weeks.forEach(function (w) { var s = document.createElement('span'); s.className = 'w'; s.textContent = w; grid.appendChild(s); });
  for (var d = 1; d <= 30; d++) {
    (function (day) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = day;
      b.addEventListener('click', function () {
        grid.querySelectorAll('button').forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        field.firstChild.textContent = '2026 年 12 月 ' + day + ' 日 ';
        cal.classList.remove('show');
      });
      grid.appendChild(b);
    })(d);
  }
  field.addEventListener('click', function (e) { e.stopPropagation(); cal.classList.toggle('show'); });
  document.addEventListener('click', function () { cal.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'search-overlay',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '搜索覆盖层',
    titleEn: 'Search Overlay',
    description: '点击搜索框后全屏覆盖层 240ms 淡入，输入框自动聚焦，输入关键词实时过滤结果。',
    demoComponent: SearchOverlay,
    promptZh:
      '点击搜索框时，全屏覆盖层在 240ms 内从透明淡入（背景 95% 白 + 毛玻璃），输入框自动聚焦；输入关键词后结果列表实时过滤，匹配项从第一个起各错开 30ms、从左侧 8px 滑入；无结果时显示空态文案，点结果或 ✕ 关闭覆盖层。',
    promptEn:
      'On tap, a fullscreen overlay fades in within 240ms (95% white with a blur) and focuses the input; typing filters the result list live, with matches sliding in from 8px left, staggered 30ms apart; an empty state appears when nothing matches, and tapping a result or ✕ closes the overlay.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .fake { display: flex; align-items: center; gap: 8px; width: 224px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 10px 12px; font-size: 13px; color: #a3a3a3; cursor: pointer; }
  .fake kbd { margin-left: auto; border: 1px solid #e5e5e5; border-radius: 6px; background: #fafafa; padding: 2px 6px; font-size: 10px; }
  .layer { position: absolute; inset: 0; background: rgba(255,255,255,.95); backdrop-filter: blur(4px); padding: 16px; opacity: 0; pointer-events: none; transition: opacity 240ms ease; }
  .layer.show { opacity: 1; pointer-events: auto; }
  .search { display: flex; align-items: center; gap: 8px; border-bottom: 1px solid #e5e5e5; padding-bottom: 12px; }
  .search input { flex: 1; border: 0; outline: none; font-size: 14px; }
  .search button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .list button { display: flex; gap: 8px; width: 100%; border: 0; background: none; text-align: left; padding: 10px 8px; border-radius: 8px; font-size: 13px; color: #404040; cursor: pointer; }
  .list button:hover { background: #f5f5f5; }
  .layer.show .list button { animation: slide 200ms ease both; }
  .layer.show .list button:nth-child(2) { animation-delay: 30ms; }
  .layer.show .list button:nth-child(3) { animation-delay: 60ms; }
  @keyframes slide { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }
  .empty { padding: 16px 0; text-align: center; font-size: 12px; color: #a3a3a3; display: none; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="fake" id="fakeBtn" type="button">⌕ 搜索动效案例… <kbd>⌘K</kbd></button>
    <div class="layer" id="layer">
      <div class="search">
        <span style="color:#a3a3a3">⌕</span>
        <input id="q" placeholder="输入关键词搜索…">
        <button type="button" id="xBtn">✕</button>
      </div>
      <div class="list" id="list"></div>
      <p class="empty" id="empty">没有找到相关案例</p>
    </div>
  </div>
<script>
  var all = ['弹窗缩放进入', '底部抽屉半屏停留', '图片灯箱', '通知堆叠', '可拖拽弹窗', '气泡提示', '右侧抽屉', '视频灯箱'];
  var layer = document.getElementById('layer');
  var list = document.getElementById('list');
  var empty = document.getElementById('empty');
  var q = document.getElementById('q');
  function render() {
    list.innerHTML = '';
    var hits = all.filter(function (t) { return t.indexOf(q.value) !== -1; });
    empty.style.display = hits.length ? 'none' : 'block';
    hits.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = '▸ ' + t;
      b.addEventListener('click', function () { layer.classList.remove('show'); });
      list.appendChild(b);
    });
  }
  document.getElementById('fakeBtn').addEventListener('click', function () { layer.classList.add('show'); q.value = ''; render(); q.focus(); });
  document.getElementById('xBtn').addEventListener('click', function () { layer.classList.remove('show'); });
  q.addEventListener('input', render);
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'command-palette',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '命令面板',
    titleEn: 'Command Palette',
    description: '点击后面板从 scale(0.96) 弹出并自动聚焦输入，输入过滤命令列表，点选后显示执行反馈。',
    demoComponent: CommandPalette,
    promptZh:
      '点击按钮时，遮罩在 180ms 内淡入到 40% 黑；命令面板从 scale(0.96) + 下移 8px 出发，200ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 弹出并自动聚焦输入框；输入关键词实时过滤命令列表，点选一项后关闭面板，下方文案显示已执行的命令。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 180ms; the palette pops from scale(0.96) and 8px below within 200ms with cubic-bezier(0.22, 1, 0.36, 1) and focuses the input; typing filters the command list live, and picking one closes the palette and shows the executed command in the hint text.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .pal { position: absolute; left: 50%; top: 32px; width: 280px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%, 8px) scale(.96); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .pal { opacity: 1; transform: translate(-50%, 0) scale(1); pointer-events: auto; }
  .pal .search { display: flex; align-items: center; gap: 8px; border-bottom: 1px solid #f5f5f5; padding: 10px 12px; }
  .pal input { flex: 1; border: 0; outline: none; font-size: 13px; }
  .pal kbd { border: 1px solid #e5e5e5; border-radius: 6px; background: #fafafa; padding: 2px 6px; font-size: 10px; color: #a3a3a3; }
  .list { max-height: 176px; overflow: auto; padding: 6px; }
  .list button { display: flex; justify-content: space-between; width: 100%; border: 0; background: none; text-align: left; padding: 8px 10px; border-radius: 8px; font-size: 13px; color: #404040; cursor: pointer; }
  .list button:hover { background: #f5f5f5; }
  .hint { font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开命令面板 ⌘K</button>
    <p class="hint" id="hint">输入关键词过滤命令</p>
    <div class="backdrop" id="backdrop"></div>
    <div class="pal">
      <div class="search"><span style="color:#a3a3a3">⌕</span><input id="q" placeholder="输入命令…"><kbd>ESC</kbd></div>
      <div class="list" id="list"></div>
    </div>
  </div>
<script>
  var cmds = [['新建文档', '⌘ N'], ['保存当前文件', '⌘ S'], ['快速打开文件', '⌘ P'], ['打开设置', '⌘ ,'], ['清空缓存', '⌘ ⇧ K']];
  var wrap = document.getElementById('wrap');
  var list = document.getElementById('list');
  var q = document.getElementById('q');
  var hint = document.getElementById('hint');
  function render() {
    list.innerHTML = '';
    var hits = cmds.filter(function (c) { return c[0].indexOf(q.value) !== -1; });
    if (!hits.length) list.innerHTML = '<p style="padding:12px;text-align:center;font-size:12px;color:#a3a3a3">无匹配命令</p>';
    hits.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span>' + c[0] + '</span><kbd>' + c[1] + '</kbd>';
      b.addEventListener('click', function () { hint.textContent = '已执行：' + c[0]; wrap.classList.remove('open'); q.value = ''; });
      list.appendChild(b);
    });
  }
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); q.value = ''; render(); q.focus(); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  q.addEventListener('input', render);
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'image-magnifier',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '图片放大镜',
    titleEn: 'Image Magnifier',
    description: '悬停图片时出现圆形放大镜，内部以 2 倍放大显示同一区域，放大镜实时跟随鼠标。',
    demoComponent: ImageMagnifier,
    promptZh:
      '鼠标移入图片时，圆形放大镜在 120ms 内淡入；放大镜直径 80px，内部以 2 倍放大显示鼠标所在区域的同一画面，背景定位随鼠标百分比实时同步；鼠标移动时放大镜以 75ms 的过渡平滑跟随，移出图片后放大镜淡出。',
    promptEn:
      'On hover, a circular magnifier fades in within 120ms; the 80px lens shows the same area at 2× zoom, with its background position synced live to the cursor percentage; the lens follows the mouse with a 75ms smoothing transition and fades out on leave.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .pic { position: relative; width: 280px; height: 160px; border-radius: 16px; background: linear-gradient(135deg,#fcd34d,#fb7185,#818cf8); cursor: crosshair; overflow: hidden; }
  .pic::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.7), transparent 45%), radial-gradient(circle at 70% 75%, rgba(255,255,255,.6), transparent 35%); }
  .lens { position: absolute; width: 80px; height: 80px; margin: -40px 0 0 -40px; border: 2px solid #fff; border-radius: 50%; box-shadow: 0 8px 24px rgba(0,0,0,.3); pointer-events: none; opacity: 0; transition: opacity 120ms ease, left 75ms linear, top 75ms linear; background-image: linear-gradient(135deg,#fcd34d,#fb7185,#818cf8); background-size: 560px 320px; }
  .pic:hover .lens { opacity: 1; }
  .cap { position: absolute; bottom: 8px; left: 10px; color: #fff; font-size: 12px; font-weight: 600; z-index: 1; }
  .hint { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="pic" id="pic">
      <span class="cap">悬停查看 2× 放大镜</span>
      <div class="lens" id="lens"></div>
    </div>
    <p class="hint">放大镜实时跟随鼠标，显示 2 倍细节</p>
  </div>
<script>
  var pic = document.getElementById('pic');
  var lens = document.getElementById('lens');
  pic.addEventListener('mousemove', function (e) {
    var r = pic.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width * 100;
    var py = (e.clientY - r.top) / r.height * 100;
    lens.style.left = px + '%';
    lens.style.top = py + '%';
    lens.style.backgroundPosition = px + '% ' + py + '%';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'select-dropdown-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '下拉选择浮层',
    titleEn: 'Select Dropdown Menu',
    description: '点击后选项列表 180ms 内从上方 6px 下落淡入，选中项打勾并回填，列表支持滚动。',
    demoComponent: DropdownSelect,
    promptZh:
      '点击按钮时，选项列表在 180ms 内从上方 6px + opacity(0) + scale(0.97) 下落淡入，缓动 cubic-bezier(0.22, 1, 0.36, 1)，箭头同步旋转 180°；选项从第一个起各错开 20ms、从左侧 6px 滑入；选中后打勾并回填按钮文案，列表超过 6 项时可滚动。',
    promptEn:
      'On tap, the option list drops in from 6px above with opacity(0) and scale(0.97) within 180ms with cubic-bezier(0.22, 1, 0.36, 1), while the arrow rotates 180°; options slide in from 6px left, staggered 20ms apart; picking one checks it and fills the button, and the list scrolls past 6 items.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .anchor { position: relative; }
  .btn { display: flex; justify-content: space-between; align-items: center; width: 192px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 10px 12px; font: 600 13px/1 system-ui; color: #404040; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,.05); }
  .btn .arr { transition: transform 180ms ease; color: #a3a3a3; }
  .anchor.open .btn .arr { transform: rotate(180deg); }
  .list { position: absolute; left: 0; top: 100%; margin-top: 8px; width: 192px; max-height: 176px; overflow: auto; border-radius: 12px; border: 1px solid #e5e5e5; background: #fff; box-shadow: 0 12px 30px rgba(0,0,0,.18); padding: 4px; opacity: 0; transform: translateY(-6px) scale(.97); pointer-events: none; transition: opacity 180ms ease, transform 180ms cubic-bezier(.22,1,.36,1); }
  .anchor.open .list { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
  .list button { display: flex; justify-content: space-between; width: 100%; border: 0; background: none; text-align: left; padding: 8px 12px; border-radius: 8px; font-size: 13px; color: #404040; cursor: pointer; }
  .list button:hover { background: #f5f5f5; }
  .anchor.open .list button { animation: slide 150ms ease both; }
  .anchor.open .list button:nth-child(2) { animation-delay: 20ms; }
  .anchor.open .list button:nth-child(3) { animation-delay: 40ms; }
  .anchor.open .list button:nth-child(4) { animation-delay: 60ms; }
  @keyframes slide { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: translateX(0); } }
  .hint { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="anchor" id="anchor">
      <button class="btn" id="btn" type="button"><span id="val">全部状态</span><span class="arr">▾</span></button>
      <div class="list" id="list"></div>
    </div>
    <p class="hint" id="hint">当前选择：全部状态</p>
  </div>
<script>
  var opts = ['全部状态', '进行中', '待审核', '已完成', '已归档', '已取消'];
  var anchor = document.getElementById('anchor');
  var list = document.getElementById('list');
  var val = document.getElementById('val');
  var hint = document.getElementById('hint');
  var cur = '全部状态';
  function render() {
    list.innerHTML = '';
    opts.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span>' + o + '</span>' + (o === cur ? '<span>✓</span>' : '');
      b.addEventListener('click', function () {
        cur = o;
        val.textContent = o;
        hint.textContent = '当前选择：' + o;
        anchor.classList.remove('open');
        render();
      });
      list.appendChild(b);
    });
  }
  document.getElementById('btn').addEventListener('click', function (e) { e.stopPropagation(); anchor.classList.toggle('open'); });
  document.addEventListener('click', function () { anchor.classList.remove('open'); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'color-picker-popover',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '取色器浮层',
    titleEn: 'Color Picker Popover',
    description: '点击色块按钮后调色板 180ms 内从 scale(0.95) 弹出，点选颜色后按钮与预览区同步变色。',
    demoComponent: ColorPickerPopover,
    promptZh:
      '点击色块按钮时，调色板在 180ms 内从 scale(0.95) + 下移 4px 弹出，缓动 cubic-bezier(0.22, 1, 0.36, 1)；10 个色块从第一个起各错开 15ms、从 scale(0.6) 弹入；点选颜色后按钮色块、色值文案与下方预览区在 200ms 内同步过渡变色。',
    promptEn:
      'On tap, the palette pops from scale(0.95) and 4px down within 180ms with cubic-bezier(0.22, 1, 0.36, 1); ten swatches spring in from scale(0.6), staggered 15ms apart; picking a color updates the button swatch, the hex label and the preview area together with a 200ms color transition.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .anchor { position: relative; }
  .btn { display: flex; align-items: center; gap: 8px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 8px 12px; font: 600 12px/1 system-ui; cursor: pointer; }
  .btn .sw { width: 20px; height: 20px; border-radius: 6px; border: 1px solid rgba(0,0,0,.1); transition: background 200ms ease; }
  .pal { position: absolute; left: 0; top: 100%; margin-top: 8px; width: 192px; border-radius: 16px; border: 1px solid #e5e5e5; background: #fff; box-shadow: 0 12px 30px rgba(0,0,0,.18); padding: 12px; opacity: 0; transform: scale(.95) translateY(-4px); pointer-events: none; transition: opacity 180ms ease, transform 180ms cubic-bezier(.22,1,.36,1); }
  .pal.show { opacity: 1; transform: scale(1) translateY(0); pointer-events: auto; }
  .grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
  .grid button { width: 100%; aspect-ratio: 1; border: 1px solid rgba(0,0,0,.1); border-radius: 8px; cursor: pointer; color: #fff; font-size: 12px; }
  .pal.show .grid button { animation: pop 200ms cubic-bezier(.34,1.56,.64,1) both; }
  .pal.show .grid button:nth-child(2) { animation-delay: 15ms; }
  .pal.show .grid button:nth-child(3) { animation-delay: 30ms; }
  .pal.show .grid button:nth-child(4) { animation-delay: 45ms; }
  .pal.show .grid button:nth-child(5) { animation-delay: 60ms; }
  @keyframes pop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
  .pal p { margin: 8px 0 0; text-align: center; font: 11px/1 monospace; color: #a3a3a3; }
  .preview { width: 192px; height: 40px; margin-top: 12px; border-radius: 12px; background: #171717; transition: background 200ms ease; }
</style>
</head>
<body>
  <div>
    <div class="anchor">
      <button class="btn" id="btn" type="button"><span class="sw" id="sw"></span><span id="hex" style="font-family:monospace">#171717</span><span style="color:#a3a3a3">▾</span></button>
      <div class="pal" id="pal">
        <div class="grid" id="grid"></div>
        <p id="hex2">#171717</p>
      </div>
    </div>
    <div class="preview" id="preview"></div>
  </div>
<script>
  var colors = ['#171717', '#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#0ea5e9', '#4f46e5', '#9333ea', '#db2777', '#f5f5f5'];
  var pal = document.getElementById('pal');
  var grid = document.getElementById('grid');
  var cur = '#171717';
  function apply(c) {
    cur = c;
    document.getElementById('sw').style.background = c;
    document.getElementById('hex').textContent = c;
    document.getElementById('hex2').textContent = c;
    document.getElementById('preview').style.background = c;
  }
  colors.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.style.background = c;
    b.addEventListener('click', function () { apply(c); pal.classList.remove('show'); render(); });
    grid.appendChild(b);
  });
  function render() {
    grid.querySelectorAll('button').forEach(function (b, i) { b.textContent = colors[i] === cur ? '✓' : ''; b.style.color = colors[i] === '#f5f5f5' ? '#171717' : '#fff'; });
  }
  document.getElementById('btn').addEventListener('click', function (e) { e.stopPropagation(); pal.classList.toggle('show'); });
  document.addEventListener('click', function () { pal.classList.remove('show'); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'step-wizard-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '分步引导弹窗',
    titleEn: 'Step Wizard Modal',
    description: '3 步表单弹窗：每步内容 200ms 横向滑动切换，顶部进度条同步加宽，最后提交切换完成态。',
    demoComponent: StepWizardModal,
    promptZh:
      '点击新建向导时，弹窗从 scale(0.94) 弹出；每步内容切换时旧内容在 200ms 内左滑淡出、新内容从右侧 24px 滑入，顶部进度条同步在 300ms 内加宽到对应比例（1/3、2/3、100%）；最后一步提交后整窗切换为完成态。',
    promptEn:
      'On tap, the modal pops from scale(0.94); switching steps slides the old content out left and the new content in from 24px right within 200ms, while the top progress bar widens to the matching fraction (1/3, 2/3, 100%) within 300ms; submitting the last step cross-fades the whole window to a done state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 256px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.94); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .track { height: 4px; background: #f5f5f5; }
  .track i { display: block; height: 100%; width: 33.3%; background: #171717; transition: width 300ms ease; }
  .body { padding: 16px; }
  .step { animation: slide 200ms ease; }
  @keyframes slide { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: translateX(0); } }
  .step small { font-size: 11px; color: #a3a3a3; }
  .step h3 { margin: 4px 0; font-size: 14px; }
  .step p { margin: 0; font-size: 12px; line-height: 1.7; color: #525252; }
  .step input { width: 100%; box-sizing: border-box; margin-top: 12px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 8px 10px; font-size: 13px; outline: none; }
  .row { display: flex; justify-content: space-between; margin-top: 16px; }
  .row button { border: 0; border-radius: 8px; padding: 8px 14px; font: 600 12px/1 system-ui; cursor: pointer; }
  .back { background: none; color: #737373; }
  .next { background: #171717; color: #fff; }
  .done { text-align: center; padding: 12px 0; }
  .done .t { font-size: 24px; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">新建向导</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="track"><i id="fill"></i></div>
      <div class="body">
        <div id="stepBox"></div>
        <div class="row" id="navRow">
          <button class="back" id="backBtn" type="button">取消</button>
          <button class="next" id="nextBtn" type="button">下一步 →</button>
        </div>
      </div>
    </div>
  </div>
<script>
  var steps = [
    ['第 1 步 / 共 3 步', '基本信息', '填写项目名称与一句话介绍。'],
    ['第 2 步 / 共 3 步', '选择模板', '从空白、博客、作品集里选一个起点。'],
    ['第 3 步 / 共 3 步', '邀请成员', '输入同事邮箱，邀请他们一起协作。']
  ];
  var wrap = document.getElementById('wrap');
  var stepBox = document.getElementById('stepBox');
  var fill = document.getElementById('fill');
  var backBtn = document.getElementById('backBtn');
  var nextBtn = document.getElementById('nextBtn');
  var step = 0, done = false;
  function render() {
    fill.style.width = done ? '100%' : ((step + 1) / 3 * 100) + '%';
    if (done) {
      stepBox.innerHTML = '<div class="done"><div class="t">✓</div><h3 style="margin:8px 0 0;font-size:14px">创建完成</h3><p style="margin:4px 0 0;font-size:12px;color:#737373">向导已走完 3 步，项目已就绪。</p></div>';
      document.getElementById('navRow').style.display = 'none';
      return;
    }
    document.getElementById('navRow').style.display = 'flex';
    var s = steps[step];
    stepBox.innerHTML = '<div class="step"><small>' + s[0] + '</small><h3>' + s[1] + '</h3><p>' + s[2] + '</p><input placeholder="在这一步输入内容…"></div>';
    backBtn.textContent = step === 0 ? '取消' : '← 上一步';
    nextBtn.textContent = step === 2 ? '完成创建' : '下一步 →';
  }
  function close() { wrap.classList.remove('open'); step = 0; done = false; render(); }
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); render(); });
  document.getElementById('backdrop').addEventListener('click', close);
  backBtn.addEventListener('click', function () { if (step === 0) close(); else { step -= 1; render(); } });
  nextBtn.addEventListener('click', function () { if (step === 2) { done = true; render(); } else { step += 1; render(); } });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'notification-center',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '通知中心',
    titleEn: 'Notification Center',
    description: '点铃铛后面板 260ms 内从右侧滑入，未读数角标同步清零，点一条标记已读。',
    demoComponent: NotificationCenter,
    promptZh:
      '点击铃铛时，通知面板在 260ms 内从右侧 x(40px) + opacity(0) 滑入，缓动 cubic-bezier(0.22, 1, 0.36, 1)，未读红点随面板内容联动；点一条通知后该条红点消失、角标数字减 1；点「全部已读」后所有红点与角标同时消失。',
    promptEn:
      'On tap, the notification panel slides in from 40px right with opacity(0) within 260ms with cubic-bezier(0.22, 1, 0.36, 1); tapping an item clears its red dot and decrements the badge by one; tapping Mark all read clears every dot and the badge at once.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .bell { position: relative; width: 44px; height: 44px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; font-size: 18px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.06); }
  .badge { position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; border-radius: 999px; background: #ef4444; color: #fff; display: grid; place-items: center; font-size: 10px; font-weight: 700; padding: 0 5px; }
  .badge.hide { display: none; }
  .panel { position: absolute; top: 12px; right: 12px; bottom: 12px; width: 224px; border-radius: 16px; background: #fff; box-shadow: 0 16px 40px rgba(0,0,0,.2); overflow: hidden; transform: translateX(40px); opacity: 0; pointer-events: none; transition: opacity 260ms ease, transform 260ms cubic-bezier(.22,1,.36,1); }
  .panel.show { transform: translateX(0); opacity: 1; pointer-events: auto; }
  .panel header { display: flex; justify-content: space-between; align-items: center; padding: 12px; border-bottom: 1px solid #f5f5f5; font-size: 13px; font-weight: 600; }
  .panel header button { border: 0; background: none; color: #0284c7; font-size: 11px; cursor: pointer; }
  .item { display: flex; gap: 8px; width: 100%; border: 0; background: none; text-align: left; padding: 10px 12px; cursor: pointer; }
  .item:hover { background: #fafafa; }
  .dot { width: 8px; height: 8px; margin-top: 4px; border-radius: 50%; background: #ef4444; flex-shrink: 0; }
  .dot.read { background: #e5e5e5; }
  .item b { display: block; font-size: 12px; font-weight: 500; color: #404040; }
  .item span { display: block; margin-top: 2px; font-size: 11px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="bell" id="bellBtn" type="button">♪<span class="badge" id="badge">2</span></button>
    <div class="panel" id="panel">
      <header>通知中心 <button type="button" id="readAll">全部已读</button></header>
      <div id="list"></div>
    </div>
  </div>
<script>
  var items = [
    { t: '林小北 评论了你的原型', time: '2 分钟前', unread: true },
    { t: '设计稿-v3.fig 已同步', time: '1 小时前', unread: true },
    { t: '每周备份已完成', time: '昨天', unread: false }
  ];
  var panel = document.getElementById('panel');
  var badge = document.getElementById('badge');
  var list = document.getElementById('list');
  function render() {
    list.innerHTML = '';
    var n = 0;
    items.forEach(function (it, i) {
      if (it.unread) n += 1;
      var b = document.createElement('button');
      b.className = 'item';
      b.type = 'button';
      b.innerHTML = '<span class="dot' + (it.unread ? '' : ' read') + '"></span><span><b>' + it.t + '</b><span>' + it.time + '</span></span>';
      b.addEventListener('click', function () { items[i].unread = false; render(); });
      list.appendChild(b);
    });
    badge.textContent = n;
    badge.classList.toggle('hide', n === 0);
  }
  document.getElementById('bellBtn').addEventListener('click', function () { panel.classList.toggle('show'); });
  document.getElementById('readAll').addEventListener('click', function () { items.forEach(function (it) { it.unread = false; }); render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nested-context-menu',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '嵌套右键菜单',
    titleEn: 'Nested Context Menu',
    description: '右键在光标处弹出菜单，悬停「更多」项时子菜单 150ms 内从右侧滑出，选中后关闭全部。',
    demoComponent: NestedContextMenu,
    promptZh:
      '在指定区域右键时，菜单在光标处 120ms 内从 scale(0.92) 放大淡入，超出容器边缘时自动向内收；悬停「更多」项时子菜单在 150ms 内从左侧 8px 外滑出；选中任意项后显示执行反馈并关闭全部菜单，点击空白处也关闭。',
    promptEn:
      'On right-click, the menu pops at the cursor within 120ms from scale(0.92), shifting inward if it would overflow the container; hovering More slides a submenu out from 8px left within 150ms; picking any item shows feedback and closes all menus, as does clicking empty space.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .zone { border: 1px dashed #d4d4d4; border-radius: 16px; background: #fafafa; padding: 28px 24px; text-align: center; font-size: 14px; color: #404040; }
  .zone small { display: block; margin-top: 6px; font-size: 12px; color: #a3a3a3; }
  .menu { position: absolute; width: 160px; padding: 4px; border-radius: 12px; background: #fff; border: 1px solid #e5e5e5; box-shadow: 0 12px 30px rgba(0,0,0,.18); display: none; z-index: 10; }
  .menu.show { display: block; animation: pop 120ms cubic-bezier(.22,1,.36,1); }
  @keyframes pop { from { opacity: 0; transform: scale(.92); } to { opacity: 1; transform: scale(1); } }
  .menu button { display: block; width: 100%; border: 0; background: none; text-align: left; padding: 8px 12px; border-radius: 8px; font-size: 12px; color: #404040; cursor: pointer; }
  .menu button:hover { background: #f5f5f5; }
  .has-sub { position: relative; }
  .sub { position: absolute; left: 100%; top: 0; margin-left: 4px; width: 144px; padding: 4px; border-radius: 12px; background: #fff; border: 1px solid #e5e5e5; box-shadow: 0 12px 30px rgba(0,0,0,.18); display: none; }
  .has-sub:hover .sub { display: block; animation: slide 150ms ease; }
  @keyframes slide { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }
  .hint { font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="zone" id="zone">在此区域右键试试<small>「更多」项悬停会展开子菜单</small></div>
    <p class="hint" id="hint">右键试试</p>
    <div class="menu" id="menu">
      <button type="button">打开</button>
      <button type="button">重命名</button>
      <div class="has-sub">
        <button type="button">更多 <span style="float:right">›</span></button>
        <div class="sub">
          <button type="button">导出 PDF</button>
          <button type="button">导出图片</button>
          <button type="button">打印</button>
        </div>
      </div>
      <button type="button" style="color:#ef4444">删除</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var menu = document.getElementById('menu');
  var hint = document.getElementById('hint');
  wrap.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    var r = wrap.getBoundingClientRect();
    var x = Math.min(e.clientX - r.left, r.width - 170);
    var y = Math.min(e.clientY - r.top, r.height - 170);
    menu.style.left = x + 'px';
    menu.style.top = y + 'px';
    menu.classList.add('show');
  });
  document.addEventListener('click', function () { menu.classList.remove('show'); });
  menu.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { hint.textContent = '已执行：' + b.textContent.replace('›', '').trim(); menu.classList.remove('show'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tooltip-follow',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '跟随提示',
    titleEn: 'Follow Tooltip',
    description: '悬停色块时提示气泡出现并实时跟随鼠标移动，带 75ms 滞后平滑，离开后淡出。',
    demoComponent: FollowTooltip,
    promptZh:
      '鼠标移入色块时，提示气泡在 120ms 内淡入，显示在光标右下方 14px 处；鼠标移动时气泡以 75ms 的 left/top 过渡平滑跟随，实时显示当前色块的名称与日期；鼠标离开色块后气泡在 120ms 内淡出。',
    promptEn:
      'On hover, the tooltip fades in within 120ms, appearing 14px below-right of the cursor; as the mouse moves, the bubble follows smoothly with a 75ms left/top transition, always showing the current block name and date; on leave it fades out within 120ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { position: relative; display: flex; gap: 8px; }
  .cell { width: 80px; height: 96px; border-radius: 12px; cursor: pointer; }
  .c1 { background: linear-gradient(135deg,#fbbf24,#f43f5e); }
  .c2 { background: linear-gradient(135deg,#34d399,#0284c7); }
  .c3 { background: linear-gradient(135deg,#f9a8d4,#6366f1); }
  .tip { position: absolute; z-index: 10; white-space: nowrap; border-radius: 8px; background: #171717; color: #fff; padding: 6px 10px; font-size: 11px; pointer-events: none; opacity: 0; transition: opacity 120ms ease, left 75ms linear, top 75ms linear; }
  .tip.show { opacity: 1; }
  .hint { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="row" id="row">
      <div class="cell c1" data-name="日落海岸 · 2026-11-02"></div>
      <div class="cell c2" data-name="森林晨雾 · 2026-10-18"></div>
      <div class="cell c3" data-name="粉色晚霞 · 2026-09-30"></div>
      <div class="tip" id="tip"></div>
    </div>
    <p class="hint">悬停色块，提示气泡跟随鼠标</p>
  </div>
<script>
  var row = document.getElementById('row');
  var tip = document.getElementById('tip');
  row.querySelectorAll('.cell').forEach(function (cell) {
    cell.addEventListener('mousemove', function (e) {
      var r = row.getBoundingClientRect();
      tip.textContent = cell.getAttribute('data-name');
      tip.style.left = (e.clientX - r.left + 14) + 'px';
      tip.style.top = (e.clientY - r.top - 14) + 'px';
      tip.classList.add('show');
    });
    cell.addEventListener('mouseleave', function () { tip.classList.remove('show'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tooltip-long-press',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '长按气泡',
    titleEn: 'Long Press Tooltip',
    description: '按住按钮 500ms 后气泡从下方上浮出现，松手淡出；按住时下方出现填充进度条。',
    demoComponent: LongPressTooltip,
    promptZh:
      '按住按钮时，下方出现一条 500ms 走完的填充进度条；按住满 500ms 后气泡在 160ms 内从下方 6px + opacity(0) + scale(0.95) 上浮出现，带 5px 小三角箭头；松手后气泡在 120ms 内淡出，提前松手则不出现。',
    promptEn:
      'On press-and-hold, a fill bar appears under the button and completes in 500ms; once held for 500ms, the bubble rises from 6px below with opacity(0) and scale(0.95) within 160ms, with a 5px arrow; releasing fades it out within 120ms, and releasing early shows nothing.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .anchor { position: relative; }
  .btn { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 12px 20px; font: 600 14px/1 system-ui; cursor: pointer; user-select: none; }
  .fill { position: absolute; left: 0; bottom: -6px; height: 4px; width: 0; border-radius: 999px; background: #0ea5e9; }
  .anchor.holding .fill { width: 100%; transition: width 500ms linear; }
  .tip { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 6px) scale(.95); margin-bottom: 10px; white-space: nowrap; border-radius: 8px; background: #171717; color: #fff; padding: 6px 10px; font-size: 11px; opacity: 0; pointer-events: none; transition: opacity 160ms ease, transform 160ms cubic-bezier(.22,1,.36,1); }
  .tip::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 5px solid transparent; border-top-color: #171717; }
  .tip.show { opacity: 1; transform: translate(-50%, 0) scale(1); }
  .hint { margin-top: 20px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="anchor" id="anchor">
      <button class="btn" id="btn" type="button">长按我 0.5 秒</button>
      <span class="fill"></span>
      <span class="tip" id="tip">长按触发的补充说明</span>
    </div>
    <p class="hint">按住 500ms 才出现气泡，防误触</p>
  </div>
<script>
  var anchor = document.getElementById('anchor');
  var btn = document.getElementById('btn');
  var tip = document.getElementById('tip');
  var timer = null;
  btn.addEventListener('pointerdown', function () {
    anchor.classList.add('holding');
    timer = setTimeout(function () { tip.classList.add('show'); }, 500);
  });
  function end() {
    if (timer) clearTimeout(timer);
    anchor.classList.remove('holding');
    tip.classList.remove('show');
  }
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointerleave', end);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'floating-panel',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '悬浮面板',
    titleEn: 'Floating Panel',
    description: '迷你播放器面板可自由拖动，拖动时放大到 1.03 且阴影加深，松手后停在原地。',
    demoComponent: FloatingPanel,
    promptZh:
      '迷你播放器面板悬浮在内容区右下角；按住拖动时面板在 150ms 内放大到 scale(1.03)，阴影加深到 0 24px 48px rgba(0,0,0,0.28)；拖动范围限制在容器内，松手后停在当前位置；点播放按钮可切换播放/暂停态。',
    promptEn:
      'A mini player panel floats at the bottom-right of the content area; while dragging it scales to 1.03 within 150ms with a deeper shadow (0 24px 48px rgba(0,0,0,0.28)); dragging stays inside the container and it rests where released; the play button toggles play/pause.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .bg { display: grid; place-items: center; height: 100%; font-size: 12px; color: #a3a3a3; }
  .panel { position: absolute; right: 16px; bottom: 16px; display: flex; align-items: center; gap: 10px; width: 200px; padding: 10px; border-radius: 16px; background: #fff; box-shadow: 0 12px 30px rgba(0,0,0,.2); cursor: grab; user-select: none; touch-action: none; transition: box-shadow 150ms ease; }
  .panel.dragging { cursor: grabbing; box-shadow: 0 24px 48px rgba(0,0,0,.28); }
  .cover { width: 40px; height: 40px; border-radius: 8px; background: linear-gradient(135deg,#38bdf8,#6366f1); color: #fff; display: grid; place-items: center; font-size: 14px; flex-shrink: 0; }
  .panel .txt { flex: 1; min-width: 0; }
  .panel b { display: block; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .panel span { display: block; font-size: 11px; color: #a3a3a3; }
  .play { width: 32px; height: 32px; border: 0; border-radius: 50%; background: #171717; color: #fff; font-size: 11px; cursor: pointer; flex-shrink: 0; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="bg">页面内容（面板可拖到任意位置）</div>
    <div class="panel" id="panel">
      <div class="cover">♪</div>
      <div class="txt"><b>夜航星 · 演示曲目</b><span id="state">已暂停</span></div>
      <button class="play" id="playBtn" type="button">▶</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var panel = document.getElementById('panel');
  var playBtn = document.getElementById('playBtn');
  var state = document.getElementById('state');
  var playing = false;
  var dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
  playBtn.addEventListener('click', function () {
    playing = !playing;
    playBtn.textContent = playing ? '❚❚' : '▶';
    state.textContent = playing ? '播放中 01:12 / 03:45' : '已暂停';
  });
  panel.addEventListener('pointerdown', function (e) {
    if (e.target === playBtn) return;
    dragging = true;
    sx = e.clientX - ox; sy = e.clientY - oy;
    panel.classList.add('dragging');
    panel.style.transition = 'none';
    panel.setPointerCapture(e.pointerId);
  });
  panel.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var r = wrap.getBoundingClientRect();
    ox = Math.max(-r.width + 220, Math.min(0, e.clientX - sx));
    oy = Math.max(-r.height + 90, Math.min(0, e.clientY - sy));
    panel.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(1.03)';
  });
  panel.addEventListener('pointerup', function () {
    dragging = false;
    panel.classList.remove('dragging');
    panel.style.transform = 'translate(' + ox + 'px,' + oy + 'px)';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-shake',
    componentCategory: '覆盖层',
    interactionType: '物理回弹/惯性',
    titleZh: '抖动弹窗',
    titleEn: 'Shake Modal',
    description: '邀请码为空时点提交，弹窗左右抖动 400ms，输入框边框变红并显示错误提示。',
    demoComponent: ShakeModal,
    promptZh:
      '邀请码为空时点提交，弹窗在 400ms 内按 x: 0,-10,10,-8,8,-4,0 的关键帧左右抖动，同时输入框边框变红并淡入错误提示「邀请码不能为空」；输入内容后错误提示消失，再次提交不再抖动。',
    promptEn:
      'Submitting an empty invite code shakes the modal left and right for 400ms along x keyframes 0,-10,10,-8,8,-4,0, while the input border turns red and an error message fades in; typing clears the error, and a filled submission no longer shakes.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.94); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal.shake { animation: shake 400ms ease; }
  @keyframes shake { 0%,100% { transform: translate(-50%,-50%); } 20% { transform: translate(calc(-50% - 10px),-50%); } 40% { transform: translate(calc(-50% + 10px),-50%); } 60% { transform: translate(calc(-50% - 8px),-50%); } 80% { transform: translate(calc(-50% + 8px),-50%); } 90% { transform: translate(calc(-50% - 4px),-50%); } }
  .modal h3 { margin: 0; font-size: 14px; }
  .modal input { width: 100%; box-sizing: border-box; margin-top: 12px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 9px 10px; font-size: 13px; outline: none; }
  .modal input.err { border-color: #ef4444; }
  .err-msg { display: none; margin: 6px 0 0; font-size: 11px; color: #ef4444; }
  .err-msg.show { display: block; animation: fade 150ms ease; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .submit { width: 100%; margin-top: 12px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">输入邀请码</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal" id="modal">
      <h3>输入邀请码</h3>
      <input id="code" placeholder="如 ABC-1234">
      <p class="err-msg" id="errMsg">邀请码不能为空</p>
      <button class="submit" id="submitBtn" type="button">提交</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var modal = document.getElementById('modal');
  var code = document.getElementById('code');
  var errMsg = document.getElementById('errMsg');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  code.addEventListener('input', function () { code.classList.remove('err'); errMsg.classList.remove('show'); });
  document.getElementById('submitBtn').addEventListener('click', function () {
    if (code.value.trim() === '') {
      code.classList.add('err');
      errMsg.classList.add('show');
      modal.classList.remove('shake');
      void modal.offsetWidth;
      modal.classList.add('shake');
    } else {
      wrap.classList.remove('open');
    }
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-flip',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '翻转弹窗',
    titleEn: 'Flip Modal',
    description: '弹窗弹入后点查看详情，卡片 500ms 内绕 Y 轴翻转 180° 显示背面，再点翻回正面。',
    demoComponent: FlipModal,
    promptZh:
      '点击打开时弹窗从 scale(0.92) 弹入；点「查看详情」后卡片在 500ms 内绕 Y 轴翻转 180° 显示背面（会员权益），缓动 cubic-bezier(0.22, 1, 0.36, 1)，带 800px 透视与背面隐藏；再点「返回」翻回正面。',
    promptEn:
      'On tap, the modal pops from scale(0.92); tapping View details flips the card 180° around the Y axis within 500ms to show the back (member benefits), with cubic-bezier(0.22, 1, 0.36, 1), 800px perspective and backface hidden; tapping Back flips it to the front.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .scene { position: absolute; left: 50%; top: 50%; width: 240px; height: 176px; transform: translate(-50%,-50%) scale(.92); opacity: 0; pointer-events: none; transition: opacity 200ms ease, transform 200ms ease; perspective: 800px; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .scene { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .card { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 500ms cubic-bezier(.22,1,.36,1); }
  .card.flipped { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; border-radius: 16px; padding: 16px; box-shadow: 0 20px 50px rgba(0,0,0,.3); backface-visibility: hidden; }
  .front { background: #fff; }
  .back { background: #171717; color: #fff; transform: rotateY(180deg); }
  .face h3 { margin: 0; font-size: 14px; }
  .face p, .face li { font-size: 12px; line-height: 1.7; color: #525252; }
  .back p, .back li { color: rgba(255,255,255,.7); }
  .face ul { margin: 8px 0 0; padding-left: 16px; }
  .face button { width: 100%; margin-top: 12px; border: 0; border-radius: 8px; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
  .front button { background: #171717; color: #fff; }
  .back button { background: #fff; color: #171717; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开翻转弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="scene">
      <div class="card" id="card">
        <div class="face front">
          <h3>年度会员</h3>
          <p>解锁全部 137 个动效案例的高清演示与代码片段。</p>
          <button type="button" id="flipBtn">查看详情 →</button>
        </div>
        <div class="face back">
          <h3>会员权益</h3>
          <ul><li>全部案例代码下载</li><li>每周新增案例推送</li><li>专属动效咨询通道</li></ul>
          <button type="button" id="backBtn">← 返回</button>
        </div>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var card = document.getElementById('card');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); card.classList.remove('flipped'); });
  document.getElementById('flipBtn').addEventListener('click', function () { card.classList.add('flipped'); });
  document.getElementById('backBtn').addEventListener('click', function () { card.classList.remove('flipped'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'modal-morph',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '变形弹窗',
    titleEn: 'Morph Modal',
    description: '点击底部小胶囊，弹窗以 spring 从胶囊位置放大变形展开，关闭时缩回胶囊原位。',
    demoComponent: MorphModal,
    promptZh:
      '点击底部「＋ 新建」胶囊时，弹窗从胶囊位置出发，以 spring(stiffness:320, damping:26) 从 scale(0.3) + 下移 40px 放大变形展开到完整尺寸；内容项从第一个起各错开 40ms、从下方 8px 上浮淡入；关闭时 200ms 内缩回胶囊原位并淡出。',
    promptEn:
      'Tapping the bottom New pill expands the modal from the pill position, springing from scale(0.3) and 40px below to full size via spring(stiffness:320, damping:26); content items rise 8px and fade in, staggered 40ms apart; on close it shrinks back to the pill within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .pill { position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%); border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 10px 20px; font: 600 14px/1 system-ui; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,.25); }
  .pill:active { transform: translateX(-50%) scale(.94); }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; bottom: 24px; width: 240px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); padding: 16px; opacity: 0; transform: translateX(-50%) translateY(40px) scale(.3); transform-origin: bottom center; pointer-events: none; transition: opacity 220ms ease, transform 260ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .modal button.item { display: block; width: 100%; border: 0; background: none; text-align: left; padding: 10px 12px; border-radius: 8px; font-size: 13px; color: #404040; cursor: pointer; }
  .modal button.item:hover { background: #f5f5f5; }
  .wrap.open .modal button.item { animation: rise 200ms ease both; }
  .wrap.open .modal button.item:nth-child(3) { animation-delay: 40ms; }
  .wrap.open .modal button.item:nth-child(4) { animation-delay: 80ms; }
  @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .x { position: absolute; top: 10px; right: 12px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="pill" id="pillBtn" type="button">＋ 新建</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <button class="x" id="closeBtn" type="button">✕</button>
      <h3>快速新建</h3>
      <button class="item" type="button">新建文档</button>
      <button class="item" type="button">新建文件夹</button>
      <button class="item" type="button">从模板创建</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('pillBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('closeBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'confetti-modal',
    componentCategory: '覆盖层',
    interactionType: '粒子/特效',
    titleZh: '庆祝弹窗',
    titleEn: 'Confetti Modal',
    description: '点击领取后弹窗弹簧弹入，同时 16 片彩带从顶部以不同速度、角度下落旋转 1.2 秒。',
    demoComponent: ConfettiModal,
    promptZh:
      '点击领取奖励时，弹窗从 scale(0.7) 用 spring(stiffness:340, damping:20) 弹入；同时 16 片彩带从顶部出发，在 1.2 秒内以 ease-in 下落 320px 并旋转 360°，每片延迟 0~0.24 秒、颜色在 5 种中轮换，随后淡出。',
    promptEn:
      'On tap, the modal springs in from scale(0.7) via spring(stiffness:340, damping:20); at the same time 16 confetti pieces fall from the top, dropping 320px and rotating 360° over 1.2 seconds with ease-in, each delayed 0–0.24s and cycling through 5 colors, then fading out.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); text-align: center; opacity: 0; transform: translate(-50%,-50%) scale(.7); pointer-events: none; transition: opacity 200ms ease, transform 260ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal .star { font-size: 30px; }
  .modal h3 { margin: 8px 0 0; font-size: 14px; }
  .modal p { margin: 4px 0 0; font-size: 12px; color: #737373; }
  .ok { width: 100%; margin-top: 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
  .confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .piece { position: absolute; top: -12px; width: 6px; height: 10px; border-radius: 2px; }
  .wrap.open .piece { animation: fall 1.2s ease-in forwards; }
  @keyframes fall { to { transform: translateY(330px) rotate(360deg); opacity: 0; } }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">领取奖励</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="confetti" id="confetti"></div>
    <div class="modal">
      <div class="star">★</div>
      <h3>恭喜获得 7 天会员</h3>
      <p>奖励已发放到你的账户</p>
      <button class="ok" id="okBtn" type="button">开心收下</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var confetti = document.getElementById('confetti');
  var colors = ['#f59e0b', '#ef4444', '#10b981', '#0ea5e9', '#8b5cf6'];
  for (var i = 0; i < 16; i++) {
    var p = document.createElement('span');
    p.className = 'piece';
    p.style.left = ((i * 61) % 100) + '%';
    p.style.background = colors[i % 5];
    p.style.animationDelay = ((i % 5) * 0.06) + 's';
    confetti.appendChild(p);
  }
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('okBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'countdown-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '倒计时弹窗',
    titleEn: 'Countdown Modal',
    description: '打开后环形进度每秒缩减 1/5，5 秒倒计时结束自动关闭，点「再想想」立即取消。',
    demoComponent: CountdownModal,
    promptZh:
      '点击领取后弹窗从 scale(0.94) 弹出；顶部环形进度每秒缩减 1/5，数字同步从 5 减到 0，环形以 1 秒 linear 过渡；倒计时到 0 时弹窗自动关闭；点「立即领取」或「再想想」立即关闭并停止计时。',
    promptEn:
      'On tap, the modal pops from scale(0.94); a ring at the top shrinks by one fifth each second while the number counts 5 down to 0, the ring animating with a 1s linear transition; at 0 the modal closes itself; tapping Claim now or Maybe later closes it immediately and stops the timer.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 16px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); text-align: center; opacity: 0; transform: translate(-50%,-50%) scale(.94); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .ring { position: relative; width: 48px; height: 48px; margin: 0 auto; }
  .ring svg { width: 48px; height: 48px; transform: rotate(-90deg); }
  .ring circle { fill: none; stroke-width: 3; }
  .ring .fg { stroke: #171717; stroke-linecap: round; transition: stroke-dashoffset 1s linear; }
  .ring b { position: absolute; inset: 0; display: grid; place-items: center; font-size: 14px; }
  .modal h3 { margin: 12px 0 0; font-size: 14px; }
  .modal p { margin: 4px 0 0; font-size: 12px; color: #737373; }
  .claim { width: 100%; margin-top: 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px; font: 600 12px/1 system-ui; cursor: pointer; }
  .later { width: 100%; margin-top: 8px; border: 0; background: none; color: #a3a3a3; padding: 6px; font-size: 12px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">领取限时优惠</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="ring">
        <svg viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15" stroke="#f5f5f5"></circle>
          <circle class="fg" id="fg" cx="18" cy="18" r="15" stroke-dasharray="94.2" stroke-dashoffset="0"></circle>
        </svg>
        <b id="num">5</b>
      </div>
      <h3>限时优惠即将失效</h3>
      <p id="tip">8 折券将在 5 秒后过期</p>
      <button class="claim" id="claimBtn" type="button">立即领取</button>
      <button class="later" id="laterBtn" type="button">再想想</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var fg = document.getElementById('fg');
  var num = document.getElementById('num');
  var tip = document.getElementById('tip');
  var left = 5, timer = null;
  var CIRC = 94.2;
  function close() { wrap.classList.remove('open'); if (timer) clearInterval(timer); }
  document.getElementById('openBtn').addEventListener('click', function () {
    wrap.classList.add('open');
    left = 5;
    num.textContent = '5';
    tip.textContent = '8 折券将在 5 秒后过期';
    fg.style.strokeDashoffset = '0';
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      left -= 1;
      if (left <= 0) { close(); return; }
      num.textContent = left;
      tip.textContent = '8 折券将在 ' + left + ' 秒后过期';
      fg.style.strokeDashoffset = String(CIRC * (1 - left / 5));
    }, 1000);
  });
  document.getElementById('claimBtn').addEventListener('click', close);
  document.getElementById('laterBtn').addEventListener('click', close);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'fullscreen-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '全屏菜单',
    titleEn: 'Fullscreen Menu',
    description: '点击汉堡图标后深色全屏菜单 280ms 淡入，导航链接从下方 24px 依次错开 60ms 上浮入场。',
    demoComponent: FullscreenMenu,
    promptZh:
      '点击汉堡图标时，深色全屏菜单在 280ms 内从透明淡入铺满容器；5 个导航链接从下方 24px + opacity(0) 出发，各错开 60ms、300ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 上浮入场；点任意链接后菜单关闭，下方文案显示当前页面。',
    promptEn:
      'On tap, a dark fullscreen menu fades in to cover the container within 280ms; five nav links rise from 24px below with opacity(0), staggered 60ms apart, entering within 300ms with cubic-bezier(0.22, 1, 0.36, 1); tapping any link closes the menu and shows the current page in the hint text.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .burger { width: 44px; height: 44px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 18px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.06); }
  .menu { position: absolute; inset: 0; background: #171717; opacity: 0; pointer-events: none; transition: opacity 280ms ease; }
  .menu.show { opacity: 1; pointer-events: auto; }
  .menu .x { position: absolute; top: 16px; right: 16px; width: 40px; height: 40px; border: 0; border-radius: 50%; background: rgba(255,255,255,.1); color: #fff; font-size: 14px; cursor: pointer; }
  .links { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; height: 100%; padding: 0 40px; gap: 4px; }
  .links button { border: 0; background: none; padding: 6px 0; font: 600 24px/1.3 system-ui; color: rgba(255,255,255,.9); cursor: pointer; text-align: left; }
  .links button:hover { color: #fff; }
  .menu.show .links button { animation: rise 300ms cubic-bezier(.22,1,.36,1) both; }
  .menu.show .links button:nth-child(2) { animation-delay: 60ms; }
  .menu.show .links button:nth-child(3) { animation-delay: 120ms; }
  .menu.show .links button:nth-child(4) { animation-delay: 180ms; }
  .menu.show .links button:nth-child(5) { animation-delay: 240ms; }
  @keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  .menu small { margin: 24px 0 0 40px; display: block; font-size: 11px; color: rgba(255,255,255,.4); }
  .hint { font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="burger" id="burgerBtn" type="button">☰</button>
    <p class="hint" id="hint">点击汉堡图标打开全屏菜单</p>
    <div class="menu" id="menu">
      <button class="x" id="xBtn" type="button">✕</button>
      <div class="links" id="links">
        <button type="button">首页</button>
        <button type="button">案例库</button>
        <button type="button">收藏夹</button>
        <button type="button">关于我们</button>
        <button type="button">联系方式</button>
      </div>
      <small>交互设计案例库 · 137 个效果</small>
    </div>
  </div>
<script>
  var menu = document.getElementById('menu');
  var hint = document.getElementById('hint');
  document.getElementById('burgerBtn').addEventListener('click', function () { menu.classList.add('show'); });
  document.getElementById('xBtn').addEventListener('click', function () { menu.classList.remove('show'); });
  document.getElementById('links').querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { hint.textContent = '当前页面：' + b.textContent; menu.classList.remove('show'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'info-popover',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '信息浮层',
    titleEn: 'Info Popover',
    description: '点击 ⓘ 后信息卡 180ms 内从下方 6px 上浮出现，带标题、说明与链接，再点或点外部关闭。',
    demoComponent: InfoPopover,
    promptZh:
      '点击 ⓘ 图标时，信息卡在 180ms 内从下方 6px + opacity(0) + scale(0.96) 上浮出现，底部带 6px 小三角箭头指向图标，缓动 cubic-bezier(0.22, 1, 0.36, 1)；再点一次 ⓘ 或点外部空白处，信息卡在 150ms 内淡出关闭。',
    promptEn:
      'On tap, the info card rises from 6px below with opacity(0) and scale(0.96) within 180ms, with a 6px arrow pointing at the icon and cubic-bezier(0.22, 1, 0.36, 1) easing; tapping the icon again or clicking outside fades it out within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .line { position: relative; font-size: 14px; color: #404040; }
  .info { display: inline-grid; place-items: center; width: 20px; height: 20px; border: 1px solid #d4d4d4; border-radius: 50%; background: #fff; font-size: 11px; color: #737373; cursor: pointer; vertical-align: middle; }
  .info:hover { border-color: #171717; color: #171717; }
  .card { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 6px) scale(.96); margin-bottom: 10px; width: 224px; border-radius: 12px; border: 1px solid #e5e5e5; background: #fff; box-shadow: 0 12px 30px rgba(0,0,0,.18); padding: 12px; opacity: 0; pointer-events: none; transition: opacity 180ms ease, transform 180ms cubic-bezier(.22,1,.36,1); text-align: left; }
  .card::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 6px solid transparent; border-top-color: #fff; }
  .card.show { opacity: 1; transform: translate(-50%, 0) scale(1); pointer-events: auto; }
  .card b { font-size: 12px; }
  .card p { margin: 4px 0 8px; font-size: 11px; line-height: 1.6; color: #737373; }
  .card a { font-size: 11px; font-weight: 600; color: #0284c7; text-decoration: none; cursor: pointer; }
  .hint { margin-top: 16px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <p class="line">会员价格按月结算
      <span style="position:relative">
        <button class="info" id="infoBtn" type="button">ⓘ</button>
        <span class="card" id="card">
          <b>计费说明</b>
          <p>会员按自然月计费，每月 1 日自动续费；年付可享 8 折，随时可在设置中取消。</p>
          <a id="moreLink">查看完整价格 →</a>
        </span>
      </span>
    </p>
    <p class="hint">点击 ⓘ 查看计费说明浮层</p>
  </div>
<script>
  var card = document.getElementById('card');
  document.getElementById('infoBtn').addEventListener('click', function (e) { e.stopPropagation(); card.classList.toggle('show'); });
  document.addEventListener('click', function () { card.classList.remove('show'); });
  document.getElementById('moreLink').addEventListener('click', function () { card.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'quick-view-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '快速预览弹窗',
    titleEn: 'Quick View Modal',
    description: '点击商品卡后预览弹窗 220ms 内从 scale(0.94) 弹出，尺码可选，加入购物车后变已加入态。',
    demoComponent: QuickViewModal,
    promptZh:
      '点击商品卡时，遮罩在 180ms 内淡入到 45% 黑；预览弹窗从 scale(0.94) + opacity(0) 出发，220ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 放大到 scale(1.0)；尺码按钮点选后 150ms 内切换选中态（深色底白字）；点「加入购物车」后按钮 1.2 秒内变为已加入态。',
    promptEn:
      'On tap, the backdrop fades to 45% black within 180ms; the quick-view modal scales from scale(0.94) and opacity(0) to scale(1.0) within 220ms with cubic-bezier(0.22, 1, 0.36, 1); size buttons switch to a dark selected state within 150ms; tapping Add to cart switches the button to an added state for 1.2 seconds.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .prod { width: 176px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; text-align: left; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.05); }
  .prod .img { height: 96px; background: linear-gradient(135deg,#bae6fd,#c7d2fe); display: grid; place-items: center; font-size: 28px; }
  .prod .meta { padding: 12px; }
  .prod b { font-size: 13px; }
  .prod span { display: block; margin-top: 2px; font-size: 11px; color: #a3a3a3; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.45); opacity: 0; pointer-events: none; transition: opacity 180ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 256px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.94); pointer-events: none; transition: opacity 220ms ease, transform 220ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal .img { position: relative; height: 112px; background: linear-gradient(135deg,#bae6fd,#c7d2fe); display: grid; place-items: center; font-size: 32px; }
  .modal .x { position: absolute; top: 8px; right: 8px; width: 28px; height: 28px; border: 0; border-radius: 50%; background: rgba(255,255,255,.9); color: #525252; font-size: 12px; cursor: pointer; }
  .modal .body { padding: 16px; }
  .modal .top { display: flex; justify-content: space-between; align-items: baseline; }
  .modal .top b { font-size: 14px; }
  .modal .top span { font-size: 14px; font-weight: 700; }
  .modal small { display: block; margin-top: 4px; font-size: 11px; color: #a3a3a3; }
  .sizes { display: flex; gap: 6px; margin-top: 12px; }
  .sizes button { width: 40px; height: 32px; border: 1px solid #e5e5e5; border-radius: 8px; background: #fff; font: 600 12px/1 system-ui; color: #525252; cursor: pointer; transition: all 150ms ease; }
  .sizes button.sel { border-color: #171717; background: #171717; color: #fff; }
  .add { width: 100%; margin-top: 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="prod" id="prodBtn" type="button">
      <span class="img">◈</span>
      <span class="meta"><b>简约针织衫</b><span>¥299 · 点击快速预览</span></span>
    </button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="img">◈<button class="x" id="xBtn" type="button">✕</button></div>
      <div class="body">
        <div class="top"><b>简约针织衫</b><span>¥299</span></div>
        <small>柔软羊毛混纺 · 4.9 分（2.3k 评价）</small>
        <div class="sizes" id="sizes">
          <button type="button">S</button>
          <button type="button" class="sel">M</button>
          <button type="button">L</button>
          <button type="button">XL</button>
        </div>
        <button class="add" id="addBtn" type="button">加入购物车（M 码）</button>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var addBtn = document.getElementById('addBtn');
  var size = 'M';
  document.getElementById('prodBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('sizes').querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.getElementById('sizes').querySelectorAll('button').forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
      size = b.textContent;
      addBtn.textContent = '加入购物车（' + size + ' 码）';
    });
  });
  addBtn.addEventListener('click', function () {
    addBtn.textContent = '✓ 已加入购物车';
    setTimeout(function () { addBtn.textContent = '加入购物车（' + size + ' 码）'; }, 1200);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rating-modal',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '评分弹窗',
    titleEn: 'Rating Modal',
    description: '点击打开后弹窗缩放淡入，悬停星星实时点亮，点击选中后星星逐颗弹起，提交后切换为感谢状态。',
    demoComponent: RatingModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 40% 黑；弹窗从 scale(0.9) 出发，用 cubic-bezier(0.34, 1.56, 0.64, 1) 在 200ms 内放大到 scale(1.0)；悬停星星时从左到右实时点亮，点选后每颗星各错开 30ms、150ms 内弹起到 1.1 倍；点提交后 250ms 内切换为感谢状态。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms; the modal scales from scale(0.9) to scale(1.0) within 200ms with cubic-bezier(0.34, 1.56, 0.64, 1); hovering stars lights them left to right in real time, and selecting pops each star to 1.1x within 150ms, staggered 30ms apart; submitting switches to a thank-you state within 250ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); text-align: center; opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .modal p { margin: 6px 0 0; font-size: 12px; color: #737373; }
  .stars { display: flex; justify-content: center; gap: 4px; margin-top: 14px; }
  .stars button { border: 0; background: none; font-size: 26px; color: #e5e5e5; cursor: pointer; padding: 0; transition: transform 150ms ease, color 150ms ease; }
  .stars button.on { color: #f59e0b; transform: scale(1.1); }
  .stars button.lit { color: #f59e0b; }
  .hint { height: 16px; margin-top: 6px; font-size: 11px; color: #a3a3a3; }
  .submit { width: 100%; margin-top: 10px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
  .submit:disabled { opacity: .4; cursor: default; }
  .big { font-size: 32px; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">给这次体验打分</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal" id="modal">
      <div id="bodyBox">
        <h3>这次体验怎么样？</h3>
        <p>点亮星星告诉我们你的感受</p>
        <div class="stars" id="stars"></div>
        <div class="hint" id="hint">请选择星级</div>
        <button class="submit" id="submitBtn" type="button" disabled>提交评价</button>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var starsBox = document.getElementById('stars');
  var hint = document.getElementById('hint');
  var submitBtn = document.getElementById('submitBtn');
  var bodyBox = document.getElementById('bodyBox');
  var rated = 0;
  var labels = ['', '有待改进', '一般般', '还不错', '很不错', '非常棒！'];
  for (var i = 1; i <= 5; i++) {
    (function (n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = '★';
      b.style.transitionDelay = ((n - 1) * 30) + 'ms';
      b.addEventListener('mouseenter', function () { paint(n, true); });
      b.addEventListener('mouseleave', function () { paint(rated, false); });
      b.addEventListener('click', function () {
        rated = n;
        paint(n, false);
        submitBtn.disabled = false;
      });
      starsBox.appendChild(b);
    })(i);
  }
  function paint(n, hover) {
    var btns = starsBox.querySelectorAll('button');
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle(hover ? 'lit' : 'on', j < n);
      if (!hover) btns[j].classList.remove('lit');
    }
    hint.textContent = n > 0 ? labels[n] : '请选择星级';
  }
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  submitBtn.addEventListener('click', function () {
    bodyBox.innerHTML = '<div class="big">🎉</div><h3>感谢你的 ' + rated + ' 星评价！</h3><p>你的反馈会帮助我们做得更好。</p><button class="submit" id="doneBtn" type="button">完成</button>';
    document.getElementById('doneBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'coupon-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '优惠券弹窗',
    titleEn: 'Coupon Modal',
    description: '弹窗弹簧放大入场，券面带虚线齿孔边，领取后 200ms 内翻转为已领取状态并上浮。',
    demoComponent: CouponModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 40% 黑；弹窗从 scale(0.9) 出发，用 cubic-bezier(0.34, 1.56, 0.64, 1) 在 250ms 内放大到 scale(1.0) 并轻微过冲；券面带虚线边框，点领取后 200ms 内背景变绿、按钮文案变为「已领取」且券面整体上浮 4px。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms; the modal springs from scale(0.9) to scale(1.0) within 250ms with cubic-bezier(0.34, 1.56, 0.64, 1) and a slight overshoot; the coupon has a dashed border, and on claim its background turns green within 200ms, the button reads "Claimed", and the coupon lifts 4px.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 264px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 200ms ease, transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal h3 { margin: 0; font-size: 14px; }
  .coupon { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; padding: 12px; border: 1px dashed #f59e0b; border-radius: 12px; background: #fffbeb; transition: all 200ms ease; }
  .coupon b { font-size: 18px; color: #d97706; }
  .coupon small { display: block; margin-top: 2px; font-size: 11px; color: #737373; font-weight: 400; }
  .coupon.claimed { border-color: #86efac; background: #f0fdf4; transform: translateY(-4px); }
  .coupon.claimed b { color: #16a34a; }
  .claim { width: 100%; margin-top: 14px; border: 0; border-radius: 8px; background: #f59e0b; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; transition: background 200ms ease; }
  .claim.claimed { background: #16a34a; }
  .note { margin: 8px 0 0; text-align: center; font-size: 11px; color: #16a34a; }
  .x { position: absolute; top: 10px; right: 12px; border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">查看我的优惠券</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <button class="x" id="xBtn" type="button">✕</button>
      <h3>恭喜获得优惠券</h3>
      <div class="coupon" id="coupon">
        <div><b>¥20</b><small>满 ¥100 可用 · 全场通用 · 7 天内有效</small></div>
        <span style="font-size:24px">🎫</span>
      </div>
      <button class="claim" id="claimBtn" type="button">立即领取</button>
      <p class="note" id="note"></p>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('claimBtn').addEventListener('click', function () {
    var btn = document.getElementById('claimBtn');
    document.getElementById('coupon').classList.add('claimed');
    btn.classList.add('claimed');
    btn.textContent = '✓ 已领取，去使用';
    document.getElementById('note').textContent = '已放入你的卡包，下单时自动抵扣';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'exit-intent-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '退出挽留弹窗',
    titleEn: 'Exit Intent Modal',
    description: '鼠标从顶部移出容器时检测到退出意图，挽留弹窗 220ms 内下滑淡入，带 10 元优惠券。',
    demoComponent: ExitIntentModal,
    promptZh:
      '当鼠标从容器顶部 8px 范围内移出时判定为退出意图，挽留弹窗在 220ms 内从上方 12px + scale(0.95) 下滑淡入到原位，缓动 cubic-bezier(0.22, 1, 0.36, 1)，遮罩同步淡入到 40% 黑；点「领券再走」后按钮 900ms 内变为已领取态并关闭，点「再逛逛」直接关闭并可重新布防。',
    promptEn:
      'When the mouse leaves through the top 8px of the container, treat it as exit intent: the retention modal slides down into place within 220ms from 12px above with scale(0.95), using cubic-bezier(0.22, 1, 0.36, 1), while the backdrop fades to 40% black; "Claim and leave" turns the button into a claimed state within 900ms and closes, while "Keep browsing" just closes and can be re-armed.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .zone { border: 1px dashed #d4d4d4; border-radius: 16px; background: #fafafa; padding: 20px; text-align: center; font-size: 13px; color: #404040; }
  .zone small { display: block; margin-top: 6px; font-size: 11px; color: #a3a3a3; }
  .sim { margin-top: 12px; border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 13px/1 system-ui; cursor: pointer; }
  .rearm { display: none; margin-top: 8px; border: 0; background: none; color: #0284c7; font-size: 12px; cursor: pointer; text-decoration: underline; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 264px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); text-align: center; opacity: 0; transform: translate(-50%,-50%) translateY(-12px) scale(.95); pointer-events: none; transition: opacity 220ms cubic-bezier(.22,1,.36,1), transform 220ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) translateY(0) scale(1); pointer-events: auto; }
  .modal .gift { font-size: 30px; }
  .modal h3 { margin: 8px 0 0; font-size: 14px; }
  .modal p { margin: 6px 0 0; font-size: 12px; line-height: 1.7; color: #737373; }
  .claim { width: 100%; margin-top: 14px; border: 0; border-radius: 8px; background: #f43f5e; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
  .stay { width: 100%; margin-top: 6px; border: 0; background: none; color: #a3a3a3; font-size: 12px; cursor: pointer; padding: 6px; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div>
      <div class="zone">把鼠标从顶部移出这个区域试试<small>检测到退出意图时会弹出挽留优惠</small></div>
      <div style="text-align:center"><button class="sim" id="simBtn" type="button">模拟鼠标移出</button><br><button class="rearm" id="rearmBtn" type="button">重新布防</button></div>
    </div>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="gift">🎁</div>
      <h3>先别走！送你一张 ¥10 券</h3>
      <p>新客专享，无门槛立减，离开页面后就领不到啦。</p>
      <button class="claim" id="claimBtn" type="button">领券再走</button>
      <button class="stay" id="stayBtn" type="button">不用了，再逛逛</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var armed = true;
  function show() { wrap.classList.add('open'); armed = false; document.getElementById('rearmBtn').style.display = 'inline'; }
  function close() { wrap.classList.remove('open'); }
  wrap.addEventListener('mouseleave', function (e) {
    var r = wrap.getBoundingClientRect();
    if (armed && e.clientY <= r.top + 8) show();
  });
  document.getElementById('simBtn').addEventListener('click', show);
  document.getElementById('backdrop').addEventListener('click', close);
  document.getElementById('stayBtn').addEventListener('click', close);
  document.getElementById('rearmBtn').addEventListener('click', function () {
    armed = true;
    document.getElementById('rearmBtn').style.display = 'none';
  });
  document.getElementById('claimBtn').addEventListener('click', function () {
    var btn = document.getElementById('claimBtn');
    btn.textContent = '✓ 已领取 ¥10';
    setTimeout(close, 900);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'minimizable-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '可最小化弹窗',
    titleEn: 'Minimizable Modal',
    description: '弹窗缩放淡入，点最小化后 260ms 内缩小飞向右下角收成播放浮钮，点浮钮恢复原位。',
    demoComponent: MinimizableModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 40% 黑，弹窗从 scale(0.9) 出发 220ms 内放大到 scale(1.0)；点「最小化」后弹窗在 260ms 内缩小并位移到右下角，收成一个圆角浮钮，遮罩同步在 200ms 内淡出；点浮钮后 260ms 内用 cubic-bezier(0.34, 1.56, 0.64, 1) 恢复到居中原位。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms and the modal scales from scale(0.9) to scale(1.0) within 220ms; tapping "Minimize" shrinks it toward the bottom-right corner within 260ms into a rounded pill button while the backdrop fades out within 200ms; tapping the pill restores it to center within 260ms with cubic-bezier(0.34, 1.56, 0.64, 1).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 18px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 220ms ease, transform 260ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .wrap.open.min .backdrop { opacity: 0; pointer-events: none; }
  .wrap.open.min .modal { opacity: 0; transform: translate(-50%,-50%) scale(.5) translate(90px, 90px); pointer-events: none; }
  .modal .head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 14px; }
  .modal .head button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .bar { height: 8px; margin-top: 14px; border-radius: 4px; background: #f5f5f5; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 66%; border-radius: 4px; background: #0ea5e9; }
  .modal p { margin: 8px 0 0; font-size: 11px; color: #737373; }
  .row { display: flex; gap: 8px; margin-top: 14px; }
  .row button { flex: 1; border-radius: 8px; padding: 9px 0; font: 600 12px/1 system-ui; cursor: pointer; }
  .minBtn { border: 0; background: #f5f5f5; color: #404040; }
  .playBtn { border: 0; background: #171717; color: #fff; }
  .pill { position: absolute; right: 12px; bottom: 12px; display: none; align-items: center; gap: 8px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 9px 14px; font: 600 12px/1 system-ui; cursor: pointer; box-shadow: 0 12px 30px rgba(0,0,0,.3); animation: pop 260ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open.min .pill { display: flex; }
  .pill .dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; }
  @keyframes pop { from { opacity: 0; transform: translateY(12px) scale(.9); } to { opacity: 1; transform: translateY(0) scale(1); } }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开可最小化弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="head">正在播放：深夜电台 <button type="button" id="xBtn">✕</button></div>
      <div class="bar"><i></i></div>
      <p>第 12 期 · 已播放 24:10 / 36:00</p>
      <div class="row">
        <button class="minBtn" id="minBtn" type="button">─ 最小化</button>
        <button class="playBtn" type="button">▶ 继续播放</button>
      </div>
    </div>
    <button class="pill" id="pillBtn" type="button"><span class="dot"></span>深夜电台 · 播放中</button>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); wrap.classList.remove('min'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('minBtn').addEventListener('click', function () { wrap.classList.add('min'); });
  document.getElementById('pillBtn').addEventListener('click', function () { wrap.classList.remove('min'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-modal',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '弹性回弹弹窗',
    titleEn: 'Elastic Modal',
    description: '弹窗入场先放大到 1.06 倍再回落到 1.0，380ms 内完成果冻般的弹性过冲。',
    demoComponent: ElasticModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 40% 黑；弹窗从 scale(0.9) 出发，用 cubic-bezier(0.34, 1.56, 0.64, 1) 在 380ms 内放大，先过冲到 scale(1.06) 再回落到 scale(1.0)；关闭时在 180ms 内缩回 scale(0.9) 并淡出。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms; the modal scales from scale(0.9) with cubic-bezier(0.34, 1.56, 0.64, 1) over 380ms, overshooting to scale(1.06) before settling at scale(1.0) like jelly; on close it shrinks back to scale(0.9) and fades out within 180ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); text-align: center; opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 180ms ease, transform 380ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .badge { width: 48px; height: 48px; margin: 0 auto; border-radius: 50%; background: #ede9fe; display: grid; place-items: center; font-size: 20px; }
  .modal h3 { margin: 12px 0 0; font-size: 14px; }
  .modal p { margin: 6px 0 0; font-size: 12px; line-height: 1.7; color: #737373; }
  .ok { width: 100%; margin-top: 16px; border: 0; border-radius: 8px; background: #8b5cf6; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; transition: transform 150ms ease; }
  .ok:active { transform: scale(.95); }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开弹性弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="badge">✦</div>
      <h3>弹性回弹弹窗</h3>
      <p>入场先冲到 1.06 倍再回落到 1.0，像果冻一样 Q 弹一下。</p>
      <button class="ok" id="okBtn" type="button">知道了</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('okBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rotate-modal',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '旋转进入弹窗',
    titleEn: 'Rotate Modal',
    description: '弹窗入场时从 -12° 倾斜 + scale(0.85) 旋转回正并放大，350ms 内完成。',
    demoComponent: RotateModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 40% 黑；弹窗从 rotate(-12deg) + scale(0.85) + opacity(0) 出发，在 350ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 旋转回正并放大到 scale(1.0)；关闭时 200ms 内反向转回 -12° 并淡出。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms; the modal starts at rotate(-12deg), scale(0.85) and opacity(0), then rotates upright and scales to scale(1.0) within 350ms with cubic-bezier(0.22, 1, 0.36, 1); on close it rotates back to -12deg and fades out within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 240px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); text-align: center; opacity: 0; transform: translate(-50%,-50%) rotate(-12deg) scale(.85); pointer-events: none; transition: opacity 200ms ease, transform 350ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) rotate(0deg) scale(1); pointer-events: auto; }
  .badge { width: 48px; height: 48px; margin: 0 auto; border-radius: 50%; background: #fef3c7; display: grid; place-items: center; font-size: 20px; }
  .modal h3 { margin: 12px 0 0; font-size: 14px; }
  .modal p { margin: 6px 0 0; font-size: 12px; line-height: 1.7; color: #737373; }
  .ok { width: 100%; margin-top: 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开旋转弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="badge">↻</div>
      <h3>旋转进入弹窗</h3>
      <p>入场时带 -12° 倾斜旋转回正，像一张卡片被轻轻甩到桌面上。</p>
      <button class="ok" id="okBtn" type="button">收起</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('okBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'cart-drawer',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '购物车抽屉',
    titleEn: 'Cart Drawer',
    description: '抽屉 300ms 内从右侧滑入，商品数量增减时小计与总价实时联动，减到 0 时该行淡出移除。',
    demoComponent: CartDrawer,
    promptZh:
      '点击购物车按钮时，抽屉在 300ms 内从右侧 x(100%) 滑入到 x(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)，遮罩同步淡入到 40% 黑；点 + / − 调整数量时小计与总价实时联动，数量减到 0 时该行在 180ms 内淡出并移除；点遮罩或 ✕ 后 260ms 内滑出关闭。',
    promptEn:
      'On tap, the drawer slides in from the right within 300ms, from x(100%) to x(0) with cubic-bezier(0.22, 1, 0.36, 1), while the backdrop fades to 40% black; tapping + / − updates the line total and grand total in real time, and a line fades out and is removed within 180ms when its quantity hits 0; tapping the backdrop or ✕ slides it out within 260ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .drawer { position: absolute; top: 0; bottom: 0; right: 0; width: 232px; background: #fff; box-shadow: -8px 0 40px rgba(0,0,0,.25); transform: translateX(100%); transition: transform 300ms cubic-bezier(.22,1,.36,1); display: flex; flex-direction: column; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .drawer { transform: translateX(0); }
  .drawer header { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-bottom: 1px solid #f5f5f5; font-weight: 600; font-size: 14px; }
  .drawer header button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .list { flex: 1; padding: 12px 16px; overflow-y: auto; }
  .item { display: flex; align-items: center; gap: 10px; padding: 8px 0; transition: opacity 180ms ease; }
  .item .thumb { width: 40px; height: 40px; border-radius: 8px; background: #f5f5f5; display: grid; place-items: center; font-size: 14px; }
  .item .meta { flex: 1; }
  .item .meta b { display: block; font-size: 12px; }
  .item .meta span { font-size: 11px; color: #a3a3a3; }
  .qty { display: flex; align-items: center; gap: 6px; }
  .qty button { width: 22px; height: 22px; border: 0; border-radius: 50%; background: #f5f5f5; font-size: 12px; cursor: pointer; }
  .qty span { width: 12px; text-align: center; font-size: 12px; font-weight: 600; }
  .foot { border-top: 1px solid #f5f5f5; padding: 14px 16px; }
  .foot .total { display: flex; justify-content: space-between; font-size: 14px; }
  .foot .total b { font-size: 15px; }
  .pay { width: 100%; margin-top: 12px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
  .empty { padding: 32px 0; text-align: center; font-size: 12px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">🛒 购物车</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="drawer">
      <header>购物车 <button type="button" id="xBtn">✕</button></header>
      <div class="list" id="list"></div>
      <div class="foot">
        <div class="total"><span style="color:#737373">合计</span><b id="total">¥0</b></div>
        <button class="pay" type="button">去结算</button>
      </div>
    </div>
  </div>
<script>
  var goods = [
    { name: '简约针织衫', price: 299, qty: 1 },
    { name: '帆布托特包', price: 129, qty: 2 },
    { name: '陶瓷马克杯', price: 59, qty: 1 }
  ];
  var list = document.getElementById('list');
  var totalEl = document.getElementById('total');
  function render() {
    list.innerHTML = '';
    var total = 0;
    goods.forEach(function (g, i) {
      total += g.price * g.qty;
      var row = document.createElement('div');
      row.className = 'item';
      row.innerHTML = '<span class="thumb">◈</span><div class="meta"><b>' + g.name + '</b><span>¥' + g.price + '</span></div><div class="qty"><button type="button" data-d="-1">−</button><span>' + g.qty + '</span><button type="button" data-d="1">+</button></div>';
      row.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          g.qty += parseInt(b.getAttribute('data-d'), 10);
          if (g.qty <= 0) {
            row.style.opacity = '0';
            setTimeout(function () { goods.splice(i, 1); render(); }, 180);
          } else render();
        });
      });
      list.appendChild(row);
    });
    if (goods.length === 0) list.innerHTML = '<div class="empty">购物车是空的</div>';
    totalEl.textContent = '¥' + total;
  }
  render();
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'filter-drawer',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '筛选抽屉',
    titleEn: 'Filter Drawer',
    description: '抽屉 300ms 内从左侧滑入，筛选项以胶囊芯片呈现，选中 150ms 内变黑，应用后触发按钮出现数量角标。',
    demoComponent: FilterDrawer,
    promptZh:
      '点击筛选按钮时，抽屉在 300ms 内从左侧 x(-100%) 滑入到 x(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)；筛选项为胶囊芯片，点选后 150ms 内背景变黑、文字变白；点「应用筛选」后 260ms 内滑出关闭，触发按钮右上角出现已选数量的红色角标。',
    promptEn:
      'On tap, the drawer slides in from the left within 300ms, from x(-100%) to x(0) with cubic-bezier(0.22, 1, 0.36, 1); filters are capsule chips that turn black with white text within 150ms when picked; tapping "Apply" slides it out within 260ms and a red count badge appears on the trigger button.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { position: relative; border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .badge { position: absolute; top: -8px; right: -8px; width: 20px; height: 20px; border-radius: 50%; background: #f43f5e; color: #fff; font-size: 10px; font-weight: 700; display: none; place-items: center; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .drawer { position: absolute; top: 0; bottom: 0; left: 0; width: 216px; background: #fff; box-shadow: 8px 0 40px rgba(0,0,0,.25); transform: translateX(-100%); transition: transform 300ms cubic-bezier(.22,1,.36,1); display: flex; flex-direction: column; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .drawer { transform: translateX(0); }
  .drawer header { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-bottom: 1px solid #f5f5f5; font-weight: 600; font-size: 14px; }
  .drawer header button { border: 0; background: none; color: #0284c7; font-size: 12px; cursor: pointer; }
  .body { flex: 1; padding: 14px 16px; overflow-y: auto; }
  .group { margin-bottom: 16px; }
  .group b { font-size: 12px; color: #737373; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .chip { border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; padding: 5px 12px; font-size: 12px; color: #525252; cursor: pointer; transition: all 150ms ease; }
  .chip.sel { border-color: #171717; background: #171717; color: #fff; }
  .foot { padding: 14px 16px; border-top: 1px solid #f5f5f5; }
  .apply { width: 100%; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">筛选 <span class="badge" id="badge">0</span></button>
    <div class="backdrop" id="backdrop"></div>
    <div class="drawer">
      <header>筛选 <button type="button" id="clearBtn">清空</button></header>
      <div class="body">
        <div class="group"><b>价格</b><div class="chips"><button class="chip" type="button">¥0–100</button><button class="chip" type="button">¥100–300</button><button class="chip" type="button">¥300+</button></div></div>
        <div class="group"><b>品牌</b><div class="chips"><button class="chip" type="button">北面</button><button class="chip" type="button">优衣库</button><button class="chip" type="button">无印良品</button></div></div>
        <div class="group"><b>颜色</b><div class="chips"><button class="chip" type="button">黑色</button><button class="chip" type="button">白色</button><button class="chip" type="button">米色</button></div></div>
      </div>
      <div class="foot"><button class="apply" id="applyBtn" type="button">应用筛选</button></div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var badge = document.getElementById('badge');
  var applyBtn = document.getElementById('applyBtn');
  function count() { return document.querySelectorAll('.chip.sel').length; }
  document.querySelectorAll('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      c.classList.toggle('sel');
      var n = count();
      applyBtn.textContent = n > 0 ? '应用筛选（' + n + '）' : '应用筛选';
    });
  });
  document.getElementById('clearBtn').addEventListener('click', function () {
    document.querySelectorAll('.chip.sel').forEach(function (c) { c.classList.remove('sel'); });
    applyBtn.textContent = '应用筛选';
  });
  document.getElementById('applyBtn').addEventListener('click', function () {
    var n = count();
    if (n > 0) { badge.textContent = String(n); badge.style.display = 'grid'; }
    else badge.style.display = 'none';
    wrap.classList.remove('open');
  });
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nested-drawer',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '嵌套抽屉',
    titleEn: 'Nested Drawer',
    description: '第一层抽屉 300ms 内从右侧滑入，点详情后第二层 280ms 内再向左滑出层叠其上。',
    demoComponent: NestedDrawer,
    promptZh:
      '点击按钮时，第一层抽屉在 300ms 内从右侧 x(100%) 滑入到 x(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)，遮罩同步淡入到 40% 黑；点「查看物流详情」后第二层抽屉在 280ms 内从右侧滑出并盖在第一层之上；关闭第二层回到第一层，点遮罩或 ✕ 后两层在 260ms 内依次滑出。',
    promptEn:
      'On tap, the first drawer slides in from the right within 300ms, from x(100%) to x(0) with cubic-bezier(0.22, 1, 0.36, 1), while the backdrop fades to 40% black; tapping "View shipping details" slides a second drawer out from the right within 280ms, stacking over the first; closing the second returns to the first, and tapping the backdrop or ✕ slides both out within 260ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .d1, .d2 { position: absolute; top: 0; bottom: 0; right: 0; background: #fff; transform: translateX(100%); transition: transform 300ms cubic-bezier(.22,1,.36,1); }
  .d1 { width: 216px; box-shadow: -8px 0 40px rgba(0,0,0,.25); }
  .d2 { width: 192px; box-shadow: -12px 0 40px rgba(0,0,0,.3); transition-duration: 280ms; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .d1 { transform: translateX(0); }
  .wrap.open.second .d2 { transform: translateX(0); }
  .d1 header, .d2 header { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-bottom: 1px solid #f5f5f5; font-weight: 600; font-size: 13px; }
  .d1 header button, .d2 header button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .d1 .body, .d2 .body { padding: 14px 16px; font-size: 12px; line-height: 1.9; color: #525252; }
  .d1 .body small { color: #a3a3a3; }
  .go { margin: 0 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 9px 14px; font: 600 12px/1 system-ui; cursor: pointer; }
  .back { margin: 0 16px; border: 0; border-radius: 8px; background: #f5f5f5; color: #404040; padding: 9px 14px; font: 600 12px/1 system-ui; cursor: pointer; }
  .step { display: flex; gap: 10px; padding: 6px 0; }
  .step i { width: 10px; height: 10px; margin-top: 4px; border-radius: 50%; background: #10b981; flex-shrink: 0; }
  .step b { display: block; font-size: 12px; }
  .step span { font-size: 11px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开订单抽屉</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="d1">
      <header>订单 #20261208 <button type="button" id="x1Btn">✕</button></header>
      <div class="body">简约针织衫 × 1 · ¥299<br>帆布托特包 × 1 · ¥129<br><small>下单时间 2026-12-08 10:24 · 已发货</small></div>
      <button class="go" id="goBtn" type="button">查看物流详情 →</button>
    </div>
    <div class="d2">
      <header>物流详情 <button type="button" id="x2Btn">✕</button></header>
      <div class="body">
        <div class="step"><i></i><div><b>已签收</b><span>12-08 15:32 · 北京</span></div></div>
        <div class="step"><i></i><div><b>运输中</b><span>12-08 08:10 · 已到达北京分拨中心</span></div></div>
        <div class="step"><i></i><div><b>已揽收</b><span>12-07 18:02 · 上海仓</span></div></div>
      </div>
      <button class="back" id="backBtn" type="button">← 返回订单</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); wrap.classList.remove('second'); });
  document.getElementById('x1Btn').addEventListener('click', function () { wrap.classList.remove('open'); wrap.classList.remove('second'); });
  document.getElementById('goBtn').addEventListener('click', function () { wrap.classList.add('second'); });
  document.getElementById('x2Btn').addEventListener('click', function () { wrap.classList.remove('second'); });
  document.getElementById('backBtn').addEventListener('click', function () { wrap.classList.remove('second'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'chat-drawer',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '聊天抽屉',
    titleEn: 'Chat Drawer',
    description: '抽屉 300ms 内从右侧滑入，发送后消息气泡 180ms 内上浮淡入，客服 800ms 后自动回复。',
    demoComponent: ChatDrawer,
    promptZh:
      '点击客服按钮时，抽屉在 300ms 内从右侧 x(100%) 滑入到 x(0)，缓动 cubic-bezier(0.22, 1, 0.36, 1)；发送消息后气泡在 180ms 内从下方 8px 上浮淡入，客服在 800ms 后自动回复一条消息，同样 180ms 内上浮入场；回车键也可发送。',
    promptEn:
      'On tap, the drawer slides in from the right within 300ms, from x(100%) to x(0) with cubic-bezier(0.22, 1, 0.36, 1); a sent message bubble rises 8px and fades in within 180ms, and support auto-replies after 800ms with the same 180ms rise-in; pressing Enter also sends.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .drawer { position: absolute; top: 0; bottom: 0; right: 0; width: 232px; background: #fff; box-shadow: -8px 0 40px rgba(0,0,0,.25); transform: translateX(100%); transition: transform 300ms cubic-bezier(.22,1,.36,1); display: flex; flex-direction: column; }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .drawer { transform: translateX(0); }
  .drawer header { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; border-bottom: 1px solid #f5f5f5; }
  .drawer header .who { display: flex; align-items: center; gap: 8px; }
  .drawer header .av { width: 30px; height: 30px; border-radius: 50%; background: #e0f2fe; display: grid; place-items: center; font-size: 12px; }
  .drawer header b { display: block; font-size: 13px; }
  .drawer header small { color: #10b981; font-size: 11px; }
  .drawer header button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .msgs { flex: 1; padding: 12px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; }
  .msg { max-width: 80%; padding: 8px 10px; border-radius: 14px; font-size: 12px; line-height: 1.6; animation: rise 180ms ease; }
  @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .msg.them { align-self: flex-start; background: #f5f5f5; color: #404040; border-bottom-left-radius: 4px; }
  .msg.me { align-self: flex-end; background: #171717; color: #fff; border-bottom-right-radius: 4px; }
  .send { display: flex; gap: 8px; padding: 10px 12px; border-top: 1px solid #f5f5f5; }
  .send input { flex: 1; min-width: 0; border: 1px solid #e5e5e5; border-radius: 8px; padding: 8px 10px; font-size: 12px; outline: none; }
  .send button { border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 0 12px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">💬 联系客服</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="drawer">
      <header><div class="who"><span class="av">客</span><div><b>在线客服</b><small>● 在线</small></div></div><button type="button" id="xBtn">✕</button></header>
      <div class="msgs" id="msgs">
        <div class="msg them">你好呀，有什么可以帮你的吗？</div>
        <div class="msg me">这件针织衫有 M 码吗？</div>
        <div class="msg them">有的，M 码现货，拍下 48 小时内发货哦。</div>
      </div>
      <div class="send">
        <input id="input" type="text" placeholder="输入消息…">
        <button id="sendBtn" type="button">发送</button>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var msgs = document.getElementById('msgs');
  var input = document.getElementById('input');
  function add(text, who) {
    var el = document.createElement('div');
    el.className = 'msg ' + who;
    el.textContent = text;
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function send() {
    var text = input.value.trim();
    if (!text) return;
    add(text, 'me');
    input.value = '';
    setTimeout(function () { add('收到！已为你备注，稍后客服会跟进处理。', 'them'); }, 800);
  }
  document.getElementById('sendBtn').addEventListener('click', send);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'help-bubble',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '帮助气泡',
    titleEn: 'Help Bubble',
    description: '悬停问号图标时气泡 160ms 内从下方 6px 上浮淡入，带小三角箭头，离开后 120ms 内淡出。',
    demoComponent: HelpBubble,
    promptZh:
      '悬停问号图标时，气泡在 160ms 内从下方 6px + opacity(0) 上浮到原位并完全不透明，底部带 6px 小三角箭头指向图标，缓动 ease-out；鼠标离开后 120ms 内淡出并下移 4px。',
    promptEn:
      'On hover, the bubble rises into place within 160ms from 6px below with opacity(0), ending fully opaque, with a 6px arrow pointing at the icon and ease-out timing; on leave it fades out and drops 4px within 120ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; align-items: center; gap: 12px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 16px 20px; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  .row label { font-size: 14px; font-weight: 600; color: #262626; }
  .row input { width: 160px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 7px 10px; font-size: 13px; outline: none; }
  .help { position: relative; }
  .q { width: 20px; height: 20px; border: 0; border-radius: 50%; background: #171717; color: #fff; font-size: 11px; font-weight: 700; cursor: pointer; }
  .bubble { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 6px); margin-bottom: 10px; width: 208px; border-radius: 12px; background: #171717; color: #fff; padding: 12px; font-size: 11px; line-height: 1.7; opacity: 0; pointer-events: none; transition: opacity 160ms ease-out, transform 160ms ease-out; box-shadow: 0 12px 30px rgba(0,0,0,.25); }
  .bubble::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 6px solid transparent; border-top-color: #171717; }
  .bubble a { display: block; margin-top: 6px; color: #7dd3fc; text-decoration: none; }
  .help:hover .bubble { opacity: 1; transform: translate(-50%, 0); }
  .hint { margin-top: 16px; text-align: center; font-size: 12px; color: #a3a3a3; }
</style>
</head>
<body>
  <div>
    <div class="row">
      <label for="code">邀请码</label>
      <input id="code" type="text" placeholder="请输入 6 位邀请码">
      <span class="help">
        <button class="q" type="button" aria-label="帮助">?</button>
        <span class="bubble">邀请码由已注册的好友分享，6 位字母数字组合；没有邀请码也可以先用手机号注册，稍后在设置里补填。<a href="#">查看邀请说明 →</a></span>
      </span>
    </div>
    <p class="hint">悬停「?」查看帮助气泡</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'onboarding-bubble',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '引导气泡',
    titleEn: 'Onboarding Bubble',
    description: '点击开始引导后气泡依次指向三个功能区，每步 220ms 内上浮切换，当前目标带高亮描边。',
    demoComponent: OnboardingBubble,
    promptZh:
      '点击「开始新手引导」后，引导气泡在 220ms 内从下方 8px 上浮淡入，缓动 cubic-bezier(0.22, 1, 0.36, 1)，当前步骤对应的功能区出现 2px 蓝色描边高亮；点「下一步」后气泡 220ms 内切换到下一步，底部进度点同步移动，第三步按钮变为「完成引导」。',
    promptEn:
      'On tap, the onboarding bubble rises 8px and fades in within 220ms with cubic-bezier(0.22, 1, 0.36, 1), and the feature area for the current step gets a 2px blue highlight outline; tapping "Next" switches the bubble to the next step within 220ms with the progress dots moving in sync, and the third step button reads "Finish".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; }
  .panel { border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 16px; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  .search { display: flex; align-items: center; gap: 8px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 8px 12px; font-size: 12px; color: #a3a3a3; transition: all 200ms ease; }
  .search.hot { border-color: #38bdf8; box-shadow: 0 0 0 2px #bae6fd; }
  .chips { display: flex; gap: 8px; margin-top: 12px; }
  .chip { border-radius: 999px; background: #f5f5f5; padding: 5px 12px; font-size: 12px; color: #525252; transition: all 200ms ease; }
  .chip.hot { background: #171717; color: #fff; box-shadow: 0 0 0 2px #bae6fd; }
  .item { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; border-radius: 8px; background: #fafafa; padding: 10px 12px; font-size: 12px; color: #525252; }
  .star { font-size: 16px; color: #d4d4d4; transition: all 200ms ease; }
  .star.hot { color: #f59e0b; transform: scale(1.25); }
  .bubble { margin-top: 14px; border-radius: 12px; background: #171717; color: #fff; padding: 14px; box-shadow: 0 12px 30px rgba(0,0,0,.25); opacity: 0; transform: translateY(8px); pointer-events: none; transition: opacity 220ms cubic-bezier(.22,1,.36,1), transform 220ms cubic-bezier(.22,1,.36,1); }
  .bubble.show { opacity: 1; transform: translateY(0); pointer-events: auto; }
  .bubble b { font-size: 12px; }
  .bubble p { margin: 6px 0 0; font-size: 11px; line-height: 1.7; color: rgba(255,255,255,.7); }
  .bubble .foot { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
  .dots { display: flex; gap: 4px; }
  .dots i { width: 16px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.3); }
  .dots i.on { background: #fff; }
  .next { border: 0; border-radius: 999px; background: #fff; color: #171717; padding: 6px 12px; font: 600 11px/1 system-ui; cursor: pointer; }
  .start { width: 100%; margin-top: 14px; border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 11px; font: 600 13px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="panel">
      <div class="search" id="s0">🔍 搜索效果…</div>
      <div class="chips"><span class="chip">按钮</span><span class="chip">卡片</span><span class="chip" id="c2">覆盖层</span></div>
      <div class="item"><span>弹窗缩放进入</span><span class="star" id="star">★</span></div>
    </div>
    <div class="bubble" id="bubble">
      <b id="bt">1 / 3 · 搜索框</b>
      <p id="bp">先在这里输入你想找的效果关键词，支持中文和英文。</p>
      <div class="foot">
        <div class="dots"><i class="on"></i><i></i><i></i></div>
        <button class="next" id="nextBtn" type="button">下一步 →</button>
      </div>
    </div>
    <button class="start" id="startBtn" type="button">开始新手引导</button>
  </div>
<script>
  var steps = [
    { t: '1 / 3 · 搜索框', p: '先在这里输入你想找的效果关键词，支持中文和英文。', el: 's0' },
    { t: '2 / 3 · 分类栏', p: '按一级分类浏览：按钮、卡片、覆盖层等 8 大类。', el: 'c2' },
    { t: '3 / 3 · 收藏星', p: '点星星收藏喜欢的效果，随时在「我的收藏」里查看。', el: 'star' }
  ];
  var step = -1;
  var bubble = document.getElementById('bubble');
  function paint() {
    document.querySelectorAll('.hot').forEach(function (e) { e.classList.remove('hot'); });
    if (step < 0 || step >= steps.length) return;
    var s = steps[step];
    document.getElementById('bt').textContent = s.t;
    document.getElementById('bp').textContent = s.p;
    document.getElementById(s.el).classList.add('hot');
    document.querySelectorAll('.dots i').forEach(function (d, i) { d.classList.toggle('on', i === step); });
    document.getElementById('nextBtn').textContent = step === steps.length - 1 ? '完成引导' : '下一步 →';
  }
  document.getElementById('startBtn').addEventListener('click', function () {
    step = 0;
    bubble.classList.add('show');
    paint();
  });
  document.getElementById('nextBtn').addEventListener('click', function () {
    step += 1;
    if (step >= steps.length) {
      bubble.classList.remove('show');
      step = -1;
      paint();
      return;
    }
    paint();
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'emoji-picker-popover',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '表情选择气泡',
    titleEn: 'Emoji Picker Popover',
    description: '点击按钮后表情面板 180ms 内从 scale(0.95) 放大淡入，悬停表情 120ms 内放大到 1.3 倍。',
    demoComponent: EmojiPickerPopover,
    promptZh:
      '点击表情按钮时，面板在 180ms 内从 scale(0.95) + 下移 4px 放大淡入到原位，缓动 cubic-bezier(0.22, 1, 0.36, 1)，底部带 6px 小三角箭头；悬停某个表情时 120ms 内放大到 1.3 倍；点选后表情落入按钮，面板在 150ms 内淡出关闭。',
    promptEn:
      'On tap, the emoji panel scales from scale(0.95) and 4px down into place within 180ms with cubic-bezier(0.22, 1, 0.36, 1), with a 6px arrow at the bottom; hovering an emoji scales it to 1.3x within 120ms; picking one drops it into the button and the panel fades out within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; align-items: center; gap: 10px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 12px 16px; box-shadow: 0 4px 16px rgba(0,0,0,.06); font-size: 14px; color: #525252; }
  .anchor { position: relative; }
  .face { width: 36px; height: 36px; border: 0; border-radius: 50%; background: #f5f5f5; font-size: 20px; cursor: pointer; transition: transform 150ms ease; }
  .face:hover { transform: scale(1.1); }
  .face:active { transform: scale(.95); }
  .panel { position: absolute; bottom: 100%; left: 50%; transform: translate(-50%, 4px) scale(.95); margin-bottom: 10px; width: 176px; padding: 8px; border-radius: 16px; background: #fff; border: 1px solid #f5f5f5; box-shadow: 0 16px 40px rgba(0,0,0,.18); opacity: 0; pointer-events: none; transition: opacity 180ms cubic-bezier(.22,1,.36,1), transform 180ms cubic-bezier(.22,1,.36,1); }
  .panel::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 6px solid transparent; border-top-color: #fff; }
  .panel.show { opacity: 1; transform: translate(-50%, 0) scale(1); pointer-events: auto; }
  .grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 2px; }
  .grid button { border: 0; background: none; height: 32px; border-radius: 8px; font-size: 18px; cursor: pointer; transition: transform 120ms ease, background 120ms ease; }
  .grid button:hover { transform: scale(1.3); background: #f5f5f5; }
  .hint { margin-top: 16px; text-align: center; font-size: 12px; color: #a3a3a3; }
</style>
</head>
<body>
  <div>
    <div class="row">
      <span>此刻心情：</span>
      <span class="anchor">
        <button class="face" id="faceBtn" type="button">😀</button>
        <span class="panel" id="panel"><span class="grid" id="grid"></span></span>
      </span>
      <b id="mood" style="color:#262626">今天过得不错</b>
    </div>
    <p class="hint">点表情打开选择气泡</p>
  </div>
<script>
  var emojis = ['😀', '😂', '😍', '🤔', '😢', '😡', '👍', '🎉', '🔥', '✨', '💡', '🚀'];
  var grid = document.getElementById('grid');
  var panel = document.getElementById('panel');
  var faceBtn = document.getElementById('faceBtn');
  emojis.forEach(function (e) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = e;
    b.addEventListener('click', function (ev) {
      ev.stopPropagation();
      faceBtn.textContent = e;
      panel.classList.remove('show');
    });
    grid.appendChild(b);
  });
  faceBtn.addEventListener('click', function (e) { e.stopPropagation(); panel.classList.toggle('show'); });
  document.addEventListener('click', function () { panel.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'feedback-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '反馈弹窗',
    titleEn: 'Feedback Modal',
    description: '弹窗缩放淡入，表情依次错开 30ms 上浮入场，选中 150ms 内放大到 1.25 倍，提交后切换成功态。',
    demoComponent: FeedbackModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 40% 黑，弹窗从 scale(0.9) 出发用 cubic-bezier(0.34, 1.56, 0.64, 1) 在 200ms 内放大到 scale(1.0)；5 个表情从第一个起各错开 30ms、从下方 6px 上浮入场；选中某个表情后 150ms 内放大到 1.25 倍并出现灰色底；点提交后 250ms 内切换为成功态。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms and the modal scales from scale(0.9) to scale(1.0) within 200ms with cubic-bezier(0.34, 1.56, 0.64, 1); five faces rise 6px into view, staggered 30ms apart; selecting one scales it to 1.25x with a grey background within 150ms; submitting switches to a success state within 250ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 264px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal .head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 14px; }
  .modal .head button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .faces { display: flex; justify-content: space-between; margin-top: 16px; }
  .faces button { width: 44px; height: 44px; border: 0; border-radius: 50%; background: none; font-size: 24px; cursor: pointer; transition: transform 150ms ease, background 150ms ease; }
  .faces button:hover { transform: scale(1.1); background: #fafafa; }
  .faces button.sel { transform: scale(1.25); background: #f5f5f5; }
  .wrap.open .faces button { animation: rise 200ms ease both; }
  .wrap.open .faces button:nth-child(2) { animation-delay: 30ms; }
  .wrap.open .faces button:nth-child(3) { animation-delay: 60ms; }
  .wrap.open .faces button:nth-child(4) { animation-delay: 90ms; }
  .wrap.open .faces button:nth-child(5) { animation-delay: 120ms; }
  @keyframes rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .hint { height: 16px; margin-top: 6px; text-align: center; font-size: 11px; color: #a3a3a3; }
  textarea { width: 100%; box-sizing: border-box; margin-top: 8px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 10px; font: 12px/1.6 system-ui; resize: none; outline: none; }
  .submit { width: 100%; margin-top: 12px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
  .submit:disabled { opacity: .4; cursor: default; }
  .done { text-align: center; padding: 12px 0; }
  .done .ok { width: 48px; height: 48px; margin: 0 auto; border-radius: 50%; background: #dcfce7; color: #16a34a; display: grid; place-items: center; font-size: 20px; }
  .done h3 { margin: 12px 0 0; font-size: 14px; }
  .done p { margin: 6px 0 0; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">提交反馈</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal" id="modal"></div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var modal = document.getElementById('modal');
  var faces = [
    { e: '😞', label: '很差' }, { e: '😐', label: '一般' }, { e: '🙂', label: '不错' },
    { e: '😄', label: '很好' }, { e: '😍', label: '超爱' }
  ];
  var picked = 0;
  function formHtml() {
    var fs = '';
    faces.forEach(function (f, i) {
      fs += '<button type="button" data-i="' + (i + 1) + '">' + f.e + '</button>';
    });
    return '<div class="head">告诉我们你的想法 <button type="button" id="xBtn">✕</button></div>' +
      '<div class="faces">' + fs + '</div>' +
      '<div class="hint" id="hint">点一个表情</div>' +
      '<textarea rows="3" placeholder="再多说两句吧（选填）…"></textarea>' +
      '<button class="submit" id="submitBtn" type="button" disabled>提交反馈</button>';
  }
  function bindForm() {
    modal.querySelectorAll('.faces button').forEach(function (b) {
      b.addEventListener('click', function () {
        picked = parseInt(b.getAttribute('data-i'), 10);
        modal.querySelectorAll('.faces button').forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        document.getElementById('hint').textContent = faces[picked - 1].label;
        document.getElementById('submitBtn').disabled = false;
      });
    });
    document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
    document.getElementById('submitBtn').addEventListener('click', function () {
      modal.innerHTML = '<div class="done"><div class="ok">✓</div><h3>反馈已收到，谢谢！</h3><p>我们会在 3 个工作日内回复你。</p><button class="submit" id="doneBtn" type="button">完成</button></div>';
      document.getElementById('doneBtn').addEventListener('click', function () {
        wrap.classList.remove('open');
        setTimeout(function () { modal.innerHTML = formHtml(); bindForm(); picked = 0; }, 250);
      });
    });
  }
  modal.innerHTML = formHtml();
  bindForm();
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'shortcuts-modal',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '快捷键弹窗',
    titleEn: 'Shortcuts Modal',
    description: '弹窗 220ms 内从 scale(0.94) + 下移 8px 放大回正，快捷键行依次错开 30ms 淡入上浮。',
    demoComponent: ShortcutsModal,
    promptZh:
      '点击按钮时，遮罩在 200ms 内淡入到 40% 黑；弹窗从 scale(0.94) + 下移 8px 出发，在 220ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 放大回正；5 行快捷键从第一行起各错开 30ms、从下方 6px 淡入上浮，kbd 按键带 2px 下边框立体感；点遮罩或 ✕ 后 180ms 内淡出关闭。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms; the modal scales from scale(0.94) and 8px down into place within 220ms with cubic-bezier(0.22, 1, 0.36, 1); five shortcut rows fade in from 6px below, staggered 30ms apart, with kbd keys that have a 2px bottom border for depth; tapping the backdrop or ✕ fades it out within 180ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 264px; padding: 18px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) translateY(8px) scale(.94); pointer-events: none; transition: opacity 180ms ease, transform 220ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) translateY(0) scale(1); pointer-events: auto; }
  .modal .head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 14px; }
  .modal .head button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .row { display: flex; justify-content: space-between; align-items: center; padding: 8px; border-radius: 8px; font-size: 12px; color: #525252; }
  .row:hover { background: #fafafa; }
  .wrap.open .row { animation: rise 200ms ease both; }
  .wrap.open .row:nth-child(2) { animation-delay: 30ms; }
  .wrap.open .row:nth-child(3) { animation-delay: 60ms; }
  .wrap.open .row:nth-child(4) { animation-delay: 90ms; }
  .wrap.open .row:nth-child(5) { animation-delay: 120ms; }
  @keyframes rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  kbd { border: 1px solid #e5e5e5; border-bottom-width: 2px; border-radius: 6px; background: #fff; padding: 2px 6px; font: 600 11px/1 system-ui; color: #404040; box-shadow: 0 1px 2px rgba(0,0,0,.06); }
  .foot { margin: 10px 0 0; text-align: center; font-size: 11px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">查看快捷键</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="head">键盘快捷键 <button type="button" id="xBtn">✕</button></div>
      <div style="margin-top:8px">
        <div class="row"><span>打开全局搜索</span><span><kbd>⌘</kbd> <kbd>K</kbd></span></div>
        <div class="row"><span>保存当前修改</span><span><kbd>⌘</kbd> <kbd>S</kbd></span></div>
        <div class="row"><span>撤销上一步操作</span><span><kbd>⌘</kbd> <kbd>Z</kbd></span></div>
        <div class="row"><span>打开命令面板</span><span><kbd>⌘</kbd> <kbd>Shift</kbd> <kbd>P</kbd></span></div>
        <div class="row"><span>关闭当前弹窗</span><span><kbd>Esc</kbd></span></div>
      </div>
      <p class="foot">按 Esc 可随时关闭本弹窗</p>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'update-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '更新提示弹窗',
    titleEn: 'Update Modal',
    description: '弹窗缩放淡入，点更新后进度条 1.2s 内匀速走到 100%，每 300ms 切换状态文案，完成后切换最新版本态。',
    demoComponent: UpdateModal,
    promptZh:
      '点击检查更新按钮时，弹窗从 scale(0.9) 出发用 cubic-bezier(0.22, 1, 0.36, 1) 在 220ms 内放大到 scale(1.0)，遮罩同步淡入到 40% 黑；点「立即更新」后进度条在 1.2s 内匀速从 0% 走到 100%，每 300ms 切换一次状态文案；完成后 200ms 内切换为「已是最新版本」成功态。',
    promptEn:
      'On tap, the modal scales from scale(0.9) to scale(1.0) within 220ms with cubic-bezier(0.22, 1, 0.36, 1) while the backdrop fades to 40% black; tapping "Update now" drives the progress bar linearly from 0% to 100% in 1.2s, switching its status line every 300ms; on completion it switches to an "Up to date" success state within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { position: relative; border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .open i { position: absolute; top: -6px; right: -6px; width: 16px; height: 16px; border-radius: 50%; background: #f43f5e; color: #fff; font: 700 9px/16px system-ui; font-style: normal; text-align: center; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 264px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 200ms ease, transform 220ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .top { display: flex; gap: 12px; align-items: center; }
  .icon { width: 44px; height: 44px; border-radius: 12px; background: #e0f2fe; display: grid; place-items: center; font-size: 20px; }
  .top b { font-size: 14px; }
  .top small { display: block; margin-top: 2px; font-size: 11px; color: #a3a3a3; font-weight: 400; }
  ul { margin: 12px 0 0; padding: 0; list-style: none; font-size: 12px; line-height: 1.9; color: #525252; }
  .row { display: flex; gap: 8px; margin-top: 16px; }
  .row button { flex: 1; border-radius: 8px; padding: 10px 0; font: 600 12px/1 system-ui; cursor: pointer; }
  .later { border: 0; background: #f5f5f5; color: #404040; }
  .go { border: 0; background: #0ea5e9; color: #fff; }
  .bar { height: 8px; margin-top: 16px; border-radius: 4px; background: #f5f5f5; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; border-radius: 4px; background: #0ea5e9; transition: width 300ms linear; }
  .status { margin: 8px 0 0; text-align: center; font-size: 11px; color: #737373; }
  .done { text-align: center; padding: 8px 0; }
  .done .ok { width: 48px; height: 48px; margin: 0 auto; border-radius: 50%; background: #dcfce7; color: #16a34a; display: grid; place-items: center; font-size: 20px; }
  .done h3 { margin: 12px 0 0; font-size: 14px; }
  .done p { margin: 6px 0 0; font-size: 12px; color: #737373; }
  .done button { width: 100%; margin-top: 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">检查更新 <i>1</i></button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal" id="modal">
      <div class="top"><span class="icon">⬆</span><div><b>发现新版本 v2.4.0</b><small>当前版本 v2.3.1 · 约 18 MB</small></div></div>
      <ul><li>· 新增深色模式跟随系统切换</li><li>· 修复导出图片偶发模糊的问题</li><li>· 启动速度提升约 30%</li></ul>
      <div class="row" id="btnRow">
        <button class="later" id="laterBtn" type="button">稍后提醒</button>
        <button class="go" id="goBtn" type="button">立即更新</button>
      </div>
      <div id="progBox" style="display:none">
        <div class="bar"><i id="barFill"></i></div>
        <p class="status" id="status">准备更新…</p>
      </div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var modal = document.getElementById('modal');
  var states = ['准备更新…', '正在下载更新包…', '正在安装…', '安装完成'];
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('laterBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('goBtn').addEventListener('click', function () {
    document.getElementById('btnRow').style.display = 'none';
    document.getElementById('progBox').style.display = 'block';
    var p = 0;
    var timer = setInterval(function () {
      p += 25;
      document.getElementById('barFill').style.width = p + '%';
      document.getElementById('status').textContent = states[Math.min(3, Math.floor(p / 25))] + ' ' + p + '%';
      if (p >= 100) {
        clearInterval(timer);
        setTimeout(function () {
          modal.innerHTML = '<div class="done"><div class="ok">✓</div><h3>已更新到 v2.4.0</h3><p>你正在使用最新版本。</p><button id="doneBtn" type="button">开始使用</button></div>';
          document.getElementById('doneBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
        }, 200);
      }
    }, 300);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'payment-modal',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '支付确认弹窗',
    titleEn: 'Payment Modal',
    description: '弹窗缩放淡入，支付方式切换 150ms 内变黑并出现对勾，确认支付后 1.2s 转圈加载再切换成功态。',
    demoComponent: PaymentModal,
    promptZh:
      '点击支付按钮时，遮罩在 200ms 内淡入到 40% 黑，弹窗从 scale(0.9) 出发 220ms 内用 cubic-bezier(0.22, 1, 0.36, 1) 放大到 scale(1.0)；切换支付方式时 150ms 内边框变黑、右侧对勾从 scale(0.9) 放大出现；点「确认支付」后按钮转圈加载 1.2s，随后 200ms 内切换为支付成功对勾态。',
    promptEn:
      'On tap, the backdrop fades to 40% black within 200ms and the modal scales from scale(0.9) to scale(1.0) within 220ms with cubic-bezier(0.22, 1, 0.36, 1); switching payment methods turns the border black within 150ms and the check pops in from scale(0.9); tapping "Pay" spins the button for 1.2s, then switches to a payment-success check state within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 264px; padding: 20px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 200ms ease, transform 220ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .modal .head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 14px; }
  .modal .head button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .amount { margin-top: 12px; text-align: center; font-size: 24px; font-weight: 700; }
  .sub { text-align: center; font-size: 11px; color: #a3a3a3; margin-top: 2px; }
  .m { display: flex; align-items: center; gap: 10px; width: 100%; margin-top: 8px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 10px 12px; font-size: 12px; cursor: pointer; transition: all 150ms ease; text-align: left; }
  .m.sel { border-color: #171717; background: #fafafa; }
  .m .ic { font-size: 16px; }
  .m .nm { flex: 1; font-weight: 600; }
  .m .ck { width: 16px; height: 16px; border-radius: 50%; border: 1px solid #d4d4d4; color: #fff; font-size: 10px; display: grid; place-items: center; transition: all 150ms ease; transform: scale(.9); }
  .m.sel .ck { border-color: #171717; background: #171717; transform: scale(1); }
  .pay { width: 100%; margin-top: 14px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 11px; font: 600 12px/1 system-ui; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; }
  .pay:disabled { opacity: .8; }
  .spin { width: 14px; height: 14px; border: 2px solid rgba(255,255,255,.3); border-top-color: #fff; border-radius: 50%; animation: sp 600ms linear infinite; }
  @keyframes sp { to { transform: rotate(360deg); } }
  .done { text-align: center; padding: 8px 0; }
  .done .ok { width: 48px; height: 48px; margin: 0 auto; border-radius: 50%; background: #dcfce7; color: #16a34a; display: grid; place-items: center; font-size: 20px; }
  .done h3 { margin: 12px 0 0; font-size: 14px; }
  .done p { margin: 6px 0 0; font-size: 12px; color: #737373; }
  .done button { width: 100%; margin-top: 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 10px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">支付 ¥128.00</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal" id="modal">
      <div class="head">确认支付 <button type="button" id="xBtn">✕</button></div>
      <div class="amount">¥128.00</div>
      <div class="sub">年度会员 · 2026-12-08 至 2027-12-08</div>
      <div id="methods" style="margin-top:10px">
        <button class="m sel" type="button"><span class="ic">💬</span><span class="nm">微信支付</span><span class="ck">✓</span></button>
        <button class="m" type="button"><span class="ic">💙</span><span class="nm">支付宝</span><span class="ck"></span></button>
        <button class="m" type="button"><span class="ic">💳</span><span class="nm">银行卡 · 尾号 6688</span><span class="ck"></span></button>
      </div>
      <button class="pay" id="payBtn" type="button">确认支付 ¥128.00</button>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var modal = document.getElementById('modal');
  document.querySelectorAll('.m').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.m').forEach(function (x) { x.classList.remove('sel'); x.querySelector('.ck').textContent = ''; });
      b.classList.add('sel');
      b.querySelector('.ck').textContent = '✓';
    });
  });
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('payBtn').addEventListener('click', function () {
    var btn = document.getElementById('payBtn');
    btn.disabled = true;
    btn.innerHTML = '<span class="spin"></span>支付中…';
    setTimeout(function () {
      modal.innerHTML = '<div class="done"><div class="ok">✓</div><h3>支付成功</h3><p>已支付 ¥128.00 · 订单号 20261208001</p><button id="doneBtn" type="button">完成</button></div>';
      document.getElementById('doneBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
    }, 1200);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'draggable-bubble',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '可拖拽气泡',
    titleEn: 'Draggable Bubble',
    description: '气泡悬浮在容器内，按住可自由拖动，拖动时放大到 1.1 倍，松手后超出边界 180ms 内弹回，双击回中心。',
    demoComponent: DraggableBubble,
    promptZh:
      '按住气泡可自由拖动，拖动时气泡在 150ms 内放大到 1.1 倍且阴影加深，松手后若超出容器边缘在 180ms 内用 cubic-bezier(0.34, 1.56, 0.64, 1) 弹回边界内；双击气泡后 200ms 内回到容器中心。',
    promptEn:
      'Hold the bubble to drag it freely; while dragging it scales to 1.1x with a deeper shadow within 150ms, and on release it springs back inside the container edges within 180ms with cubic-bezier(0.34, 1.56, 0.64, 1) if it went out of bounds; double-click returns it to the center within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .hint { position: absolute; top: 14px; left: 0; right: 0; text-align: center; font-size: 12px; color: #a3a3a3; }
  .bubble { position: absolute; left: 50%; top: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px; border: 0; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 22px; cursor: grab; touch-action: none; box-shadow: 0 8px 20px rgba(14,165,233,.4); transition: transform 180ms cubic-bezier(.34,1.56,.64,1), box-shadow 150ms ease; }
  .bubble.dragging { cursor: grabbing; box-shadow: 0 16px 32px rgba(14,165,233,.5); transition: box-shadow 150ms ease; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <p class="hint">拖动气泡，双击回到中心</p>
    <button class="bubble" id="bubble" type="button">💬</button>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  var bubble = document.getElementById('bubble');
  var ox = 0, oy = 0, sx = 0, sy = 0, dragging = false;
  function place() {
    bubble.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + (dragging ? 1.1 : 1) + ')';
  }
  function clamp() {
    var r = wrap.getBoundingClientRect();
    var mx = r.width / 2 - 28;
    var my = r.height / 2 - 28;
    ox = Math.max(-mx, Math.min(mx, ox));
    oy = Math.max(-my, Math.min(my, oy));
  }
  bubble.addEventListener('pointerdown', function (e) {
    dragging = true;
    sx = e.clientX - ox;
    sy = e.clientY - oy;
    bubble.classList.add('dragging');
    bubble.style.transition = 'box-shadow 150ms ease';
    bubble.setPointerCapture(e.pointerId);
  });
  bubble.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    ox = e.clientX - sx;
    oy = e.clientY - sy;
    place();
  });
  bubble.addEventListener('pointerup', function () {
    dragging = false;
    bubble.classList.remove('dragging');
    bubble.style.transition = '';
    clamp();
    place();
  });
  bubble.addEventListener('dblclick', function () {
    ox = 0; oy = 0;
    place();
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'collapsible-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '折叠弹窗',
    titleEn: 'Collapsible Modal',
    description: '弹窗缩放淡入，点折叠钮后内容区 300ms 内收起只留标题栏，箭头旋转 180°，再点展开。',
    demoComponent: CollapsibleModal,
    promptZh:
      '点击按钮时，弹窗从 scale(0.9) 出发用 cubic-bezier(0.34, 1.56, 0.64, 1) 在 200ms 内放大到 scale(1.0)，遮罩同步淡入到 40% 黑；点标题栏折叠钮后内容区在 300ms 内收起到高度 0，只留标题栏，箭头同步旋转 180°；再点一次 300ms 内展开回原高。',
    promptEn:
      'On tap, the modal scales from scale(0.9) to scale(1.0) within 200ms with cubic-bezier(0.34, 1.56, 0.64, 1) while the backdrop fades to 40% black; tapping the header collapse button collapses the body to height 0 within 300ms, leaving only the title bar, with the arrow rotating 180°; tapping again expands it back to full height within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 14px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 200ms ease; }
  .modal { position: absolute; left: 50%; top: 50%; width: 264px; border-radius: 16px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.3); overflow: hidden; opacity: 0; transform: translate(-50%,-50%) scale(.9); pointer-events: none; transition: opacity 200ms ease, transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .modal { opacity: 1; transform: translate(-50%,-50%) scale(1); pointer-events: auto; }
  .head { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; font-weight: 600; font-size: 14px; }
  .head .btns { display: flex; gap: 6px; }
  .head button { width: 24px; height: 24px; border: 0; border-radius: 50%; background: #f5f5f5; color: #525252; font-size: 12px; cursor: pointer; transition: transform 300ms ease; }
  .head button.fold { transform: rotate(0deg); }
  .wrap.folded .head button.fold { transform: rotate(180deg); }
  .body { max-height: 280px; opacity: 1; overflow: hidden; transition: max-height 300ms ease-in-out, opacity 300ms ease; }
  .wrap.folded .body { max-height: 0; opacity: 0; }
  .body .inner { padding: 0 16px 16px; }
  .stat { display: flex; justify-content: space-between; border-radius: 8px; background: #fafafa; padding: 9px 12px; margin-bottom: 8px; font-size: 12px; }
  .stat span { color: #737373; }
  .stat b .up { color: #16a34a; font-weight: 400; }
  .stat b .down { color: #e11d48; font-weight: 400; }
  .body p { margin: 4px 0 0; font-size: 11px; line-height: 1.7; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">打开可折叠弹窗</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="modal">
      <div class="head">本周数据报告
        <span class="btns">
          <button class="fold" id="foldBtn" type="button">▾</button>
          <button id="xBtn" type="button">✕</button>
        </span>
      </div>
      <div class="body"><div class="inner">
        <div class="stat"><span>新增用户</span><b>1,284 <span class="up">↑ 12%</span></b></div>
        <div class="stat"><span>订单量</span><b>3,572 <span class="up">↑ 8%</span></b></div>
        <div class="stat"><span>转化率</span><b>4.6% <span class="down">↓ 0.3%</span></b></div>
        <p>数据截至 2026-12-07 24:00，折叠后只保留标题栏，方便先处理其他事情。</p>
      </div></div>
    </div>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('foldBtn').addEventListener('click', function () { wrap.classList.toggle('folded'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'address-drawer',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '地址选择抽屉',
    titleEn: 'Address Drawer',
    description: '底部抽屉 300ms 内从底部上滑，地址行点选 150ms 内边框变黑并出现对勾，确认后触发按钮同步新地址。',
    demoComponent: AddressDrawer,
    promptZh:
      '点击地址按钮时，底部抽屉在 300ms 内从 y(100%) 上滑到原位，缓动 cubic-bezier(0.22, 1, 0.36, 1)，遮罩同步淡入到 40% 黑；点选地址行后 150ms 内边框变黑、右侧对勾从 scale(0.9) 放大出现；点「确认地址」后 260ms 内下滑关闭，触发按钮文案同步为所选地址。',
    promptEn:
      'On tap, the bottom drawer slides up from y(100%) into place within 300ms with cubic-bezier(0.22, 1, 0.36, 1) while the backdrop fades to 40% black; tapping an address row turns its border black within 150ms and pops the check in from scale(0.9); tapping "Confirm address" slides it down within 260ms and the trigger button text updates to the chosen address.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 360px; height: 320px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .open { max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border: 0; border-radius: 12px; background: #171717; color: #fff; padding: 10px 18px; font: 600 13px/1 system-ui; cursor: pointer; }
  .backdrop { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity 300ms ease; }
  .drawer { position: absolute; left: 0; right: 0; bottom: 0; max-height: 85%; overflow-y: auto; border-radius: 16px 16px 0 0; background: #fff; box-shadow: 0 -8px 40px rgba(0,0,0,.25); transform: translateY(100%); transition: transform 300ms cubic-bezier(.22,1,.36,1); }
  .wrap.open .backdrop { opacity: 1; pointer-events: auto; }
  .wrap.open .drawer { transform: translateY(0); }
  .bar { width: 40px; height: 6px; margin: 8px auto 0; border-radius: 3px; background: #d4d4d4; }
  .drawer header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; font-weight: 600; font-size: 14px; }
  .drawer header button { border: 0; background: none; color: #a3a3a3; font-size: 14px; cursor: pointer; }
  .list { padding: 0 16px 8px; }
  .addr { display: flex; gap: 10px; align-items: flex-start; width: 100%; margin-bottom: 8px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 12px; cursor: pointer; transition: all 150ms ease; text-align: left; }
  .addr.sel { border-color: #171717; background: #fafafa; }
  .addr .pin { font-size: 14px; margin-top: 1px; }
  .addr .meta { flex: 1; min-width: 0; }
  .addr .meta b { font-size: 12px; }
  .addr .meta .tag { display: inline-block; border-radius: 4px; background: #f5f5f5; padding: 1px 6px; font-size: 10px; font-weight: 400; color: #737373; margin-left: 6px; }
  .addr .meta span { display: block; margin-top: 4px; font-size: 12px; color: #737373; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .addr .ck { width: 16px; height: 16px; margin-top: 2px; border-radius: 50%; border: 1px solid #d4d4d4; color: #fff; font-size: 10px; display: grid; place-items: center; transition: all 150ms ease; transform: scale(.9); flex-shrink: 0; }
  .addr.sel .ck { border-color: #171717; background: #171717; transform: scale(1); }
  .confirm { width: calc(100% - 32px); margin: 4px 16px 16px; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 11px; font: 600 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="open" id="openBtn" type="button">📍 公司 · 北京市朝阳区望京 SOHO T1 1208</button>
    <div class="backdrop" id="backdrop"></div>
    <div class="drawer">
      <div class="bar"></div>
      <header>选择收货地址 <button type="button" id="xBtn">✕</button></header>
      <div class="list" id="list"></div>
      <button class="confirm" id="confirmBtn" type="button">确认地址</button>
    </div>
  </div>
<script>
  var addrs = [
    { tag: '公司', tel: '138****1234', addr: '北京市朝阳区望京 SOHO T1 1208' },
    { tag: '家里', tel: '138****1234', addr: '北京市海淀区中关村大街 27 号' },
    { tag: '出差', tel: '138****1234', addr: '上海市浦东新区陆家嘴环路 1088 号' }
  ];
  var picked = 0;
  var list = document.getElementById('list');
  addrs.forEach(function (a, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'addr' + (i === 0 ? ' sel' : '');
    b.innerHTML = '<span class="pin">📍</span><span class="meta"><b>林小北 ' + a.tel + '<span class="tag">' + a.tag + '</span></b><span>' + a.addr + '</span></span><span class="ck">' + (i === 0 ? '✓' : '') + '</span>';
    b.addEventListener('click', function () {
      picked = i;
      list.querySelectorAll('.addr').forEach(function (x, j) {
        x.classList.toggle('sel', j === i);
        x.querySelector('.ck').textContent = j === i ? '✓' : '';
      });
    });
    list.appendChild(b);
  });
  var wrap = document.getElementById('wrap');
  document.getElementById('openBtn').addEventListener('click', function () { wrap.classList.add('open'); });
  document.getElementById('backdrop').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('xBtn').addEventListener('click', function () { wrap.classList.remove('open'); });
  document.getElementById('confirmBtn').addEventListener('click', function () {
    var a = addrs[picked];
    document.getElementById('openBtn').textContent = '📍 ' + a.tag + ' · ' + a.addr;
    wrap.classList.remove('open');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
