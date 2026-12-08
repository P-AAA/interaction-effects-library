import GestureStack from '../demos/gestures/GestureStack';
import DragSortList from '../demos/gestures/DragSortList';
import SwipeToDelete from '../demos/gestures/SwipeToDelete';
import DragPanImage from '../demos/gestures/DragPanImage';
import LongPressMenu from '../demos/gestures/LongPressMenu';
import ReorderGrid from '../demos/gestures/ReorderGrid';
import SwipeTabs from '../demos/gestures/SwipeTabs';
import DragFileDrop from '../demos/gestures/DragFileDrop';
import SpringBackDrag from '../demos/gestures/SpringBackDrag';
import VelocityFlick from '../demos/gestures/VelocityFlick';
import ResizeHandle from '../demos/gestures/ResizeHandle';
import JoystickDrag from '../demos/gestures/JoystickDrag';
import OrbitDrag from '../demos/gestures/OrbitDrag';
import DrawPad from '../demos/gestures/DrawPad';
import SwipeArchive from '../demos/gestures/SwipeArchive';
import SwipeFavorite from '../demos/gestures/SwipeFavorite';
import PullUpLoad from '../demos/gestures/PullUpLoad';
import SwipeDownClose from '../demos/gestures/SwipeDownClose';
import PinchZoomImage from '../demos/gestures/PinchZoomImage';
import RotateImage from '../demos/gestures/RotateImage';
import DragUploadZone from '../demos/gestures/DragUploadZone';
import DragResizeColumn from '../demos/gestures/DragResizeColumn';
import SwipeDatePicker from '../demos/gestures/SwipeDatePicker';
import SwipeGallery from '../demos/gestures/SwipeGallery';
import LongPressDragSort from '../demos/gestures/LongPressDragSort';
import FlickSwitch from '../demos/gestures/FlickSwitch';
import DragKnob from '../demos/gestures/DragKnob';
import SwipeRate from '../demos/gestures/SwipeRate';
import SwipeNumberPicker from '../demos/gestures/SwipeNumberPicker';
import DragCompareSlider from '../demos/gestures/DragCompareSlider';
import DragTimelineScrub from '../demos/gestures/DragTimelineScrub';
import SwipeUnlock from '../demos/gestures/SwipeUnlock';
import LongPressPeek from '../demos/gestures/LongPressPeek';
import DoubleTapZoom from '../demos/gestures/DoubleTapZoom';
import DragSnapGrid from '../demos/gestures/DragSnapGrid';
import SwipeDismissCard from '../demos/gestures/SwipeDismissCard';
import DragRotateCube from '../demos/gestures/DragRotateCube';
import DragSortTabs from '../demos/gestures/DragSortTabs';
import SwipeTimePicker from '../demos/gestures/SwipeTimePicker';
import DragSplitPane from '../demos/gestures/DragSplitPane';
import DragPuzzle from '../demos/gestures/DragPuzzle';
import DragBetweenLists from '../demos/gestures/DragBetweenLists';
import DragToTrash from '../demos/gestures/DragToTrash';
import SwipeMonthCalendar from '../demos/gestures/SwipeMonthCalendar';
import DragMagneticSnap from '../demos/gestures/DragMagneticSnap';
import PullUpPanel from '../demos/gestures/PullUpPanel';
import FlickSpinWheel from '../demos/gestures/FlickSpinWheel';
import DragMultiSelect from '../demos/gestures/DragMultiSelect';
import SwipeToConfirm from '../demos/gestures/SwipeToConfirm';
import DragRuler from '../demos/gestures/DragRuler';
import ElasticDragSlider from '../demos/gestures/ElasticDragSlider';
import SlingshotDrag from '../demos/gestures/SlingshotDrag';
import DragDirectionLock from '../demos/gestures/DragDirectionLock';
import FlickToCorner from '../demos/gestures/FlickToCorner';
import RubberBandDrag from '../demos/gestures/RubberBandDrag';
import ScratchCardDrag from '../demos/gestures/ScratchCardDrag';
import DragCropImage from '../demos/gestures/DragCropImage';
import SwipePageFlip from '../demos/gestures/SwipePageFlip';
import DragRotaryDial from '../demos/gestures/DragRotaryDial';
import DragScrollCarousel from '../demos/gestures/DragScrollCarousel';
import SwipeFilterPreview from '../demos/gestures/SwipeFilterPreview';
import DragSnapEdge from '../demos/gestures/DragSnapEdge';
import DragStickyBlob from '../demos/gestures/DragStickyBlob';
import DragThrowGravity from '../demos/gestures/DragThrowGravity';
import DragVerticalVolume from '../demos/gestures/DragVerticalVolume';
import DragZoomLens from '../demos/gestures/DragZoomLens';
import DragEmojiPicker from '../demos/gestures/DragEmojiPicker';
import DragConnectDots from '../demos/gestures/DragConnectDots';
import DragSlideCaptcha from '../demos/gestures/DragSlideCaptcha';
import DragRotateGlobe from '../demos/gestures/DragRotateGlobe';
import type { Effect } from '../types';

/** 手势与拖拽效果数据（14 条） */
export const effectsGestures: Effect[] = [
  {
    id: 'gesture-stack',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '手势堆叠',
    titleEn: 'Gesture Stack',
    description: '左右滑动顶层卡片，超过 100px 松手飞出并带旋转，下一张卡片上浮放大。',
    demoComponent: GestureStack,
    promptZh:
      '指针横向拖动顶层卡片，卡片跟随手指移动并按位移旋转（每 100px 约 8°）；松手时若 |x| ≥ 100px，卡片以 spring(stiffness:300, damping:24) 飞出屏幕（x ±320，旋转 ±18°，220ms 内完成），下一张卡片 scale 从 0.94 放大到 1.0、上浮 10px；若 |x| < 100px，卡片弹簧回弹到原位。',
    promptEn:
      'Drag the top card horizontally; it follows the pointer and rotates with displacement (~8° per 100px). On release, if |x| ≥ 100px it flies off-screen via spring(stiffness:300, damping:24) to x ±320 with ±18° rotation within 220ms, and the next card scales from 0.94 to 1.0 and rises 10px; if |x| < 100px the card springs back to its original position.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stack { position: relative; width: 224px; height: 176px; }
  .card { position: absolute; left: 0; right: 0; top: 0; height: 160px; border-radius: 16px; display: grid; place-items: center; color: #fff; font-size: 20px; font-weight: 700; box-shadow: 0 12px 24px rgba(0,0,0,.2); cursor: grab; touch-action: none; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1), opacity .25s ease; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stack" id="stack"></div>
    <p id="note">左滑跳过 · 右滑喜欢</p>
  </div>
<script>
  var data = [
    { label: '卡片 A', bg: '#0ea5e9' },
    { label: '卡片 B', bg: '#f43f5e' },
    { label: '卡片 C', bg: '#f59e0b' },
    { label: '卡片 D', bg: '#10b981' }
  ];
  var stack = document.getElementById('stack');
  var note = document.getElementById('note');
  function render() {
    stack.innerHTML = '';
    data.forEach(function (c, i) {
      var d = data.length - 1 - i;
      var el = document.createElement('div');
      el.className = 'card';
      el.textContent = c.label;
      el.style.background = c.bg;
      el.style.transform = 'scale(' + (1 - d * 0.06) + ') translateY(' + d * 10 + 'px)';
      el.style.opacity = String(1 - d * 0.15);
      el.style.zIndex = String(10 - d);
      if (i === 0) attach(el);
      stack.appendChild(el);
    });
  }
  function attach(el) {
    var sx = 0, dx = 0, dragging = false;
    el.addEventListener('pointerdown', function (e) {
      sx = e.clientX; dragging = true;
      el.setPointerCapture(e.pointerId);
      el.style.transition = 'none';
    });
    el.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      dx = e.clientX - sx;
      el.style.transform = 'translateX(' + dx + 'px) rotate(' + dx * 0.08 + 'deg)';
    });
    el.addEventListener('pointerup', function () {
      dragging = false;
      el.style.transition = '';
      if (dx > 100) { note.textContent = '已喜欢'; fly(el, 1); }
      else if (dx < -100) { note.textContent = '已跳过'; fly(el, -1); }
      else { el.style.transform = ''; }
      dx = 0;
    });
  }
  function fly(el, dir) {
    el.style.transform = 'translateX(' + dir * 320 + 'px) rotate(' + dir * 18 + 'deg)';
    el.style.opacity = '0';
    setTimeout(function () { data.push(data.shift()); render(); }, 220);
  }
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-sort-list',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽排序列表',
    titleEn: 'Drag Sort List',
    description: '拖动列表行上下换位，其余行弹簧让位，松手后拖动行以 1.04 缩放回落。',
    demoComponent: DragSortList,
    promptZh:
      '拖动任意列表行时，该行放大到 1.04 并带阴影，其余行用 spring(stiffness:350, damping:30) 平滑让位；松手后拖动行在 200ms 内缩回 1.0 并落入新位置，序号实时更新。',
    promptEn:
      'While dragging a list row, it scales to 1.04 with a shadow, and the other rows make room smoothly via spring(stiffness:350, damping:30); on release the dragged row shrinks back to 1.0 and lands in its new position within 200ms, with the index numbers updating live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  ul { list-style: none; margin: 0; padding: 0; width: 300px; }
  li { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 12px 16px; margin-bottom: 8px; font-size: 14px; cursor: grab; transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease; }
  li.drag { transform: scale(1.04); box-shadow: 0 12px 24px rgba(0,0,0,.18); }
  .num { width: 24px; height: 24px; border-radius: 50%; background: #171717; color: #fff; display: grid; place-items: center; font-size: 12px; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <ul id="list">
      <li draggable="true"><span class="num">1</span>第一项 · 设计稿</li>
      <li draggable="true"><span class="num">2</span>第二项 · 原型图</li>
      <li draggable="true"><span class="num">3</span>第三项 · 需求文档</li>
      <li draggable="true"><span class="num">4</span>第四项 · 测试用例</li>
    </ul>
    <p>拖动任意一行换位 · 松手后弹簧归位</p>
  </div>
<script>
  var list = document.getElementById('list');
  var dragged = null;
  function renumber() {
    var nums = list.querySelectorAll('.num');
    nums.forEach(function (n, i) { n.textContent = String(i + 1); });
  }
  list.querySelectorAll('li').forEach(function (li) {
    li.addEventListener('dragstart', function () { dragged = li; li.classList.add('drag'); });
    li.addEventListener('dragend', function () { li.classList.remove('drag'); renumber(); });
    li.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (!dragged || dragged === li) return;
      var r = li.getBoundingClientRect();
      var before = (e.clientY - r.top) < r.height / 2;
      if (before) list.insertBefore(dragged, li);
      else list.insertBefore(dragged, li.nextSibling);
    });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-to-delete',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动删除',
    titleEn: 'Swipe to Delete',
    description: '列表行左滑露出红色删除按钮，点击删除该行，行体弹簧复位。',
    demoComponent: SwipeToDelete,
    promptZh:
      '横向拖动列表行，行体跟随手指左移，最大位移 96px；松手时若左移 ≥ 48px，行体以 spring(stiffness:400, damping:32) 停在 -96px 露出删除按钮，否则弹回 0；点击删除按钮后该行移除。',
    promptEn:
      'Drag a list row horizontally; it follows the finger left up to 96px. On release, if it moved left ≥ 48px it settles at -96px via spring(stiffness:400, damping:32), revealing the delete button; otherwise it springs back to 0. Tapping delete removes the row.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 300px; }
  .row { position: relative; overflow: hidden; border-radius: 12px; margin-bottom: 8px; }
  .del { position: absolute; right: 0; top: 0; bottom: 0; width: 96px; border: 0; background: #f43f5e; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; }
  .item { position: relative; display: flex; align-items: center; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 12px 16px; font-size: 14px; cursor: grab; touch-action: pan-y; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .item span { margin-left: auto; color: #a3a3a3; font-size: 12px; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="row"><button class="del" type="button">删除</button><div class="item">消息通知<span>左滑 →</span></div></div>
    <div class="row"><button class="del" type="button">删除</button><div class="item">系统更新<span>左滑 →</span></div></div>
    <div class="row"><button class="del" type="button">删除</button><div class="item">好友请求<span>左滑 →</span></div></div>
    <p>左滑露出删除按钮 · 点击删除</p>
  </div>
<script>
  document.querySelectorAll('.row').forEach(function (row) {
    var item = row.querySelector('.item');
    var sx = 0, dx = 0, open = false, dragging = false;
    item.addEventListener('pointerdown', function (e) {
      sx = e.clientX; dx = open ? -96 : 0; dragging = true;
      item.setPointerCapture(e.pointerId);
      item.style.transition = 'none';
    });
    item.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var x = (open ? -96 : 0) + (e.clientX - sx);
      dx = Math.max(-96, Math.min(0, x));
      item.style.transform = 'translateX(' + dx + 'px)';
    });
    item.addEventListener('pointerup', function () {
      dragging = false;
      item.style.transition = '';
      open = dx < -48;
      item.style.transform = open ? 'translateX(-96px)' : 'translateX(0)';
    });
    row.querySelector('.del').addEventListener('click', function () { row.remove(); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-pan-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽平移图片',
    titleEn: 'Drag Pan Image',
    description: '在裁剪框内拖动大图平移查看，支持 100%–200% 缩放，松手带轻微回弹。',
    demoComponent: DragPanImage,
    promptZh:
      '在 320×176 的裁剪框内拖动 420×300 的图片平移，拖动超出边界时用 dragElastic 0.12 产生阻尼；点击缩放按钮以 spring(stiffness:260, damping:22) 在 1.0–2.0 倍之间缩放，步进 0.25。',
    promptEn:
      'Pan a 420×300 image inside a 320×176 crop frame; dragging past the edge applies dragElastic 0.12 damping. Zoom buttons scale between 1.0× and 2.0× in 0.25 steps via spring(stiffness:260, damping:22).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .frame { position: relative; width: 320px; height: 176px; overflow: hidden; border-radius: 16px; border: 1px solid #e5e5e5; }
  .img { width: 420px; height: 300px; display: grid; place-items: center; background: linear-gradient(135deg,#38bdf8,#818cf8 45%,#e879f9); cursor: grab; touch-action: none; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .img span { color: #fff; font-size: 28px; font-weight: 700; letter-spacing: 12px; }
  .tag { position: absolute; left: 8px; top: 8px; background: rgba(0,0,0,.5); color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 999px; pointer-events: none; }
  .ctl { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 12px; }
  .ctl button { width: 28px; height: 28px; border: 0; border-radius: 50%; background: #171717; color: #fff; font-size: 15px; cursor: pointer; }
  .ctl span { width: 48px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="frame" id="frame">
      <div class="img" id="img"><span>山 海 云</span></div>
      <span class="tag">拖动平移 · 可缩放查看</span>
    </div>
    <div class="ctl">
      <button type="button" id="minus">−</button>
      <span id="pct">100%</span>
      <button type="button" id="plus">+</button>
    </div>
  </div>
<script>
  var img = document.getElementById('img');
  var frame = document.getElementById('frame');
  var pct = document.getElementById('pct');
  var tx = 0, ty = 0, sx = 0, sy = 0, bx = 0, by = 0, scale = 1, dragging = false;
  function apply() {
    var maxX = Math.max(0, (420 * scale - 320) / 2);
    var maxY = Math.max(0, (300 * scale - 176) / 2);
    tx = Math.max(-maxX, Math.min(maxX, tx));
    ty = Math.max(-maxY, Math.min(maxY, ty));
    img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
    pct.textContent = Math.round(scale * 100) + '%';
  }
  img.addEventListener('pointerdown', function (e) {
    sx = e.clientX; sy = e.clientY; bx = tx; by = ty; dragging = true;
    img.setPointerCapture(e.pointerId);
    img.style.transition = 'none';
  });
  img.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    tx = bx + (e.clientX - sx); ty = by + (e.clientY - sy);
    img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
  });
  img.addEventListener('pointerup', function () { dragging = false; img.style.transition = ''; apply(); });
  document.getElementById('minus').addEventListener('click', function () { scale = Math.max(1, +(scale - 0.25).toFixed(2)); apply(); });
  document.getElementById('plus').addEventListener('click', function () { scale = Math.min(2, +(scale + 0.25).toFixed(2)); apply(); });
  apply();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'long-press-menu',
    componentCategory: '手势与拖拽',
    interactionType: '按压/点击反馈',
    titleZh: '长按菜单',
    titleEn: 'Long Press Menu',
    description: '按住卡片 500ms 后在按压点弹出菜单，底部进度条同步填充，带轻微震动。',
    demoComponent: LongPressMenu,
    promptZh:
      '指针按下卡片后开始计时，底部进度条在 500ms 内线性填满；满 500ms 后在按压点以 spring(stiffness:500, damping:26) 弹出菜单（从 scale 0.7 放大到 1.0），并触发 12ms 轻震动；提前松手或移出则取消计时、进度条归零。',
    promptEn:
      'On pointer down, a timer starts and the bottom progress bar fills linearly over 500ms; at 500ms a menu pops up at the press point via spring(stiffness:500, damping:26), scaling from 0.7 to 1.0, with a 12ms vibration. Releasing early or moving off cancels the timer and resets the bar.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 320px; height: 160px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; display: grid; place-items: center; overflow: hidden; user-select: none; cursor: pointer; }
  .bar { position: absolute; left: 0; bottom: 0; height: 4px; width: 0; background: #0ea5e9; transition: width .5s linear; }
  .menu { position: absolute; width: 128px; background: #171717; color: #fff; border-radius: 12px; padding: 4px 0; box-shadow: 0 12px 24px rgba(0,0,0,.3); animation: pop .25s cubic-bezier(.34,1.56,.64,1); z-index: 10; }
  .menu button { display: block; width: 100%; border: 0; background: none; color: #fff; text-align: left; padding: 8px 12px; font-size: 14px; cursor: pointer; }
  .menu button:hover { background: rgba(255,255,255,.1); }
  @keyframes pop { from { transform: scale(.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card">
      <span>长按我 · 按住 500ms 后弹出菜单</span>
      <div class="bar" id="bar"></div>
    </div>
    <p id="note">长按卡片 500ms 弹出菜单</p>
  </div>
<script>
  var card = document.getElementById('card');
  var bar = document.getElementById('bar');
  var note = document.getElementById('note');
  var timer = null, menu = null;
  function cancel() {
    if (timer) clearTimeout(timer);
    timer = null;
    bar.style.width = '0';
  }
  card.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    var r = card.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    bar.style.width = '100%';
    timer = setTimeout(function () {
      if (menu) menu.remove();
      menu = document.createElement('div');
      menu.className = 'menu';
      menu.style.left = Math.min(x, 180) + 'px';
      menu.style.top = Math.min(y, 80) + 'px';
      ['复制', '分享', '收藏', '删除'].forEach(function (label) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          note.textContent = '已选择：' + label;
          menu.remove(); menu = null;
        });
        menu.appendChild(b);
      });
      card.appendChild(menu);
      if (navigator.vibrate) navigator.vibrate(12);
    }, 500);
  });
  card.addEventListener('pointerup', cancel);
  card.addEventListener('pointerleave', cancel);
  card.addEventListener('contextmenu', function (e) { e.preventDefault(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'reorder-grid',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽网格重排',
    titleEn: 'Reorder Grid',
    description: '拖动网格色块换位，其余色块弹簧让位，拖动块放大 1.12 并置顶。',
    demoComponent: ReorderGrid,
    promptZh:
      '拖动网格中的色块时，该块放大到 1.12 并置于顶层，其余色块用 layout 动画弹簧让位；松手后色块在 200ms 内缩回 1.0 落入新格位。',
    promptEn:
      'While dragging a grid tile, it scales to 1.12 and moves to the top layer, while the other tiles make room with a spring layout animation; on release the tile shrinks back to 1.0 and lands in its new cell within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .grid { display: flex; flex-wrap: wrap; gap: 8px; width: 256px; }
  .cell { width: 56px; height: 56px; border-radius: 12px; display: grid; place-items: center; color: #fff; font-size: 18px; font-weight: 700; cursor: grab; transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease; }
  .cell.drag { transform: scale(1.12); box-shadow: 0 12px 24px rgba(0,0,0,.25); z-index: 10; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="grid" id="grid"></div>
    <p>拖动色块换位 · 其余色块弹簧让位</p>
  </div>
<script>
  var colors = ['#0ea5e9', '#f43f5e', '#f59e0b', '#10b981', '#8b5cf6', '#06b6d4', '#f97316', '#14b8a6'];
  var grid = document.getElementById('grid');
  var dragged = null;
  colors.forEach(function (c, i) {
    var el = document.createElement('div');
    el.className = 'cell';
    el.draggable = true;
    el.textContent = String.fromCharCode(65 + i);
    el.style.background = c;
    el.addEventListener('dragstart', function () { dragged = el; el.classList.add('drag'); });
    el.addEventListener('dragend', function () { el.classList.remove('drag'); });
    el.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (!dragged || dragged === el) return;
      var r = el.getBoundingClientRect();
      var before = (e.clientX - r.left) < r.width / 2;
      if (before) grid.insertBefore(dragged, el);
      else grid.insertBefore(dragged, el.nextSibling);
    });
    grid.appendChild(el);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-tabs',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换标签',
    titleEn: 'Swipe Tabs',
    description: '横滑内容区切换标签页，滑动超过 60px 切换，新页从 120px 外弹簧滑入。',
    demoComponent: SwipeTabs,
    promptZh:
      '横向拖动内容区，页面跟随手指移动；松手时若 |x| ≥ 60px 切换到相邻标签，旧页以 spring(stiffness:320, damping:30) 向反方向滑出 120px 并淡出，新页从同方向 120px 外滑入并淡入，全程约 250ms；点击顶部标签直接切换。',
    promptEn:
      'Drag the content area horizontally; the page follows the finger. On release, if |x| ≥ 60px it switches to the adjacent tab: the old page slides out 120px in the opposite direction and fades via spring(stiffness:320, damping:30), while the new page slides in from 120px away and fades in, taking about 250ms. Tapping a top tab switches directly.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .tabs { display: flex; gap: 4px; background: rgba(0,0,0,.08); border-radius: 999px; padding: 4px; width: 320px; }
  .tabs button { flex: 1; border: 0; border-radius: 999px; padding: 6px 0; background: none; font-size: 14px; color: #737373; cursor: pointer; }
  .tabs button.on { background: #fff; color: #171717; box-shadow: 0 1px 4px rgba(0,0,0,.15); }
  .page { width: 320px; height: 112px; margin-top: 12px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; display: grid; place-items: center; font-size: 14px; font-weight: 500; cursor: grab; touch-action: pan-y; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1), opacity .25s ease; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="tabs" id="tabs">
      <button type="button" class="on">首页</button>
      <button type="button">发现</button>
      <button type="button">我的</button>
    </div>
    <div class="page" id="page">这里是首页内容</div>
    <p>横滑切换标签页 · 滑动超过 60px 切换</p>
  </div>
<script>
  var texts = ['这里是首页内容', '这里是发现内容', '这里是我的内容'];
  var btns = document.querySelectorAll('#tabs button');
  var page = document.getElementById('page');
  var index = 0, sx = 0, dx = 0, dragging = false;
  function go(next) {
    var clamped = Math.max(0, Math.min(texts.length - 1, next));
    if (clamped === index) return;
    var dir = clamped > index ? 1 : -1;
    index = clamped;
    page.style.transition = 'none';
    page.style.transform = 'translateX(' + dir * 120 + 'px)';
    page.style.opacity = '0';
    requestAnimationFrame(function () {
      page.textContent = texts[index];
      page.style.transition = '';
      page.style.transform = 'translateX(0)';
      page.style.opacity = '1';
    });
    btns.forEach(function (b, i) { b.classList.toggle('on', i === index); });
  }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  page.addEventListener('pointerdown', function (e) {
    sx = e.clientX; dragging = true;
    page.setPointerCapture(e.pointerId);
    page.style.transition = 'none';
  });
  page.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - sx;
    page.style.transform = 'translateX(' + dx * 0.7 + 'px)';
  });
  page.addEventListener('pointerup', function () {
    dragging = false;
    page.style.transition = '';
    page.style.transform = 'translateX(0)';
    if (dx < -60) go(index + 1);
    else if (dx > 60) go(index - 1);
    dx = 0;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-file-drop',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽文件投放区',
    titleEn: 'Drag File Drop',
    description: '拖文件进入投放区时边框变蓝、区域放大 1.02，松手后列出文件名。',
    demoComponent: DragFileDrop,
    promptZh:
      '文件拖入投放区时，边框在 150ms 内变为 #0ea5e9、背景变为 #f0f9ff、区域放大到 1.02 并显示“松手放入文件”；松手后读取文件列表并逐条显示文件名；点击区域也可打开系统文件选择器。',
    promptEn:
      'When a file is dragged over the drop zone, the border turns #0ea5e9 within 150ms, the background becomes #f0f9ff, the zone scales to 1.02 and shows "Release to drop"; on drop the file list is read and each file name is shown. Clicking the zone also opens the system file picker.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .zone { width: 320px; height: 144px; border: 2px dashed #d4d4d4; border-radius: 16px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; cursor: pointer; transition: all .15s ease; }
  .zone.over { transform: scale(1.02); border-color: #0ea5e9; background: #f0f9ff; }
  .zone b { font-size: 14px; color: #404040; }
  .zone span { font-size: 12px; color: #a3a3a3; }
  ul { list-style: none; margin: 12px 0 0; padding: 0; width: 320px; max-height: 96px; overflow: auto; }
  li { background: #fff; border: 1px solid #e5e5e5; border-radius: 8px; padding: 6px 12px; font-size: 12px; margin-bottom: 4px; }
  li::before { content: '✓ '; color: #0ea5e9; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="zone" id="zone">
      <b id="hint">拖文件到这里，或点击选择</b>
      <span>支持真实文件拖入</span>
    </div>
    <input type="file" id="input" multiple hidden>
    <ul id="list"></ul>
    <p id="empty">尚未放入文件</p>
  </div>
<script>
  var zone = document.getElementById('zone');
  var hint = document.getElementById('hint');
  var input = document.getElementById('input');
  var list = document.getElementById('list');
  var empty = document.getElementById('empty');
  function addFiles(files) {
    if (!files || files.length === 0) return;
    empty.style.display = 'none';
    Array.prototype.forEach.call(files, function (f) {
      var li = document.createElement('li');
      li.textContent = f.name;
      list.appendChild(li);
    });
  }
  zone.addEventListener('click', function () { input.click(); });
  zone.addEventListener('dragover', function (e) {
    e.preventDefault();
    zone.classList.add('over');
    hint.textContent = '松手放入文件';
  });
  zone.addEventListener('dragleave', function () {
    zone.classList.remove('over');
    hint.textContent = '拖文件到这里，或点击选择';
  });
  zone.addEventListener('drop', function (e) {
    e.preventDefault();
    zone.classList.remove('over');
    hint.textContent = '拖文件到这里，或点击选择';
    addFiles(e.dataTransfer.files);
  });
  input.addEventListener('change', function () { addFiles(input.files); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spring-back-drag',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽回弹',
    titleEn: 'Spring Back Drag',
    description: '任意方向拖出方块，松手后以弹簧曲线弹回中心，偏移数值实时显示。',
    demoComponent: SpringBackDrag,
    promptZh:
      '拖动方块时以 dragElastic 0.55 产生阻尼跟随，最大位移受弹性限制；松手后用 bounceStiffness 320、bounceDamping 14 的弹簧在约 400ms 内弹回中心，可带轻微过冲；拖动中实时显示 x/y 偏移数值。',
    promptEn:
      'While dragging the block, dragElastic 0.55 adds damped following with elastically limited displacement; on release a spring with bounceStiffness 320 and bounceDamping 14 returns it to center in about 400ms, with a slight overshoot. The x/y offset is shown live while dragging.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .area { width: 320px; height: 176px; background: #f5f5f5; border: 1px solid #e5e5e5; border-radius: 16px; display: grid; place-items: center; }
  .box { width: 80px; height: 80px; border-radius: 16px; background: #0ea5e9; color: #fff; display: grid; place-items: center; font-size: 14px; font-weight: 700; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 8px 20px rgba(14,165,233,.4); transition: transform .4s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="area"><div class="box" id="box">拖我</div></div>
    <p id="note">偏移 (0, 0) · 松手后弹簧弹回中心</p>
  </div>
<script>
  var box = document.getElementById('box');
  var note = document.getElementById('note');
  var sx = 0, sy = 0, dx = 0, dy = 0, dragging = false;
  box.addEventListener('pointerdown', function (e) {
    sx = e.clientX; sy = e.clientY; dragging = true;
    box.setPointerCapture(e.pointerId);
    box.style.transition = 'none';
  });
  box.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = (e.clientX - sx) * 0.55;
    dy = (e.clientY - sy) * 0.55;
    box.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.08)';
    note.textContent = '偏移 (' + Math.round(dx) + ', ' + Math.round(dy) + ') · 松手后弹簧弹回中心';
  });
  box.addEventListener('pointerup', function () {
    dragging = false;
    box.style.transition = '';
    box.style.transform = 'translate(0,0)';
    note.textContent = '偏移 (0, 0) · 松手后弹簧弹回中心';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'velocity-flick',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '惯性甩动',
    titleEn: 'Velocity Flick',
    description: '快速横向甩动卡片带，松手后靠惯性继续滑动并摩擦减速，实时显示甩动速度。',
    demoComponent: VelocityFlick,
    promptZh:
      '横向拖动卡片带，松手时按抬手瞬间的速度（px/s）进入惯性滑动，速度按每帧约 8% 摩擦衰减直至停止；到达边界时以 dragElastic 0.06 产生阻尼回弹；拖动中实时显示当前横向速度。',
    promptEn:
      'Drag the card strip horizontally; on release it keeps sliding with inertia at the lift-off velocity (px/s), decaying about 8% per frame from friction until it stops. At the edges dragElastic 0.06 adds damped bounce-back. The current horizontal velocity is shown live while dragging.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .view { width: 320px; overflow: hidden; border: 1px solid #e5e5e5; border-radius: 16px; }
  .strip { display: flex; gap: 8px; padding: 8px; cursor: grab; touch-action: pan-y; user-select: none; will-change: transform; }
  .card { flex: 0 0 96px; height: 96px; border-radius: 12px; display: grid; place-items: center; color: #fff; font-size: 20px; font-weight: 700; background: linear-gradient(135deg,#8b5cf6,#d946ef); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="view"><div class="strip" id="strip">
      <div class="card">1</div><div class="card">2</div><div class="card">3</div>
      <div class="card">4</div><div class="card">5</div><div class="card">6</div>
    </div></div>
    <p id="note">横向速度 0 px/s · 快速甩动后松手，靠惯性继续滑动并减速</p>
  </div>
<script>
  var strip = document.getElementById('strip');
  var note = document.getElementById('note');
  var x = 0, sx = 0, bx = 0, lx = 0, lt = 0, v = 0, dragging = false, raf = 0;
  var MIN = -320, MAX = 0;
  function render() { strip.style.transform = 'translateX(' + x + 'px)'; }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  function inertia() {
    x += v / 60;
    v *= 0.92;
    if (x < MIN) { x = MIN; v = 0; }
    if (x > MAX) { x = MAX; v = 0; }
    render();
    if (Math.abs(v) > 1) raf = requestAnimationFrame(inertia);
    else raf = 0;
  }
  strip.addEventListener('pointerdown', function (e) {
    stop(); sx = e.clientX; bx = x; lx = e.clientX; lt = performance.now(); dragging = true;
    strip.setPointerCapture(e.pointerId);
  });
  strip.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    var nx = bx + (e.clientX - sx);
    var over = 0;
    if (nx < MIN) over = (nx - MIN) * 0.94;
    if (nx > MAX) over = (nx - MAX) * 0.94;
    x = nx - over;
    v = (e.clientX - lx) / Math.max(1, now - lt) * 1000;
    lx = e.clientX; lt = now;
    render();
    note.textContent = '横向速度 ' + Math.round(v) + ' px/s · 快速甩动后松手，靠惯性继续滑动并减速';
  });
  strip.addEventListener('pointerup', function () {
    dragging = false;
    if (Math.abs(v) > 30) raf = requestAnimationFrame(inertia);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'resize-handle',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽调整大小',
    titleEn: 'Resize Handle',
    description: '拖动右下角手柄调整方块尺寸，宽 120–300、高 72–180，数值实时显示。',
    demoComponent: ResizeHandle,
    promptZh:
      '按住右下角手柄拖动，方块宽高实时跟随指针变化，宽度限制 120–300px、高度限制 72–180px，超出范围时夹紧在边界值；手柄为 20×20 的可拖动方块，光标为 nwse-resize。',
    promptEn:
      'Drag the bottom-right handle and the box width and height follow the pointer live, clamped to 120–300px wide and 72–180px tall; values beyond the range clamp to the boundary. The handle is a 20×20 draggable square with an nwse-resize cursor.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .area { width: 320px; height: 192px; background: #f5f5f5; border: 1px solid #e5e5e5; border-radius: 16px; display: grid; place-items: center; }
  .box { position: relative; width: 200px; height: 120px; background: #fff; border: 1px solid #d4d4d4; border-radius: 12px; display: grid; place-items: center; font-size: 12px; color: #525252; box-shadow: 0 4px 12px rgba(0,0,0,.08); }
  .handle { position: absolute; right: -8px; bottom: -8px; width: 20px; height: 20px; border-radius: 6px; background: #171717; cursor: nwse-resize; touch-action: none; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="area">
      <div class="box" id="box"><span id="size">200 × 120</span><div class="handle" id="handle"></div></div>
    </div>
    <p>拖动右下角手柄调整尺寸 · 宽 120–300 / 高 72–180</p>
  </div>
<script>
  var box = document.getElementById('box');
  var handle = document.getElementById('handle');
  var size = document.getElementById('size');
  var sx = 0, sy = 0, bw = 0, bh = 0, dragging = false;
  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  handle.addEventListener('pointerdown', function (e) {
    sx = e.clientX; sy = e.clientY;
    bw = box.offsetWidth; bh = box.offsetHeight;
    dragging = true;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var w = clamp(bw + (e.clientX - sx), 120, 300);
    var h = clamp(bh + (e.clientY - sy), 72, 180);
    box.style.width = w + 'px';
    box.style.height = h + 'px';
    size.textContent = w + ' × ' + h;
  });
  handle.addEventListener('pointerup', function () { dragging = false; });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'joystick-drag',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '摇杆拖拽',
    titleEn: 'Joystick Drag',
    description: '虚拟摇杆跟随手指在圆形底座内移动，超出半径 44px 时夹紧在边缘，松手弹簧回中。',
    demoComponent: JoystickDrag,
    promptZh:
      '在圆形底座内拖动摇杆，摇杆中心跟随指针，位移超过 44px 半径时按方向夹紧在圆周上；松手后以 spring(stiffness:500, damping:28) 在约 300ms 内回中；下方实时显示 x/y 偏移数值。',
    promptEn:
      'Drag the joystick inside its circular base; the knob follows the pointer and clamps to the 44px-radius circle when the displacement exceeds it. On release it springs back to center via spring(stiffness:500, damping:28) in about 300ms. The x/y offset is shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .base { position: relative; width: 144px; height: 144px; border-radius: 50%; background: #e5e5e5; border: 1px solid #d4d4d4; box-shadow: inset 0 2px 8px rgba(0,0,0,.12); cursor: pointer; touch-action: none; }
  .knob { position: absolute; left: 50%; top: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; background: #171717; color: #fff; display: grid; place-items: center; font-size: 12px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.3); transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="base" id="base"><div class="knob" id="knob">摇杆</div></div>
    <p id="note">偏移 (0, 0) · 松手后弹簧回中</p>
  </div>
<script>
  var base = document.getElementById('base');
  var knob = document.getElementById('knob');
  var note = document.getElementById('note');
  var R = 44, dragging = false;
  function update(e) {
    var r = base.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2);
    var dy = e.clientY - (r.top + r.height / 2);
    var len = Math.hypot(dx, dy);
    if (len > R) { dx = dx / len * R; dy = dy / len * R; }
    knob.style.transition = 'none';
    knob.style.transform = 'translate(' + Math.round(dx) + 'px,' + Math.round(dy) + 'px)';
    note.textContent = '偏移 (' + Math.round(dx) + ', ' + Math.round(dy) + ') · 松手后弹簧回中';
  }
  base.addEventListener('pointerdown', function (e) {
    dragging = true;
    base.setPointerCapture(e.pointerId);
    update(e);
  });
  base.addEventListener('pointermove', function (e) { if (dragging) update(e); });
  base.addEventListener('pointerup', function () {
    dragging = false;
    knob.style.transition = '';
    knob.style.transform = 'translate(0,0)';
    note.textContent = '偏移 (0, 0) · 松手后弹簧回中';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'orbit-drag',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '轨道拖拽旋转',
    titleEn: 'Orbit Drag',
    description: '横向拖动旋转轨道，卫星球沿圆形轨道公转，拖动 1px 对应 0.6°。',
    demoComponent: OrbitDrag,
    promptZh:
      '横向拖动轨道区域，卫星球沿圆形轨道旋转，拖动速度映射为角度：每拖动 1px 旋转 0.6°，角度在 0–360° 间循环；中心行星固定不动，轨道角度实时显示。',
    promptEn:
      'Drag the orbit area horizontally and the satellite ball revolves along the circular orbit: every 1px of drag rotates it 0.6°, with the angle cycling between 0–360°. The central planet stays fixed, and the orbit angle is shown live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .orbit { position: relative; width: 176px; height: 176px; border: 2px solid #d4d4d4; border-radius: 50%; cursor: grab; touch-action: pan-y; user-select: none; }
  .planet { position: absolute; left: 50%; top: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px; border-radius: 50%; background: linear-gradient(135deg,#fbbf24,#ea580c); box-shadow: 0 6px 16px rgba(234,88,12,.4); }
  .sat { position: absolute; width: 24px; height: 24px; margin: -12px 0 0 -12px; border-radius: 50%; background: #0ea5e9; border: 2px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,.25); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="orbit" id="orbit">
      <div class="planet"></div>
      <div class="sat" id="sat"></div>
    </div>
    <p id="note">轨道角度 30° · 横向拖动 1px 转 0.6°</p>
  </div>
<script>
  var orbit = document.getElementById('orbit');
  var sat = document.getElementById('sat');
  var note = document.getElementById('note');
  var angle = 30, lx = 0, dragging = false;
  function place() {
    var rad = angle * Math.PI / 180;
    sat.style.left = (50 + 42 * Math.cos(rad)) + '%';
    sat.style.top = (50 + 42 * Math.sin(rad)) + '%';
    note.textContent = '轨道角度 ' + Math.round(angle) + '° · 横向拖动 1px 转 0.6°';
  }
  orbit.addEventListener('pointerdown', function (e) {
    lx = e.clientX; dragging = true;
    orbit.setPointerCapture(e.pointerId);
  });
  orbit.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    angle = (angle + (e.clientX - lx) * 0.6 + 360) % 360;
    lx = e.clientX;
    place();
  });
  orbit.addEventListener('pointerup', function () { dragging = false; });
  place();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'draw-pad',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '涂鸦板',
    titleEn: 'Draw Pad',
    description: '在画布上拖动涂鸦，线条圆角连接，支持 4 色切换与一键清空。',
    demoComponent: DrawPad,
    promptZh:
      '在画布上按住拖动绘制线条，线条宽度 3px、端点与连接处为圆角；抬起后一笔完成并计入笔数；提供 4 种颜色切换，清空按钮一键清除全部笔触。',
    promptEn:
      'Press and drag on the canvas to draw strokes 3px wide with round caps and joins; lifting the pointer finishes a stroke and adds to the stroke count. Four colors are available, and the clear button removes all strokes at once.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  canvas { width: 320px; height: 176px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; touch-action: none; cursor: crosshair; }
  .ctl { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 12px; }
  .dot { width: 24px; height: 24px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; padding: 0; }
  .dot.on { border-color: #171717; }
  .clear { margin-left: 8px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 4px 12px; font-size: 12px; cursor: pointer; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <canvas id="pad" width="640" height="352"></canvas>
    <div class="ctl" id="ctl">
      <button type="button" class="dot on" style="background:#0ea5e9" data-c="#0ea5e9"></button>
      <button type="button" class="dot" style="background:#f43f5e" data-c="#f43f5e"></button>
      <button type="button" class="dot" style="background:#22c55e" data-c="#22c55e"></button>
      <button type="button" class="dot" style="background:#171717" data-c="#171717"></button>
      <button type="button" class="clear" id="clear">清空</button>
    </div>
    <p id="note">在画布上拖动涂鸦 · 共 0 笔</p>
  </div>
<script>
  var pad = document.getElementById('pad');
  var ctx = pad.getContext('2d');
  var note = document.getElementById('note');
  var color = '#0ea5e9', drawing = false, count = 0;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  function pos(e) {
    var r = pad.getBoundingClientRect();
    return { x: (e.clientX - r.left) * 2, y: (e.clientY - r.top) * 2 };
  }
  pad.addEventListener('pointerdown', function (e) {
    drawing = true;
    pad.setPointerCapture(e.pointerId);
    var p = pos(e);
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  });
  pad.addEventListener('pointermove', function (e) {
    if (!drawing) return;
    var p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });
  pad.addEventListener('pointerup', function () {
    if (!drawing) return;
    drawing = false;
    count++;
    note.textContent = '在画布上拖动涂鸦 · 共 ' + count + ' 笔';
  });
  document.querySelectorAll('.dot').forEach(function (d) {
    d.addEventListener('click', function () {
      color = d.getAttribute('data-c');
      document.querySelectorAll('.dot').forEach(function (x) { x.classList.toggle('on', x === d); });
    });
  });
  document.getElementById('clear').addEventListener('click', function () {
    ctx.clearRect(0, 0, pad.width, pad.height);
    count = 0;
    note.textContent = '在画布上拖动涂鸦 · 共 0 笔';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-archive',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '左滑归档',
    titleEn: 'Swipe Archive',
    description: '列表行左滑露出绿色归档区，超过 60px 松手整行飞出归档，可撤销恢复。',
    demoComponent: SwipeArchive,
    promptZh:
      '横向拖动列表行，行体跟随手指左移，最大位移 120px，底部露出绿色归档区；松手时若左移 ≥ 60px，行体以 spring(stiffness:400, damping:32) 在 220ms 内向左飞出并移除，随后显示“已归档 · 撤销”，点击撤销恢复该行；若左移 < 60px，行体弹簧回弹到原位。',
    promptEn:
      'Drag a list row left; it follows the finger up to 120px, revealing a green archive area underneath. On release, if it moved left ≥ 60px it flies off to the left via spring(stiffness:400, damping:32) within 220ms and is removed, then an "Archived · Undo" notice appears and tapping Undo restores the row; if it moved < 60px the row springs back to place.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 300px; }
  .row { position: relative; overflow: hidden; border-radius: 12px; margin-bottom: 8px; background: #10b981; }
  .tag { position: absolute; right: 0; top: 0; bottom: 0; width: 96px; display: grid; place-items: center; color: #fff; font-size: 14px; font-weight: 600; }
  .item { position: relative; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 12px 16px; font-size: 14px; cursor: grab; touch-action: pan-y; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1), opacity .22s ease; }
  p { text-align: center; color: #737373; font-size: 12px; }
  p button { border: 0; background: none; color: #059669; font-weight: 700; cursor: pointer; text-decoration: underline; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="row"><span class="tag">归档</span><div class="item">项目周报</div></div>
    <div class="row"><span class="tag">归档</span><div class="item">设计评审纪要</div></div>
    <div class="row"><span class="tag">归档</span><div class="item">客户反馈汇总</div></div>
    <p id="note">左滑超过 60px 松手归档</p>
  </div>
<script>
  var note = document.getElementById('note');
  document.querySelectorAll('.row').forEach(function (row) {
    var item = row.querySelector('.item');
    var sx = 0, dx = 0, dragging = false;
    item.addEventListener('pointerdown', function (e) {
      sx = e.clientX; dragging = true;
      item.setPointerCapture(e.pointerId);
      item.style.transition = 'none';
    });
    item.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      dx = Math.max(-120, Math.min(0, e.clientX - sx));
      item.style.transform = 'translateX(' + dx + 'px)';
    });
    item.addEventListener('pointerup', function () {
      dragging = false;
      item.style.transition = '';
      if (dx < -60) {
        item.style.transform = 'translateX(-320px)';
        item.style.opacity = '0';
        var label = item.textContent;
        setTimeout(function () {
          row.remove();
          note.innerHTML = '已归档「' + label + '」· <button type="button" id="undo">撤销</button>';
          document.getElementById('undo').addEventListener('click', function () { location.reload(); });
        }, 220);
      } else {
        item.style.transform = 'translateX(0)';
      }
      dx = 0;
    });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-favorite',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '右滑收藏',
    titleEn: 'Swipe Favorite',
    description: '卡片右滑露出琥珀色收藏区，超过 48px 松手心形填满，计数实时更新。',
    demoComponent: SwipeFavorite,
    promptZh:
      '横向拖动卡片，卡片跟随手指右移，最大位移 120px，底部露出琥珀色收藏区与心形；松手时若右移 ≥ 48px，卡片以 spring(stiffness:400, damping:32) 弹回原位，同时心形从 scale 1.0 弹到 1.5 再回落并填满红色，顶部收藏计数 +1；再次右滑取消收藏。',
    promptEn:
      'Drag a card right; it follows the finger up to 120px, revealing an amber favorite area with a heart. On release, if it moved right ≥ 48px the card springs back via spring(stiffness:400, damping:32) while the heart pops from scale 1.0 to 1.5 and back, filling red, and the favorite count increases by 1; swiping right again unfavorites it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 300px; }
  .row { position: relative; overflow: hidden; border-radius: 12px; margin-bottom: 8px; background: #f59e0b; }
  .tag { position: absolute; left: 0; top: 0; bottom: 0; width: 96px; display: grid; place-items: center; color: #fff; font-size: 20px; }
  .item { position: relative; display: flex; align-items: center; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 12px 16px; font-size: 14px; cursor: grab; touch-action: pan-y; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .heart { margin-left: auto; font-size: 18px; color: #d4d4d4; transition: transform .3s cubic-bezier(.34,1.56,.64,1), color .2s ease; }
  .heart.on { color: #f43f5e; transform: scale(1.25); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row"><span class="tag">♥</span><div class="item">山间日出<span class="heart">♥</span></div></div>
    <div class="row"><span class="tag">♥</span><div class="item">城市夜景<span class="heart">♥</span></div></div>
    <div class="row"><span class="tag">♥</span><div class="item">海边落日<span class="heart">♥</span></div></div>
    <p id="note">右滑超过 48px 松手收藏 · 已收藏 0 张</p>
  </div>
<script>
  var note = document.getElementById('note');
  var count = 0;
  document.querySelectorAll('.row').forEach(function (row) {
    var item = row.querySelector('.item');
    var heart = row.querySelector('.heart');
    var sx = 0, dx = 0, dragging = false;
    item.addEventListener('pointerdown', function (e) {
      sx = e.clientX; dragging = true;
      item.setPointerCapture(e.pointerId);
      item.style.transition = 'none';
    });
    item.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      dx = Math.max(0, Math.min(120, e.clientX - sx));
      item.style.transform = 'translateX(' + dx + 'px)';
    });
    item.addEventListener('pointerup', function () {
      dragging = false;
      item.style.transition = '';
      item.style.transform = 'translateX(0)';
      if (dx > 48) {
        heart.classList.toggle('on');
        count += heart.classList.contains('on') ? 1 : -1;
        note.textContent = '右滑超过 48px 松手收藏 · 已收藏 ' + count + ' 张';
      }
      dx = 0;
    });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pull-up-load',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '上滑加载更多',
    titleEn: 'Pull Up Load',
    description: '列表滚动到距底部 40px 内自动加载，旋转指示器转 600ms 后追加 6 条。',
    demoComponent: PullUpLoad,
    promptZh:
      '在 176px 高的列表内滚动，滚动到距离底部不足 40px 时触发加载：底部出现旋转指示器（0.8s 转一圈），600ms 后追加 6 条新内容并更新总数；加载期间不再重复触发。',
    promptEn:
      'Scroll inside a 176px-tall list; when the scroll position comes within 40px of the bottom, loading triggers: a spinner appears at the bottom (one revolution per 0.8s) and after 600ms six new items are appended and the total updates. No duplicate trigger fires while loading.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .list { width: 300px; height: 176px; overflow-y: auto; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; }
  .item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid #f5f5f5; font-size: 14px; }
  .num { width: 28px; height: 28px; border-radius: 50%; background: #e0f2fe; color: #0284c7; display: grid; place-items: center; font-size: 12px; font-weight: 700; }
  .foot { padding: 12px; text-align: center; color: #a3a3a3; font-size: 12px; }
  .spin { display: inline-block; width: 16px; height: 16px; border: 2px solid #d4d4d4; border-top-color: #0ea5e9; border-radius: 50%; animation: sp .8s linear infinite; vertical-align: -3px; }
  @keyframes sp { to { transform: rotate(360deg); } }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="list" id="list"></div>
    <p id="note">共 6 条 · 滑到底部自动加载</p>
  </div>
<script>
  var list = document.getElementById('list');
  var note = document.getElementById('note');
  var count = 0, loading = false;
  function add(n) {
    for (var i = 0; i < n; i++) {
      count++;
      var d = document.createElement('div');
      d.className = 'item';
      d.innerHTML = '<span class="num">' + count + '</span>动态内容第 ' + count + ' 条';
      list.appendChild(d);
    }
    note.textContent = '共 ' + count + ' 条 · 滑到底部自动加载';
  }
  add(6);
  var foot = document.createElement('div');
  foot.className = 'foot';
  foot.textContent = '上滑加载更多';
  list.appendChild(foot);
  list.addEventListener('scroll', function () {
    if (loading) return;
    if (list.scrollHeight - list.scrollTop - list.clientHeight < 40) {
      loading = true;
      foot.innerHTML = '<span class="spin"></span>';
      setTimeout(function () {
        foot.remove();
        add(6);
        list.appendChild(foot);
        foot.textContent = '上滑加载更多';
        loading = false;
      }, 600);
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
    id: 'swipe-down-close',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '下滑关闭',
    titleEn: 'Swipe Down Close',
    description: '底部弹窗跟随手指下滑，超过 80px 或速度超 500px/s 松手滑出关闭。',
    demoComponent: SwipeDownClose,
    promptZh:
      '向下拖动底部弹窗，弹窗跟随手指移动，超出边界时用 dragElastic 0.12 产生阻尼；松手时若下滑 ≥ 80px 或速度 > 500px/s，弹窗在 250ms 内滑出屏幕并关闭，否则以 spring(stiffness:320, damping:30) 弹回原位；关闭后可点击按钮重新打开。',
    promptEn:
      'Drag the bottom sheet down; it follows the finger with dragElastic 0.12 damping past the edge. On release, if it moved down ≥ 80px or faster than 500px/s it slides off-screen and closes within 250ms; otherwise it springs back via spring(stiffness:320, damping:30). A button reopens it after closing.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 320px; height: 192px; background: #e5e5e5; border: 1px solid #e5e5e5; border-radius: 16px; overflow: hidden; }
  .hint { position: absolute; inset: 0; display: grid; place-items: center; color: #a3a3a3; font-size: 12px; }
  .sheet { position: absolute; left: 0; right: 0; bottom: 0; background: #fff; border-radius: 16px 16px 0 0; padding: 12px 16px 20px; box-shadow: 0 -8px 24px rgba(0,0,0,.15); cursor: grab; touch-action: none; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .bar { width: 40px; height: 6px; border-radius: 999px; background: #d4d4d4; margin: 0 auto 12px; }
  .sheet b { font-size: 14px; }
  .sheet p { color: #737373; font-size: 12px; line-height: 1.6; margin: 4px 0 0; }
  .open { display: block; margin: 12px auto 0; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 6px 16px; font-size: 12px; cursor: pointer; }
  p.note { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stage">
      <span class="hint">弹窗已关闭</span>
      <div class="sheet" id="sheet">
        <div class="bar"></div>
        <b>通知设置</b>
        <p>下滑超过 80px 或快速甩动即可关闭本弹窗，轻滑则弹回原位。</p>
      </div>
    </div>
    <button type="button" class="open" id="open" hidden>重新打开弹窗</button>
    <p class="note">拖住弹窗下滑关闭 · 轻滑则弹回原位</p>
  </div>
<script>
  var sheet = document.getElementById('sheet');
  var open = document.getElementById('open');
  var sy = 0, dy = 0, dragging = false, lt = 0, ly = 0, v = 0;
  sheet.addEventListener('pointerdown', function (e) {
    sy = e.clientY; ly = e.clientY; lt = performance.now(); dragging = true;
    sheet.setPointerCapture(e.pointerId);
    sheet.style.transition = 'none';
  });
  sheet.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    v = (e.clientY - ly) / Math.max(1, now - lt) * 1000;
    ly = e.clientY; lt = now;
    dy = Math.max(0, e.clientY - sy);
    sheet.style.transform = 'translateY(' + dy + 'px)';
  });
  sheet.addEventListener('pointerup', function () {
    dragging = false;
    sheet.style.transition = '';
    if (dy > 80 || v > 500) {
      sheet.style.transform = 'translateY(110%)';
      sheet.style.opacity = '0.4';
      open.hidden = false;
    } else {
      sheet.style.transform = 'translateY(0)';
    }
    dy = 0;
  });
  open.addEventListener('click', function () {
    sheet.style.transform = 'translateY(0)';
    sheet.style.opacity = '1';
    open.hidden = true;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pinch-zoom-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '双指缩放图片',
    titleEn: 'Pinch Zoom Image',
    description: '双指张合缩放图片 1–3 倍，滚轮与按钮也可缩放，带复位。',
    demoComponent: PinchZoomImage,
    promptZh:
      '在图片区用双指张合缩放：以两指间距比值换算缩放比例，限制在 1–3 倍之间；滚轮每格缩放 0.2 倍，按钮每步缩放 0.5 倍；所有缩放都以 spring(stiffness:260, damping:22) 平滑过渡，复位按钮回到 1.0 倍。',
    promptEn:
      'Pinch to zoom the image: the ratio of the two-finger distance maps to a scale clamped between 1× and 3×. The mouse wheel zooms 0.2× per notch and the buttons zoom 0.5× per step; every zoom animates smoothly via spring(stiffness:260, damping:22), and the reset button returns to 1.0×.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .frame { width: 320px; height: 176px; overflow: hidden; border-radius: 16px; border: 1px solid #e5e5e5; display: grid; place-items: center; touch-action: none; background: #e5e5e5; }
  .img { width: 192px; height: 128px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(135deg,#38bdf8,#818cf8 45%,#e879f9); color: #fff; font-size: 18px; font-weight: 700; letter-spacing: 8px; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .ctl { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 12px; }
  .ctl button { min-width: 28px; height: 28px; border: 0; border-radius: 999px; background: #171717; color: #fff; font-size: 12px; padding: 0 10px; cursor: pointer; }
  .ctl span { width: 48px; text-align: center; font-size: 12px; color: #737373; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="frame" id="frame"><div class="img" id="img">山 海 云</div></div>
    <div class="ctl">
      <button type="button" id="minus">−</button>
      <span id="pct">100%</span>
      <button type="button" id="plus">+</button>
      <button type="button" id="reset">复位</button>
    </div>
    <p>双指张合缩放 1–3 倍 · 也可用滚轮或按钮</p>
  </div>
<script>
  var img = document.getElementById('img');
  var frame = document.getElementById('frame');
  var pct = document.getElementById('pct');
  var scale = 1;
  var pointers = {};
  var startDist = 0, startScale = 1;
  function apply() {
    scale = Math.min(3, Math.max(1, scale));
    img.style.transform = 'scale(' + scale + ')';
    pct.textContent = Math.round(scale * 100) + '%';
  }
  function dist() {
    var keys = Object.keys(pointers);
    if (keys.length < 2) return 0;
    var a = pointers[keys[0]], b = pointers[keys[1]];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  frame.addEventListener('pointerdown', function (e) {
    frame.setPointerCapture(e.pointerId);
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (Object.keys(pointers).length === 2) { startDist = dist(); startScale = scale; }
  });
  frame.addEventListener('pointermove', function (e) {
    if (!pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (Object.keys(pointers).length === 2 && startDist > 0) {
      scale = startScale * (dist() / startDist);
      apply();
    }
  });
  function up(e) { delete pointers[e.pointerId]; }
  frame.addEventListener('pointerup', up);
  frame.addEventListener('pointercancel', up);
  frame.addEventListener('wheel', function (e) {
    e.preventDefault();
    scale += e.deltaY < 0 ? 0.2 : -0.2;
    apply();
  }, { passive: false });
  document.getElementById('minus').addEventListener('click', function () { scale -= 0.5; apply(); });
  document.getElementById('plus').addEventListener('click', function () { scale += 0.5; apply(); });
  document.getElementById('reset').addEventListener('click', function () { scale = 1; apply(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rotate-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '旋转图片',
    titleEn: 'Rotate Image',
    description: '横向拖动旋转图片，1px 转 0.6°，按钮 ±45° 弹簧旋转，角度实时显示。',
    demoComponent: RotateImage,
    promptZh:
      '横向拖动图片，拖动 1px 旋转 0.6°，角度在 0–360° 间循环显示；点击 ±45° 按钮以 spring(stiffness:260, damping:22) 旋转，复位按钮回到 0°；拖动时旋转实时跟随手指，松手后保持当前角度。',
    promptEn:
      'Drag the image horizontally to rotate it: 1px of drag rotates 0.6°, with the angle cycling between 0–360° and shown live. The ±45° buttons rotate via spring(stiffness:260, damping:22), and Reset returns to 0°. While dragging, rotation follows the finger live and holds its angle on release.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .frame { width: 320px; height: 176px; overflow: hidden; border-radius: 16px; border: 1px solid #e5e5e5; display: grid; place-items: center; background: #e5e5e5; }
  .img { width: 160px; height: 112px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(135deg,#fbbf24,#f43f5e); color: #fff; font-size: 16px; font-weight: 700; cursor: grab; touch-action: none; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .ctl { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 12px; }
  .ctl button { height: 28px; border: 0; border-radius: 999px; background: #171717; color: #fff; font-size: 12px; padding: 0 12px; cursor: pointer; }
  .ctl span { width: 56px; text-align: center; font-size: 12px; color: #737373; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="frame"><div class="img" id="img">旋转卡片</div></div>
    <div class="ctl">
      <button type="button" id="minus">⟲ −45°</button>
      <span id="deg">0°</span>
      <button type="button" id="plus">+45° ⟳</button>
      <button type="button" id="reset">复位</button>
    </div>
    <p>横向拖动旋转 · 1px 对应 0.6°</p>
  </div>
<script>
  var img = document.getElementById('img');
  var deg = document.getElementById('deg');
  var angle = 0, lx = 0, dragging = false;
  function apply() {
    img.style.transform = 'rotate(' + angle + 'deg)';
    deg.textContent = Math.round(((angle % 360) + 360) % 360) + '°';
  }
  img.addEventListener('pointerdown', function (e) {
    lx = e.clientX; dragging = true;
    img.setPointerCapture(e.pointerId);
    img.style.transition = 'none';
  });
  img.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    angle += (e.clientX - lx) * 0.6;
    lx = e.clientX;
    apply();
  });
  img.addEventListener('pointerup', function () { dragging = false; img.style.transition = ''; });
  document.getElementById('minus').addEventListener('click', function () { angle -= 45; apply(); });
  document.getElementById('plus').addEventListener('click', function () { angle += 45; apply(); });
  document.getElementById('reset').addEventListener('click', function () { angle = 0; apply(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-upload-zone',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽上传区',
    titleEn: 'Drag Upload Zone',
    description: '文件拖入上传区边框变蓝、区域放大 1.03，松手后逐条显示上传进度。',
    demoComponent: DragUploadZone,
    promptZh:
      '文件拖入上传区时，边框在 150ms 内变为 #0ea5e9、背景变为 #f0f9ff、区域放大到 1.03 并显示“松手开始上传”；松手后每个文件生成一条记录，进度条每 180ms 推进 12–22%，到 100% 显示“✓ 完成”；点击区域也可打开系统文件选择器。',
    promptEn:
      'When a file is dragged over the upload zone, the border turns #0ea5e9 within 150ms, the background becomes #f0f9ff, the zone scales to 1.03 and shows "Release to upload". On drop, each file gets a record whose progress bar advances 12–22% every 180ms until it shows "✓ Done" at 100%. Clicking the zone also opens the system file picker.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .zone { width: 320px; height: 112px; border: 2px dashed #d4d4d4; border-radius: 16px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; cursor: pointer; transition: all .15s ease; }
  .zone.over { transform: scale(1.03); border-color: #0ea5e9; background: #f0f9ff; }
  .zone b { font-size: 14px; color: #404040; }
  .zone span { font-size: 12px; color: #a3a3a3; }
  ul { list-style: none; margin: 12px 0 0; padding: 0; width: 320px; }
  li { background: #fff; border: 1px solid #e5e5e5; border-radius: 8px; padding: 8px 12px; font-size: 12px; margin-bottom: 6px; }
  .bar { height: 6px; border-radius: 999px; background: #f5f5f5; margin-top: 6px; overflow: hidden; }
  .bar i { display: block; height: 100%; background: #0ea5e9; border-radius: 999px; transition: width .18s ease; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="zone" id="zone">
      <b id="hint">拖文件到这里，或点击选择</b>
      <span>支持真实文件拖入 · 显示上传进度</span>
    </div>
    <input type="file" id="input" multiple hidden>
    <ul id="list"></ul>
    <p id="empty">尚未上传文件</p>
  </div>
<script>
  var zone = document.getElementById('zone');
  var hint = document.getElementById('hint');
  var input = document.getElementById('input');
  var list = document.getElementById('list');
  var empty = document.getElementById('empty');
  function addFiles(files) {
    if (!files || files.length === 0) return;
    empty.style.display = 'none';
    Array.prototype.forEach.call(files, function (f) {
      var li = document.createElement('li');
      var head = document.createElement('div');
      head.textContent = f.name + ' · 0%';
      var bar = document.createElement('div');
      bar.className = 'bar';
      var fill = document.createElement('i');
      fill.style.width = '0%';
      bar.appendChild(fill);
      li.appendChild(head);
      li.appendChild(bar);
      list.appendChild(li);
      var p = 0;
      var tick = setInterval(function () {
        p = Math.min(100, p + 12 + Math.random() * 10);
        fill.style.width = p + '%';
        head.textContent = f.name + ' · ' + (p >= 100 ? '✓ 完成' : Math.round(p) + '%');
        if (p >= 100) clearInterval(tick);
      }, 180);
    });
  }
  zone.addEventListener('click', function () { input.click(); });
  zone.addEventListener('dragover', function (e) { e.preventDefault(); zone.classList.add('over'); hint.textContent = '松手开始上传'; });
  zone.addEventListener('dragleave', function () { zone.classList.remove('over'); hint.textContent = '拖文件到这里，或点击选择'; });
  zone.addEventListener('drop', function (e) {
    e.preventDefault();
    zone.classList.remove('over');
    hint.textContent = '拖文件到这里，或点击选择';
    addFiles(e.dataTransfer.files);
  });
  input.addEventListener('change', function () { addFiles(input.files); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-resize-column',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽调整列宽',
    titleEn: 'Drag Resize Column',
    description: '拖动表头右边缘调整列宽，60–240px 夹紧，当前宽度实时显示。',
    demoComponent: DragResizeColumn,
    promptZh:
      '按住表头右边缘的分隔线拖动，对应列宽实时跟随指针变化，限制在 60–240px 之间，超出范围时夹紧在边界值；拖动时分隔线高亮为 #38bdf8，光标为 col-resize；下方实时显示三列的当前宽度。',
    promptEn:
      'Drag the divider on the right edge of a table header and that column width follows the pointer live, clamped between 60–240px. While dragging, the divider highlights #38bdf8 and the cursor becomes col-resize; the current width of all three columns is shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  table { width: 320px; table-layout: fixed; border-collapse: collapse; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; overflow: hidden; font-size: 14px; }
  th { position: relative; background: #fafafa; color: #737373; font-size: 12px; text-align: left; padding: 8px 12px; }
  td { padding: 8px 12px; border-top: 1px solid #f5f5f5; color: #404040; }
  .grip { position: absolute; right: 0; top: 0; bottom: 0; width: 8px; cursor: col-resize; touch-action: none; }
  .grip:hover { background: #38bdf8; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <table>
      <thead><tr>
        <th style="width:120px">姓名<span class="grip" data-i="0"></span></th>
        <th style="width:110px">城市<span class="grip" data-i="1"></span></th>
        <th>分数</th>
      </tr></thead>
      <tbody>
        <tr><td>林小雨</td><td>上海</td><td>92</td></tr>
        <tr><td>陈大山</td><td>北京</td><td>88</td></tr>
        <tr><td>王小花</td><td>深圳</td><td>95</td></tr>
      </tbody>
    </table>
    <p id="note">拖动列头右边缘调整列宽 · 当前 120px / 110px / 110px</p>
  </div>
<script>
  var ths = document.querySelectorAll('th');
  var note = document.getElementById('note');
  var widths = [120, 110, 110];
  function show() {
    note.textContent = '拖动列头右边缘调整列宽 · 当前 ' + widths.join('px / ') + 'px';
  }
  document.querySelectorAll('.grip').forEach(function (grip) {
    var i = Number(grip.getAttribute('data-i'));
    var sx = 0, sw = 0, dragging = false;
    grip.addEventListener('pointerdown', function (e) {
      sx = e.clientX; sw = widths[i]; dragging = true;
      grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      widths[i] = Math.min(240, Math.max(60, sw + (e.clientX - sx)));
      ths[i].style.width = widths[i] + 'px';
      show();
    });
    grip.addEventListener('pointerup', function () { dragging = false; });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-date-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动选择日期',
    titleEn: 'Swipe Date Picker',
    description: '横向拖动日期条浏览 30 天，点选后选中日弹簧放大并变黑。',
    demoComponent: SwipeDatePicker,
    promptZh:
      '横向拖动日期条浏览 30 天，拖动超出边界时用 dragElastic 0.06 产生阻尼；点击任意日期选中，该日以 spring(stiffness:400, damping:24) 放大到 1.15 并变为黑色底白字，下方实时显示“2026 年 12 月 × 日 · 星期×”。',
    promptEn:
      'Drag the date strip horizontally to browse 30 days, with dragElastic 0.06 damping past the edges. Tapping a date selects it: the day scales to 1.15 via spring(stiffness:400, damping:24) and turns black with white text, and the line below shows "Dec ×, 2026 · Weekday" live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 320px; overflow: hidden; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; padding: 12px 0; }
  .strip { display: flex; gap: 8px; padding: 0 12px; cursor: grab; touch-action: pan-y; user-select: none; will-change: transform; }
  .day { flex: 0 0 44px; text-align: center; }
  .day small { display: block; font-size: 10px; color: #a3a3a3; margin-bottom: 4px; }
  .day b { display: grid; place-items: center; width: 40px; height: 40px; margin: 0 auto; border-radius: 50%; background: #f5f5f5; color: #404040; font-size: 14px; transition: transform .25s cubic-bezier(.34,1.56,.64,1), background .2s ease, color .2s ease; cursor: pointer; }
  .day.on b { background: #171717; color: #fff; transform: scale(1.15); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box"><div class="strip" id="strip"></div></div>
    <p id="note">2026 年 12 月 15 日 · 星期二 · 拖动浏览，点选日期</p>
  </div>
<script>
  var strip = document.getElementById('strip');
  var note = document.getElementById('note');
  var week = ['日', '一', '二', '三', '四', '五', '六'];
  var selected = 15;
  var x = 0, sx = 0, bx = 0, dragging = false;
  for (var d = 1; d <= 30; d++) {
    (function (day) {
      var el = document.createElement('div');
      el.className = 'day' + (day === selected ? ' on' : '');
      el.innerHTML = '<small>周' + week[day % 7] + '</small><b>' + day + '</b>';
      el.addEventListener('click', function () {
        selected = day;
        strip.querySelectorAll('.day').forEach(function (n, i) { n.classList.toggle('on', i + 1 === day); });
        note.textContent = '2026 年 12 月 ' + day + ' 日 · 星期' + week[day % 7] + ' · 拖动浏览，点选日期';
      });
      strip.appendChild(el);
    })(d);
  }
  strip.addEventListener('pointerdown', function (e) {
    sx = e.clientX; bx = x; dragging = true;
    strip.setPointerCapture(e.pointerId);
  });
  strip.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var nx = bx + (e.clientX - sx);
    var over = 0;
    if (nx < -560) over = (nx + 560) * 0.94;
    if (nx > 0) over = nx * 0.94;
    x = nx - over;
    strip.style.transform = 'translateX(' + x + 'px)';
  });
  strip.addEventListener('pointerup', function () { dragging = false; });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-gallery',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换图片',
    titleEn: 'Swipe Gallery',
    description: '横滑切换图片，超过 60px 切换，新图从 120px 外弹簧滑入，圆点跟随。',
    demoComponent: SwipeGallery,
    promptZh:
      '横向拖动图片区，图片跟随手指移动；松手时若 |x| ≥ 60px 切换到相邻图片，旧图以 spring(stiffness:320, damping:30) 向反方向滑出 120px 并淡出，新图从同方向 120px 外滑入并淡入，全程约 250ms；底部圆点同步切换，点击箭头或圆点也可切换。',
    promptEn:
      'Drag the image area horizontally; the image follows the finger. On release, if |x| ≥ 60px it switches to the adjacent image: the old one slides out 120px in the opposite direction and fades via spring(stiffness:320, damping:30), while the new one slides in from 120px away and fades in, taking about 250ms. The dots below sync, and the arrows or dots also switch.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .view { position: relative; width: 320px; height: 176px; overflow: hidden; border-radius: 16px; border: 1px solid #e5e5e5; }
  .slide { position: absolute; inset: 0; display: grid; place-items: center; color: #fff; font-size: 20px; font-weight: 700; cursor: grab; touch-action: pan-y; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1), opacity .25s ease; }
  .arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 28px; height: 28px; border: 0; border-radius: 50%; background: rgba(0,0,0,.4); color: #fff; font-size: 14px; cursor: pointer; z-index: 5; }
  .prev { left: 8px; } .next { right: 8px; }
  .dots { display: flex; justify-content: center; gap: 6px; margin-top: 12px; }
  .dots button { border: 0; padding: 0; height: 6px; border-radius: 999px; background: #d4d4d4; cursor: pointer; transition: all .2s ease; width: 6px; }
  .dots button.on { width: 24px; background: #171717; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="view" id="view">
      <div class="slide" id="slide">山间日出</div>
      <button type="button" class="arrow prev" id="prev">‹</button>
      <button type="button" class="arrow next" id="next">›</button>
    </div>
    <div class="dots" id="dots"></div>
    <p id="note">1 / 4 · 山间日出 · 横滑切换</p>
  </div>
<script>
  var slides = [
    { label: '山间日出', bg: 'linear-gradient(135deg,#fbbf24,#f43f5e)' },
    { label: '城市夜景', bg: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
    { label: '海边落日', bg: 'linear-gradient(135deg,#38bdf8,#06b6d4)' },
    { label: '森林晨雾', bg: 'linear-gradient(135deg,#34d399,#0d9488)' }
  ];
  var view = document.getElementById('view');
  var slide = document.getElementById('slide');
  var dots = document.getElementById('dots');
  var note = document.getElementById('note');
  var index = 0, sx = 0, dx = 0, dragging = false;
  slides.forEach(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button';
    if (i === 0) b.className = 'on';
    b.addEventListener('click', function () { go(i); });
    dots.appendChild(b);
  });
  function go(next) {
    var clamped = Math.max(0, Math.min(slides.length - 1, next));
    if (clamped === index) return;
    var dir = clamped > index ? 1 : -1;
    index = clamped;
    slide.style.transition = 'none';
    slide.style.transform = 'translateX(' + dir * 120 + 'px)';
    slide.style.opacity = '0';
    requestAnimationFrame(function () {
      slide.textContent = slides[index].label;
      slide.style.background = slides[index].bg;
      slide.style.transition = '';
      slide.style.transform = 'translateX(0)';
      slide.style.opacity = '1';
    });
    dots.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', i === index); });
    note.textContent = (index + 1) + ' / ' + slides.length + ' · ' + slides[index].label + ' · 横滑切换';
  }
  slide.style.background = slides[0].bg;
  document.getElementById('prev').addEventListener('click', function () { go(index - 1); });
  document.getElementById('next').addEventListener('click', function () { go(index + 1); });
  slide.addEventListener('pointerdown', function (e) {
    sx = e.clientX; dragging = true;
    slide.setPointerCapture(e.pointerId);
    slide.style.transition = 'none';
  });
  slide.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - sx;
    slide.style.transform = 'translateX(' + dx * 0.7 + 'px)';
  });
  slide.addEventListener('pointerup', function () {
    dragging = false;
    slide.style.transition = '';
    slide.style.transform = 'translateX(0)';
    if (dx < -60) go(index + 1);
    else if (dx > 60) go(index - 1);
    dx = 0;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'long-press-drag-sort',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '长按拖拽排序',
    titleEn: 'Long Press Drag Sort',
    description: '按住行 500ms 激活拖拽，行放大 1.04，上下拖动换位，序号实时更新。',
    demoComponent: LongPressDragSort,
    promptZh:
      '按住列表行 500ms 后激活拖拽：该行放大到 1.04 并变为浅蓝色、置于顶层；上下拖动时按每 52px 一行计算目标位置，其余行用 spring(stiffness:400, damping:30) 平滑让位；松手后拖动行在 200ms 内缩回 1.0 落入新位置，序号实时更新；未满 500ms 松手则不激活。',
    promptEn:
      'Hold a list row for 500ms to activate dragging: the row scales to 1.04, turns light blue and moves to the top layer. Dragging vertically computes the target position every 52px per row while the other rows make room via spring(stiffness:400, damping:30); on release the row shrinks back to 1.0 and lands in its new position within 200ms, with index numbers updating live. Releasing before 500ms does not activate dragging.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  ul { list-style: none; margin: 0; padding: 0; width: 300px; }
  li { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 12px 16px; margin-bottom: 8px; font-size: 14px; cursor: grab; touch-action: none; user-select: none; transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease, background .2s ease; }
  li.active { transform: scale(1.04); background: #f0f9ff; box-shadow: 0 12px 24px rgba(0,0,0,.18); z-index: 10; position: relative; }
  .num { width: 24px; height: 24px; border-radius: 50%; background: #171717; color: #fff; display: grid; place-items: center; font-size: 12px; }
  li span.hint { margin-left: auto; color: #a3a3a3; font-size: 12px; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <ul id="list">
      <li><span class="num">1</span>设计稿评审<span class="hint">长按 500ms 激活</span></li>
      <li><span class="num">2</span>原型图修改<span class="hint">长按 500ms 激活</span></li>
      <li><span class="num">3</span>需求文档<span class="hint">长按 500ms 激活</span></li>
      <li><span class="num">4</span>测试用例<span class="hint">长按 500ms 激活</span></li>
      <li><span class="num">5</span>上线检查<span class="hint">长按 500ms 激活</span></li>
    </ul>
    <p>按住某行 500ms 后上下拖动换位 · 松手即锁定</p>
  </div>
<script>
  var list = document.getElementById('list');
  var H = 52;
  var active = null, sy = 0, startIndex = 0, timer = null;
  function renumber() {
    list.querySelectorAll('.num').forEach(function (n, i) { n.textContent = String(i + 1); });
  }
  function move(from, to) {
    var items = Array.prototype.slice.call(list.children);
    var it = items[from];
    list.removeChild(it);
    if (to >= list.children.length) list.appendChild(it);
    else list.insertBefore(it, list.children[to]);
    renumber();
  }
  list.querySelectorAll('li').forEach(function (li, idx) {
    li.addEventListener('pointerdown', function (e) {
      li.setPointerCapture(e.pointerId);
      sy = e.clientY;
      startIndex = Array.prototype.indexOf.call(list.children, li);
      timer = setTimeout(function () {
        active = li;
        li.classList.add('active');
        li.querySelector('.hint').textContent = '拖动中';
      }, 500);
    });
    li.addEventListener('pointermove', function (e) {
      if (active !== li) return;
      var target = Math.min(list.children.length - 1, Math.max(0, startIndex + Math.round((e.clientY - sy) / H)));
      if (target !== startIndex) {
        move(startIndex, target);
        sy += (target - startIndex) * H;
        startIndex = target;
      }
    });
    function up() {
      if (timer) clearTimeout(timer);
      timer = null;
      if (active === li) {
        li.classList.remove('active');
        li.querySelector('.hint').textContent = '长按 500ms 激活';
        active = null;
      }
    }
    li.addEventListener('pointerup', up);
    li.addEventListener('pointercancel', up);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flick-switch',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '甩动切换',
    titleEn: 'Flick Switch',
    description: '快速甩动滑块，速度超 400px/s 或拖过 24px 即切换开关状态。',
    demoComponent: FlickSwitch,
    promptZh:
      '横向拖动开关滑块，滑块跟随手指并轻微放大到 1.12；松手时若甩动速度 > 400px/s 或位移 > 24px，开关以 spring(stiffness:500, damping:32) 切换到另一端并改变底色（关为 #d4d4d4，开为 #10b981），否则弹回原位；下方实时显示上次甩动速度。',
    promptEn:
      'Drag the switch knob horizontally; it follows the finger and scales slightly to 1.12. On release, if the flick velocity exceeds 400px/s or the displacement exceeds 24px, the switch snaps to the other end via spring(stiffness:500, damping:32) and changes its track color (off #d4d4d4, on #10b981); otherwise it springs back. The last flick velocity is shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 256px; height: 48px; border-radius: 999px; background: #d4d4d4; box-shadow: inset 0 2px 6px rgba(0,0,0,.15); transition: background .2s ease; overflow: hidden; }
  .track.on { background: #10b981; }
  .track span { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,.9); font-size: 12px; font-weight: 600; }
  .knob { position: absolute; left: 4px; top: 4px; width: 48px; height: 40px; border-radius: 999px; background: #fff; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: #525252; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 2px 8px rgba(0,0,0,.25); transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="track" id="track"><span id="label">向右甩动开启</span><div class="knob" id="knob">⇄</div></div>
    <p id="note">状态：关 · 上次甩动速度 0 px/s · 快速甩动或拖过一半切换</p>
  </div>
<script>
  var track = document.getElementById('track');
  var knob = document.getElementById('knob');
  var label = document.getElementById('label');
  var note = document.getElementById('note');
  var on = false, sx = 0, dx = 0, dragging = false, lt = 0, lx = 0, v = 0;
  function render() {
    knob.style.transform = 'translateX(' + (on ? 200 : 0) + 'px)';
    track.classList.toggle('on', on);
    label.textContent = on ? '已开启' : '向右甩动开启';
  }
  knob.addEventListener('pointerdown', function (e) {
    sx = e.clientX; lx = e.clientX; lt = performance.now(); dragging = true;
    knob.setPointerCapture(e.pointerId);
    knob.style.transition = 'none';
  });
  knob.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    v = (e.clientX - lx) / Math.max(1, now - lt) * 1000;
    lx = e.clientX; lt = now;
    var base = on ? 200 : 0;
    dx = Math.max(-208, Math.min(208, base + (e.clientX - sx)));
    knob.style.transform = 'translateX(' + dx + 'px) scale(1.12)';
    note.textContent = '状态：' + (on ? '开' : '关') + ' · 上次甩动速度 ' + Math.round(v) + ' px/s · 快速甩动或拖过一半切换';
  });
  knob.addEventListener('pointerup', function () {
    dragging = false;
    knob.style.transition = '';
    if (Math.abs(v) > 400 || Math.abs(dx - (on ? 200 : 0)) > 24) on = !on;
    render();
    note.textContent = '状态：' + (on ? '开' : '关') + ' · 上次甩动速度 ' + Math.round(v) + ' px/s · 快速甩动或拖过一半切换';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-knob',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋钮',
    titleEn: 'Drag Knob',
    description: '绕圆心拖动旋钮旋转 270° 满量程，弧线进度与数值实时跟随。',
    demoComponent: DragKnob,
    promptZh:
      '在圆形旋钮上绕圆心拖动：指针角度映射为 0–100 的数值，旋转范围 270°（从 -135° 到 +135°），数值每变 1 对应 2.7°；外圈弧线按数值比例填充蓝色，中心实时显示数值；松手后指针停在当前位置。',
    promptEn:
      'Drag around the center of a circular knob: the pointer angle maps to a value of 0–100 over a 270° range (from -135° to +135°), where each unit equals 2.7°. The outer arc fills blue in proportion to the value and the center shows the number live; on release the pointer stays where it is.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .knob { position: relative; width: 144px; height: 144px; border-radius: 50%; background: #fff; border: 1px solid #e5e5e5; box-shadow: 0 4px 16px rgba(0,0,0,.1); cursor: grab; touch-action: none; user-select: none; }
  .knob svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .mark { position: absolute; left: 50%; top: 6px; width: 6px; height: 20px; margin-left: -3px; border-radius: 999px; background: #171717; transform-origin: 3px 66px; transition: transform .12s ease-out; }
  .val { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; }
  .val b { font-size: 28px; }
  .val span { display: block; font-size: 10px; color: #a3a3a3; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="knob" id="knob">
      <svg viewBox="0 0 144 144">
        <circle cx="72" cy="72" r="58" fill="none" stroke="#e5e5e5" stroke-width="6" stroke-dasharray="273 365" stroke-linecap="round" transform="rotate(135 72 72)" />
        <circle id="arc" cx="72" cy="72" r="58" fill="none" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round" stroke-dasharray="0 365" transform="rotate(135 72 72)" />
      </svg>
      <div class="mark" id="mark"></div>
      <div class="val"><div><b id="num">40</b><span>音量</span></div></div>
    </div>
    <p>绕圆心拖动旋钮 · 0–100 · 旋转 270° 满量程</p>
  </div>
<script>
  var knob = document.getElementById('knob');
  var mark = document.getElementById('mark');
  var arc = document.getElementById('arc');
  var num = document.getElementById('num');
  var value = 40;
  function render() {
    var angle = -135 + value * 2.7;
    mark.style.transform = 'rotate(' + angle + 'deg)';
    arc.setAttribute('stroke-dasharray', (value * 2.73) + ' 365');
    num.textContent = String(value);
  }
  function update(e) {
    var r = knob.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2);
    var dy = e.clientY - (r.top + r.height / 2);
    var deg = Math.atan2(dy, dx) * 180 / Math.PI + 135;
    var norm = ((deg % 360) + 360) % 360;
    value = Math.round(Math.min(270, Math.max(0, norm)) / 2.7);
    render();
  }
  knob.addEventListener('pointerdown', function (e) {
    knob.setPointerCapture(e.pointerId);
    update(e);
    function move(ev) { update(ev); }
    function up() {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    }
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-rate',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动评分',
    titleEn: 'Swipe Rate',
    description: '横向滑动滑过星星打分，支持 0.5 星，星星填充弹簧过渡。',
    demoComponent: SwipeRate,
    promptZh:
      '在五颗星上横向滑动打分：指针位置映射为 0–5 分，以 0.5 星为步进；星星用遮罩宽度填充琥珀色，填充宽度以 spring(stiffness:400, damping:28) 过渡；松手后分数定格，下方实时显示“当前评分 × / 5”。',
    promptEn:
      'Swipe horizontally across five stars to rate: the pointer position maps to a score of 0–5 in 0.5-star steps. Stars fill amber via a mask whose width transitions with spring(stiffness:400, damping:28); on release the score locks in and the line below shows "Rating × / 5" live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stars { display: flex; gap: 4px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; padding: 12px 16px; cursor: pointer; touch-action: none; user-select: none; }
  .star { position: relative; width: 36px; height: 36px; font-size: 36px; line-height: 1; color: #e5e5e5; }
  .star i { position: absolute; left: 0; top: 0; overflow: hidden; font-style: normal; color: #fbbf24; white-space: nowrap; width: 0; transition: width .25s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stars" id="stars">
      <span class="star">★<i>★</i></span><span class="star">★<i>★</i></span><span class="star">★<i>★</i></span><span class="star">★<i>★</i></span><span class="star">★<i>★</i></span>
    </div>
    <p id="note">当前评分 3.5 / 5 · 横向滑动滑过星星打分</p>
  </div>
<script>
  var stars = document.getElementById('stars');
  var note = document.getElementById('note');
  var fills = stars.querySelectorAll('.star i');
  var rating = 3.5, dragging = false;
  function render() {
    fills.forEach(function (f, i) {
      var fill = Math.min(1, Math.max(0, rating - i));
      f.style.width = (fill * 100) + '%';
    });
    note.textContent = '当前评分 ' + rating.toFixed(1) + ' / 5 · 横向滑动滑过星星打分';
  }
  function fromEvent(clientX) {
    var r = stars.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    rating = Math.round(ratio * 10) / 2;
    render();
  }
  stars.addEventListener('pointerdown', function (e) {
    dragging = true;
    stars.setPointerCapture(e.pointerId);
    fromEvent(e.clientX);
  });
  stars.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e.clientX); });
  stars.addEventListener('pointerup', function () { dragging = false; });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-number-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动数字选择',
    titleEn: 'Swipe Number Picker',
    description: '上下拖动数字滚轮，松手吸附到最近整数，选中行高亮放大。',
    demoComponent: SwipeNumberPicker,
    promptZh:
      '上下拖动 0–20 的数字滚轮，每行高 40px；拖动超出边界时用 dragElastic 0.1 产生阻尼；松手时按位移四舍五入吸附到最近整数，并以 spring(stiffness:350, damping:30) 滑动到居中位置；选中数字加粗变黑，上下渐隐遮罩，点击数字也可直接选中。',
    promptEn:
      'Drag a 0–20 number wheel up and down; each row is 40px tall. Dragging past the edges applies dragElastic 0.1 damping. On release it snaps to the nearest integer by rounding the displacement and slides to center via spring(stiffness:350, damping:30). The selected number turns bold black with fade masks above and below; tapping a number selects it directly.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wheel { position: relative; width: 112px; height: 160px; overflow: hidden; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; }
  .sel { position: absolute; left: 8px; right: 8px; top: 50%; height: 40px; margin-top: -20px; border-radius: 8px; background: rgba(14,165,233,.08); border: 1px solid #38bdf8; pointer-events: none; z-index: 5; }
  .fade-t { position: absolute; left: 0; right: 0; top: 0; height: 56px; background: linear-gradient(#fff, transparent); pointer-events: none; z-index: 5; }
  .fade-b { position: absolute; left: 0; right: 0; bottom: 0; height: 56px; background: linear-gradient(transparent, #fff); pointer-events: none; z-index: 5; }
  .col { padding-top: 8px; cursor: grab; touch-action: none; user-select: none; will-change: transform; }
  .col button { display: block; width: 100%; height: 40px; border: 0; background: none; font-size: 18px; color: #d4d4d4; cursor: pointer; }
  .col button.on { color: #171717; font-weight: 700; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="wheel">
      <div class="sel"></div><div class="fade-t"></div><div class="fade-b"></div>
      <div class="col" id="col"></div>
    </div>
    <p id="note">已选数字 7 · 上下滑动，松手吸附到最近整数</p>
  </div>
<script>
  var col = document.getElementById('col');
  var note = document.getElementById('note');
  var value = 7, y = 0, sy = 0, by = 0, dragging = false;
  function render() {
    y = -value * 40 + 80;
    col.style.transform = 'translateY(' + y + 'px)';
    col.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', i === value); });
    note.textContent = '已选数字 ' + value + ' · 上下滑动，松手吸附到最近整数';
  }
  for (var n = 0; n <= 20; n++) {
    (function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = String(v);
      b.addEventListener('click', function () { value = v; col.style.transition = ''; render(); });
      col.appendChild(b);
    })(n);
  }
  col.addEventListener('pointerdown', function (e) {
    sy = e.clientY; by = y; dragging = true;
    col.setPointerCapture(e.pointerId);
    col.style.transition = 'none';
  });
  col.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var ny = by + (e.clientY - sy);
    var over = 0;
    if (ny < -720) over = (ny + 720) * 0.9;
    if (ny > 80) over = (ny - 80) * 0.9;
    y = ny - over;
    col.style.transform = 'translateY(' + y + 'px)';
  });
  col.addEventListener('pointerup', function () {
    dragging = false;
    col.style.transition = 'transform .25s cubic-bezier(.34,1.56,.64,1)';
    value = Math.min(20, Math.max(0, Math.round(value - (y - (-value * 40 + 80)) / 40)));
    render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-compare-slider',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽对比滑杆',
    titleEn: 'Drag Compare Slider',
    description: '左右拖动分隔线，用 clip-path 实时对比修图前后，两端标签固定。',
    demoComponent: DragCompareSlider,
    promptZh:
      '左右拖动修图前后的对比分隔线：分隔线位置实时跟随指针，左侧图片用 clip-path 按分隔线裁剪显示，范围限制在 4%–96%；分隔线为白色细线加圆形 ⇄ 手柄，光标为 ew-resize；下方实时显示左右两侧的百分比。',
    promptEn:
      'Drag the before/after divider left or right: the divider follows the pointer live, and the left image is revealed via clip-path at the divider position, clamped to 4%–96%. The divider is a thin white line with a round ⇄ handle and an ew-resize cursor; the percentages on both sides are shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; overflow: hidden; border-radius: 16px; border: 1px solid #e5e5e5; }
  .after, .before { position: absolute; inset: 0; display: grid; place-items: center; color: #fff; font-size: 14px; font-weight: 600; }
  .after { background: linear-gradient(135deg,#94a3b8,#64748b); }
  .before { background: linear-gradient(135deg,#fbbf24,#f43f5e 55%,#8b5cf6); }
  .handle { position: absolute; top: 0; bottom: 0; width: 24px; margin-left: -12px; cursor: ew-resize; touch-action: none; z-index: 5; }
  .handle::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: #fff; box-shadow: 0 0 8px rgba(0,0,0,.3); }
  .handle i { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); width: 32px; height: 32px; border-radius: 50%; background: #fff; color: #404040; display: grid; place-items: center; font-style: normal; font-size: 12px; font-weight: 700; box-shadow: 0 4px 12px rgba(0,0,0,.3); }
  .tag { position: absolute; top: 8px; padding: 2px 8px; border-radius: 999px; background: rgba(0,0,0,.4); color: #fff; font-size: 10px; z-index: 4; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box" id="box">
      <div class="after">修图前 · 原片</div>
      <div class="before" id="before">修图后 · 鲜艳</div>
      <div class="handle" id="handle" style="left:50%"><i>⇄</i></div>
      <span class="tag" style="left:8px">修图后</span>
      <span class="tag" style="right:8px">修图前</span>
    </div>
    <p id="note">拖动分隔线对比 · 当前 50% / 50%</p>
  </div>
<script>
  var box = document.getElementById('box');
  var before = document.getElementById('before');
  var handle = document.getElementById('handle');
  var note = document.getElementById('note');
  var pos = 50, dragging = false;
  function render() {
    before.style.clipPath = 'inset(0 ' + (100 - pos) + '% 0 0)';
    handle.style.left = pos + '%';
    note.textContent = '拖动分隔线对比 · 当前 ' + Math.round(pos) + '% / ' + Math.round(100 - pos) + '%';
  }
  handle.addEventListener('pointerdown', function (e) {
    dragging = true;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var r = box.getBoundingClientRect();
    pos = Math.min(96, Math.max(4, (e.clientX - r.left) / r.width * 100));
    render();
  });
  handle.addEventListener('pointerup', function () { dragging = false; });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-timeline-scrub',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽时间轴',
    titleEn: 'Drag Timeline Scrub',
    description: '拖动播放头 scrub 视频进度，播放时每 100ms 步进 0.1s，时间实时显示。',
    demoComponent: DragTimelineScrub,
    promptZh:
      '在 96 秒的时间轴上拖动播放头：指针位置映射为 0–96s，进度条填充与播放头以 spring(stiffness:400, damping:30) 跟随；点击播放后每 100ms 前进 0.1s，到达末尾自动暂停；下方实时显示“当前时间 / 总时长”。',
    promptEn:
      'Drag the playhead along a 96-second timeline: the pointer position maps to 0–96s, with the progress fill and playhead following via spring(stiffness:400, damping:30). Pressing play advances 0.1s every 100ms and auto-pauses at the end; the line below shows "current time / total duration" live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .screen { width: 320px; height: 128px; border-radius: 16px; background: #171717; display: grid; place-items: center; }
  .screen button { width: 48px; height: 48px; border: 0; border-radius: 50%; background: #fff; font-size: 16px; cursor: pointer; }
  .bar { position: relative; width: 320px; height: 24px; cursor: pointer; touch-action: none; margin-top: 12px; }
  .track { position: absolute; left: 0; right: 0; top: 50%; height: 6px; margin-top: -3px; border-radius: 999px; background: #e5e5e5; }
  .fill { position: absolute; left: 0; top: 50%; height: 6px; margin-top: -3px; border-radius: 999px; background: #f43f5e; }
  .head { position: absolute; top: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: #f43f5e; box-shadow: 0 0 0 2px #fff; transition: left .1s linear; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="screen"><button type="button" id="play">▶</button></div>
    <div class="bar" id="bar">
      <div class="track"></div><div class="fill" id="fill"></div><div class="head" id="head"></div>
    </div>
    <p id="note">0:24 / 1:36 · 拖动播放头 scrub · 已暂停</p>
  </div>
<script>
  var D = 96;
  var time = 24, playing = false, timer = null;
  var bar = document.getElementById('bar');
  var fill = document.getElementById('fill');
  var head = document.getElementById('head');
  var play = document.getElementById('play');
  var note = document.getElementById('note');
  var dragging = false;
  function fmt(s) { return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }
  function render() {
    var pct = time / D * 100;
    fill.style.width = pct + '%';
    head.style.left = pct + '%';
    note.textContent = fmt(time) + ' / ' + fmt(D) + ' · 拖动播放头 scrub · ' + (playing ? '播放中' : '已暂停');
  }
  function fromEvent(clientX) {
    var r = bar.getBoundingClientRect();
    time = Math.round(Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * D * 10) / 10;
    render();
  }
  bar.addEventListener('pointerdown', function (e) {
    dragging = true;
    bar.setPointerCapture(e.pointerId);
    fromEvent(e.clientX);
  });
  bar.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e.clientX); });
  bar.addEventListener('pointerup', function () { dragging = false; });
  play.addEventListener('click', function () {
    playing = !playing;
    play.textContent = playing ? '❚❚' : '▶';
    if (playing) {
      timer = setInterval(function () {
        time = +(time + 0.1).toFixed(1);
        if (time >= D) { time = D; playing = false; play.textContent = '▶'; clearInterval(timer); }
        render();
      }, 100);
    } else if (timer) clearInterval(timer);
    render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-unlock',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动解锁',
    titleEn: 'Swipe Unlock',
    description: '把滑块拖到最右端解锁，进度条跟随填充，未到端点松手弹回。',
    demoComponent: SwipeUnlock,
    promptZh:
      '横向拖动解锁滑块，滑块跟随手指并放大到 1.08，底部进度条按位移比例填充；松手时若位移 > 220px（总行程 264px），滑块以 spring(stiffness:400, damping:32) 滑到最右端，轨道变为绿色并显示“✓ 已解锁”，可点击“重新上锁”复位；未到端点松手则弹回起点。',
    promptEn:
      'Drag the unlock knob horizontally; it follows the finger, scales to 1.08, and a progress bar fills in proportion to the displacement. On release, if it moved more than 220px (of a 264px track), the knob springs to the far end via spring(stiffness:400, damping:32), the track turns green and shows "✓ Unlocked", with a "Lock again" button to reset; otherwise it springs back to the start.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 320px; height: 56px; border-radius: 999px; background: #e5e5e5; overflow: hidden; transition: background .2s ease; }
  .track.on { background: #10b981; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; background: rgba(16,185,129,.35); width: 0; }
  .track span { position: absolute; inset: 0; display: grid; place-items: center; color: #737373; font-size: 12px; font-weight: 600; }
  .knob { position: absolute; left: 4px; top: 4px; width: 48px; height: 48px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 18px; color: #525252; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 2px 8px rgba(0,0,0,.25); transition: transform .25s cubic-bezier(.34,1.56,.64,1); z-index: 5; }
  .relock { display: block; margin: 12px auto 0; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 6px 16px; font-size: 12px; cursor: pointer; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="track" id="track">
      <div class="fill" id="fill"></div>
      <span id="label">向右滑动解锁</span>
      <div class="knob" id="knob">→</div>
    </div>
    <button type="button" class="relock" id="relock" hidden>重新上锁</button>
    <p>滑块拖到最右端解锁 · 未到端点松手弹回</p>
  </div>
<script>
  var track = document.getElementById('track');
  var knob = document.getElementById('knob');
  var fill = document.getElementById('fill');
  var label = document.getElementById('label');
  var relock = document.getElementById('relock');
  var unlocked = false, sx = 0, dx = 0, dragging = false;
  knob.addEventListener('pointerdown', function (e) {
    sx = e.clientX; dragging = true;
    knob.setPointerCapture(e.pointerId);
    knob.style.transition = 'none';
  });
  knob.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = Math.max(0, Math.min(264, e.clientX - sx));
    knob.style.transform = 'translateX(' + dx + 'px) scale(1.08)';
    fill.style.width = (dx / 264 * 100) + '%';
  });
  knob.addEventListener('pointerup', function () {
    dragging = false;
    knob.style.transition = '';
    if (dx > 220) {
      unlocked = true;
      knob.style.transform = 'translateX(264px)';
      fill.style.width = '100%';
      track.classList.add('on');
      label.textContent = '✓ 已解锁';
      relock.hidden = false;
    } else {
      knob.style.transform = 'translateX(0)';
      fill.style.width = '0%';
    }
    dx = 0;
  });
  relock.addEventListener('click', function () {
    unlocked = false;
    knob.style.transform = 'translateX(0)';
    fill.style.width = '0%';
    track.classList.remove('on');
    label.textContent = '向右滑动解锁';
    relock.hidden = true;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'long-press-peek',
    componentCategory: '手势与拖拽',
    interactionType: '按压/点击反馈',
    titleZh: '长按预览',
    titleEn: 'Long Press Peek',
    description: '按住卡片 400ms 弹出大图预览，底部进度条同步填充，松手关闭。',
    demoComponent: LongPressPeek,
    promptZh:
      '按住卡片后底部进度条在 400ms 内线性填满；满 400ms 后大图预览在卡片上方以 spring(stiffness:500, damping:26) 从 scale 0.7 放大到 1.0 弹出；提前松手或移出则取消计时、进度条归零并关闭预览。',
    promptEn:
      'Press and hold a card and the bottom progress bar fills linearly over 400ms; at 400ms a large preview pops up above the card via spring(stiffness:500, damping:26), scaling from 0.7 to 1.0. Releasing early or moving off cancels the timer, resets the bar and closes the preview.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; }
  .card { position: relative; width: 176px; height: 112px; border-radius: 16px; background: linear-gradient(135deg,#8b5cf6,#d946ef); color: #fff; display: grid; place-items: center; font-size: 14px; font-weight: 700; cursor: pointer; user-select: none; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,.15); }
  .bar { position: absolute; left: 16px; right: 16px; bottom: 12px; height: 4px; border-radius: 999px; background: rgba(255,255,255,.4); overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: #fff; }
  .peek { position: absolute; left: 50%; bottom: 128px; width: 224px; height: 144px; margin-left: -112px; border-radius: 16px; background: linear-gradient(135deg,#8b5cf6,#d946ef); color: #fff; display: grid; place-items: center; font-size: 16px; font-weight: 700; box-shadow: 0 16px 32px rgba(0,0,0,.3); animation: pop .25s cubic-bezier(.34,1.56,.64,1); z-index: 10; }
  .peek small { position: absolute; bottom: 8px; font-size: 10px; font-weight: 400; color: rgba(255,255,255,.8); }
  @keyframes pop { from { transform: scale(.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stage">
      <div class="card" id="card">按住预览<div class="bar"><i id="fill"></i></div></div>
    </div>
    <p>按住 400ms 弹出预览 · 提前松手取消</p>
  </div>
<script>
  var card = document.getElementById('card');
  var fill = document.getElementById('fill');
  var timer = null, raf = 0, start = 0, peek = null;
  function cancel() {
    if (timer) clearTimeout(timer);
    timer = null;
    cancelAnimationFrame(raf);
    fill.style.width = '0';
    if (peek) { peek.remove(); peek = null; }
  }
  card.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    start = performance.now();
    function tick(t) {
      var p = Math.min(1, (t - start) / 400);
      fill.style.width = (p * 100) + '%';
      if (p < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    timer = setTimeout(function () {
      if (peek) peek.remove();
      peek = document.createElement('div');
      peek.className = 'peek';
      peek.innerHTML = '大图预览<small>松手关闭预览</small>';
      card.parentElement.appendChild(peek);
    }, 400);
  });
  card.addEventListener('pointerup', cancel);
  card.addEventListener('pointerleave', cancel);
  card.addEventListener('contextmenu', function (e) { e.preventDefault(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'double-tap-zoom',
    componentCategory: '手势与拖拽',
    interactionType: '按压/点击反馈',
    titleZh: '双击缩放',
    titleEn: 'Double Tap Zoom',
    description: '双击图片在 1 倍与 2 倍间弹簧切换，单击只显示提示不缩放。',
    demoComponent: DoubleTapZoom,
    promptZh:
      '双击图片区域，图片以 spring(stiffness:300, damping:24) 在 1.0 倍与 2.0 倍之间切换；单击只更新提示文字不缩放；下方实时显示当前倍率（1.0× 或 2.0×）。',
    promptEn:
      'Double-tap the image area and the image toggles between 1.0× and 2.0× via spring(stiffness:300, damping:24). A single tap only updates the hint text without zooming; the current magnification (1.0× or 2.0×) is shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .frame { width: 320px; height: 176px; overflow: hidden; border-radius: 16px; border: 1px solid #e5e5e5; display: grid; place-items: center; background: #e5e5e5; cursor: pointer; }
  .img { width: 160px; height: 112px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(135deg,#2dd4bf,#059669); color: #fff; font-size: 16px; font-weight: 700; transition: transform .3s cubic-bezier(.34,1.56,.64,1); user-select: none; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="frame" id="frame"><div class="img" id="img">双击我</div></div>
    <p id="note">双击图片放大 · 当前 1.0×</p>
  </div>
<script>
  var frame = document.getElementById('frame');
  var img = document.getElementById('img');
  var note = document.getElementById('note');
  var zoomed = false;
  frame.addEventListener('click', function () {
    note.textContent = '单击无操作 · 请双击缩放 · 当前 ' + (zoomed ? '2.0×' : '1.0×');
  });
  frame.addEventListener('dblclick', function () {
    zoomed = !zoomed;
    img.style.transform = zoomed ? 'scale(2)' : 'scale(1)';
    note.textContent = (zoomed ? '已放大到 2 倍' : '已缩小到 1 倍') + ' · 当前 ' + (zoomed ? '2.0×' : '1.0×');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-snap-grid',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽吸附网格',
    titleEn: 'Drag Snap Grid',
    description: '拖动色块在 4×4 网格内移动，松手吸附到最近格位，坐标实时显示。',
    demoComponent: DragSnapGrid,
    promptZh:
      '在 4×4 网格（格宽 64px）内拖动色块，拖动时色块放大到 1.1；松手时计算最近的格位，以 spring(stiffness:400, damping:28) 吸附到该格中心；下方实时显示当前格位坐标 (列, 行)。',
    promptEn:
      'Drag a tile inside a 4×4 grid (64px cells); while dragging it scales to 1.1. On release it snaps to the nearest cell center via spring(stiffness:400, damping:28); the current cell coordinates (column, row) are shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .board { position: relative; width: 208px; height: 208px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px;
    background-image: linear-gradient(#e5e5e5 1px, transparent 1px), linear-gradient(90deg, #e5e5e5 1px, transparent 1px);
    background-size: 52px 52px; }
  .tile { position: absolute; left: 0; top: 0; width: 48px; height: 48px; border-radius: 12px; background: #0ea5e9; color: #fff; display: grid; place-items: center; font-size: 14px; font-weight: 700; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 4px 12px rgba(14,165,233,.4); transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="board" id="board"><div class="tile" id="tile">拖</div></div>
    <p id="note">格位 (1, 1) · 松手吸附到最近格位</p>
  </div>
<script>
  var CELL = 52;
  var board = document.getElementById('board');
  var tile = document.getElementById('tile');
  var note = document.getElementById('note');
  var cell = { col: 1, row: 1 };
  var sx = 0, sy = 0, dx = 0, dy = 0, dragging = false;
  function render() {
    tile.style.transform = 'translate(' + (cell.col * CELL + 2) + 'px,' + (cell.row * CELL + 2) + 'px)';
    note.textContent = '格位 (' + cell.col + ', ' + cell.row + ') · 松手吸附到最近格位';
  }
  tile.addEventListener('pointerdown', function (e) {
    sx = e.clientX; sy = e.clientY; dragging = true;
    tile.setPointerCapture(e.pointerId);
    tile.style.transition = 'none';
    tile.style.transform = 'translate(' + (cell.col * CELL + 2) + 'px,' + (cell.row * CELL + 2) + 'px) scale(1.1)';
  });
  tile.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - sx;
    dy = e.clientY - sy;
    tile.style.transform = 'translate(' + (cell.col * CELL + 2 + dx) + 'px,' + (cell.row * CELL + 2 + dy) + 'px) scale(1.1)';
  });
  tile.addEventListener('pointerup', function () {
    dragging = false;
    tile.style.transition = '';
    cell.col = Math.min(3, Math.max(0, Math.round((cell.col * CELL + dx) / CELL)));
    cell.row = Math.min(3, Math.max(0, Math.round((cell.row * CELL + dy) / CELL)));
    dx = 0; dy = 0;
    render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-dismiss-card',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动关闭卡片',
    titleEn: 'Swipe Dismiss Card',
    description: '通知卡片上滑超过 70px 或速度超 500px/s 飞出关闭，可恢复。',
    demoComponent: SwipeDismissCard,
    promptZh:
      '向上拖动通知卡片，卡片跟随手指上移，超出顶部边界时用 dragElastic 0.15 产生阻尼；松手时若上滑 ≥ 70px 或速度 > 500px/s，卡片在 220ms 内向上飞出并消失，否则以 spring(stiffness:350, damping:28) 弹回原位；关闭后可点击“恢复卡片”重新显示。',
    promptEn:
      'Drag a notification card upward; it follows the finger with dragElastic 0.15 damping past the top edge. On release, if it moved up ≥ 70px or faster than 500px/s it flies off upward within 220ms and disappears; otherwise it springs back via spring(stiffness:350, damping:28). A "Restore card" button brings it back after closing.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { width: 320px; height: 176px; background: #e5e5e5; border: 1px solid #e5e5e5; border-radius: 16px; overflow: hidden; display: flex; justify-content: center; }
  .card { width: 288px; height: fit-content; margin-top: 12px; background: #fff; border-radius: 16px; padding: 16px; box-shadow: 0 8px 24px rgba(0,0,0,.15); cursor: grab; touch-action: none; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1), opacity .22s ease; }
  .card b { font-size: 14px; }
  .card p { color: #737373; font-size: 12px; line-height: 1.6; margin: 4px 0 0; }
  .empty { align-self: center; color: #a3a3a3; font-size: 12px; }
  .restore { display: block; margin: 12px auto 0; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 6px 16px; font-size: 12px; cursor: pointer; }
  p.note { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stage" id="stage">
      <div class="card" id="card">
        <b>新消息提醒</b>
        <p>你的订单已发货，预计明天送达。上滑可快速关闭这张卡片。</p>
      </div>
    </div>
    <button type="button" class="restore" id="restore" hidden>恢复卡片</button>
    <p class="note">上滑超过 70px 或快速甩动关闭卡片</p>
  </div>
<script>
  var stage = document.getElementById('stage');
  var card = document.getElementById('card');
  var restore = document.getElementById('restore');
  var sy = 0, dy = 0, dragging = false, lt = 0, ly = 0, v = 0;
  card.addEventListener('pointerdown', function (e) {
    sy = e.clientY; ly = e.clientY; lt = performance.now(); dragging = true;
    card.setPointerCapture(e.pointerId);
    card.style.transition = 'none';
  });
  card.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    v = (e.clientY - ly) / Math.max(1, now - lt) * 1000;
    ly = e.clientY; lt = now;
    dy = Math.min(0, e.clientY - sy);
    card.style.transform = 'translateY(' + dy + 'px)';
  });
  card.addEventListener('pointerup', function () {
    dragging = false;
    card.style.transition = '';
    if (dy < -70 || v < -500) {
      card.style.transform = 'translateY(-180px)';
      card.style.opacity = '0';
      setTimeout(function () {
        card.style.display = 'none';
        var e = document.createElement('span');
        e.className = 'empty';
        e.textContent = '卡片已关闭';
        stage.appendChild(e);
        restore.hidden = false;
      }, 220);
    } else {
      card.style.transform = 'translateY(0)';
    }
    dy = 0;
  });
  restore.addEventListener('click', function () {
    var e = stage.querySelector('.empty');
    if (e) e.remove();
    card.style.display = '';
    card.style.transform = 'translateY(0)';
    card.style.opacity = '1';
    restore.hidden = true;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-rotate-cube',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋转立方体',
    titleEn: 'Drag Rotate Cube',
    description: '拖动旋转 CSS 3D 立方体，横向 1px 转 0.5°，六面颜色各异。',
    demoComponent: DragRotateCube,
    promptZh:
      '在 600px 透视的舞台上拖动立方体：横向拖动 1px 旋转 rotateY 0.5°，纵向拖动 1px 旋转 rotateX -0.5°，六个面颜色各异、背面隐藏；松手后立方体保持当前角度，下方实时显示 rotateX / rotateY 数值。',
    promptEn:
      'Drag a CSS 3D cube on a stage with 600px perspective: 1px of horizontal drag rotates rotateY by 0.5°, and 1px of vertical drag rotates rotateX by -0.5°. The six faces have distinct colors with backfaces hidden; on release the cube holds its angle, and the rotateX / rotateY values are shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { width: 320px; height: 176px; background: #e5e5e5; border: 1px solid #e5e5e5; border-radius: 16px; display: grid; place-items: center; perspective: 600px; cursor: grab; touch-action: none; user-select: none; }
  .cube { position: relative; width: 96px; height: 96px; transform-style: preserve-3d; }
  .face { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 8px; color: #fff; font-size: 18px; font-weight: 700; backface-visibility: hidden; opacity: .85; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stage" id="stage">
      <div class="cube" id="cube">
        <div class="face" style="background:#0ea5e9; transform: translateZ(48px)">前</div>
        <div class="face" style="background:#f43f5e; transform: rotateY(180deg) translateZ(48px)">后</div>
        <div class="face" style="background:#f59e0b; transform: rotateY(90deg) translateZ(48px)">右</div>
        <div class="face" style="background:#10b981; transform: rotateY(-90deg) translateZ(48px)">左</div>
        <div class="face" style="background:#8b5cf6; transform: rotateX(90deg) translateZ(48px)">上</div>
        <div class="face" style="background:#64748b; transform: rotateX(-90deg) translateZ(48px)">下</div>
      </div>
    </div>
    <p id="note">rotateX -18° · rotateY 32° · 拖动旋转立方体</p>
  </div>
<script>
  var stage = document.getElementById('stage');
  var cube = document.getElementById('cube');
  var note = document.getElementById('note');
  var rx = -18, ry = 32, lx = 0, ly = 0, dragging = false;
  function render() {
    cube.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    note.textContent = 'rotateX ' + Math.round(rx) + '° · rotateY ' + Math.round(ry) + '° · 拖动旋转立方体';
  }
  stage.addEventListener('pointerdown', function (e) {
    lx = e.clientX; ly = e.clientY; dragging = true;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    ry += (e.clientX - lx) * 0.5;
    rx -= (e.clientY - ly) * 0.5;
    lx = e.clientX; ly = e.clientY;
    render();
  });
  stage.addEventListener('pointerup', function () { dragging = false; });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-sort-tabs',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽排序标签',
    titleEn: 'Drag Sort Tabs',
    description: '横向拖动标签换位，选中胶囊弹簧滑动跟随，当前顺序实时显示。',
    demoComponent: DragSortTabs,
    promptZh:
      '横向拖动标签换位：被拖标签放大到 1.04 并置顶，其余标签用 layout 动画弹簧让位；松手后标签在 200ms 内落入新位置；点击标签切换选中态，黑色选中胶囊以 spring(stiffness:400, damping:32) 滑动到选中标签下方；下方实时显示当前标签顺序。',
    promptEn:
      'Drag tabs horizontally to reorder them: the dragged tab scales to 1.04 and moves to the top layer while the others make room with a spring layout animation; on release the tab lands in its new position within 200ms. Tapping a tab switches selection, and the black pill slides under the selected tab via spring(stiffness:400, damping:32); the current tab order is shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .tabs { display: flex; gap: 4px; background: #e5e5e5; border-radius: 999px; padding: 4px; width: 320px; }
  .tab { flex: 1; border: 0; border-radius: 999px; padding: 8px 0; background: none; font-size: 12px; color: #737373; cursor: grab; transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease, background .2s ease, color .2s ease; }
  .tab.on { background: #171717; color: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
  .tab.drag { transform: scale(1.04); box-shadow: 0 8px 16px rgba(0,0,0,.2); z-index: 10; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="tabs" id="tabs">
      <button type="button" class="tab on" draggable="true">首页</button>
      <button type="button" class="tab" draggable="true">发现</button>
      <button type="button" class="tab" draggable="true">消息</button>
      <button type="button" class="tab" draggable="true">我的</button>
    </div>
    <p id="note">当前「首页」· 顺序：首页 › 发现 › 消息 › 我的 · 拖动标签换位</p>
  </div>
<script>
  var tabs = document.getElementById('tabs');
  var note = document.getElementById('note');
  var active = '首页';
  var dragged = null;
  function show() {
    var order = Array.prototype.map.call(tabs.children, function (t) { return t.textContent; }).join(' › ');
    note.textContent = '当前「' + active + '」· 顺序：' + order + ' · 拖动标签换位';
  }
  tabs.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      active = tab.textContent;
      tabs.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('on', t === tab); });
      show();
    });
    tab.addEventListener('dragstart', function () { dragged = tab; tab.classList.add('drag'); });
    tab.addEventListener('dragend', function () { tab.classList.remove('drag'); show(); });
    tab.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (!dragged || dragged === tab) return;
      var r = tab.getBoundingClientRect();
      var before = (e.clientX - r.left) < r.width / 2;
      if (before) tabs.insertBefore(dragged, tab);
      else tabs.insertBefore(dragged, tab.nextSibling);
    });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-time-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动选择时间',
    titleEn: 'Swipe Time Picker',
    description: '时、分两列滚轮上下滑动，松手吸附到最近刻度，选中时间实时显示。',
    demoComponent: SwipeTimePicker,
    promptZh:
      '时（0–23）、分（0/15/30/45）两列滚轮分别上下拖动，每行高 36px；拖动超出边界时用 dragElastic 0.1 产生阻尼；松手时按位移四舍五入吸附到最近刻度，并以 spring(stiffness:350, damping:30) 滑动到居中位置；选中行高亮加粗，下方实时显示“已选 HH:MM”。',
    promptEn:
      'Two wheels — hours (0–23) and minutes (0/15/30/45) — drag up and down independently, each row 36px tall. Dragging past the edges applies dragElastic 0.1 damping. On release it snaps to the nearest step by rounding the displacement and slides to center via spring(stiffness:350, damping:30). The selected row turns bold, and the line below shows "Selected HH:MM" live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; align-items: center; gap: 8px; }
  .wheel { position: relative; width: 64px; height: 144px; overflow: hidden; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; }
  .sel { position: absolute; left: 4px; right: 4px; top: 50%; height: 36px; margin-top: -18px; border-radius: 6px; background: rgba(14,165,233,.08); border: 1px solid #38bdf8; pointer-events: none; z-index: 5; }
  .col { padding-top: 6px; cursor: grab; touch-action: none; user-select: none; will-change: transform; }
  .col button { display: block; width: 100%; height: 36px; border: 0; background: none; font-size: 16px; color: #d4d4d4; cursor: pointer; }
  .col button.on { color: #171717; font-weight: 700; }
  .colon { font-size: 18px; font-weight: 700; color: #a3a3a3; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="row">
      <div class="wheel"><div class="sel"></div><div class="col" id="hours"></div></div>
      <span class="colon">:</span>
      <div class="wheel"><div class="sel"></div><div class="col" id="mins"></div></div>
    </div>
    <p id="note">已选 09:30 · 上下滑动滚轮，松手吸附</p>
  </div>
<script>
  var note = document.getElementById('note');
  var H = 36;
  function makeWheel(el, values, initial, onPick) {
    var value = initial, y = 0, sy = 0, by = 0, dragging = false;
    function render() {
      y = -values.indexOf(value) * H + 54;
      el.style.transform = 'translateY(' + y + 'px)';
      el.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', values[i] === value); });
    }
    values.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = String(v).padStart(2, '0');
      b.addEventListener('click', function () { value = v; el.style.transition = ''; render(); onPick(); });
      el.appendChild(b);
    });
    el.addEventListener('pointerdown', function (e) {
      sy = e.clientY; by = y; dragging = true;
      el.setPointerCapture(e.pointerId);
      el.style.transition = 'none';
    });
    el.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var ny = by + (e.clientY - sy);
      var min = -(values.length - 1) * H + 54, max = 54;
      var over = 0;
      if (ny < min) over = (ny - min) * 0.9;
      if (ny > max) over = (ny - max) * 0.9;
      y = ny - over;
      el.style.transform = 'translateY(' + y + 'px)';
    });
    el.addEventListener('pointerup', function () {
      dragging = false;
      el.style.transition = 'transform .25s cubic-bezier(.34,1.56,.64,1)';
      var idx = Math.min(values.length - 1, Math.max(0, values.indexOf(value) - Math.round((y - (-values.indexOf(value) * H + 54)) / H)));
      value = values[idx];
      render();
      onPick();
    });
    render();
    return { get: function () { return value; } };
  }
  var hours = makeWheel(document.getElementById('hours'), Array.from({ length: 24 }, function (_, i) { return i; }), 9, show);
  var mins = makeWheel(document.getElementById('mins'), [0, 15, 30, 45], 30, show);
  function show() {
    note.textContent = '已选 ' + String(hours.get()).padStart(2, '0') + ':' + String(mins.get()).padStart(2, '0') + ' · 上下滑动滚轮，松手吸附';
  }
  show();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-split-pane',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽分割面板',
    titleEn: 'Drag Split Pane',
    description: '拖动中间分隔条调整左右面板比例，20%–80% 夹紧，百分比实时显示。',
    demoComponent: DragSplitPane,
    promptZh:
      '按住左右面板之间的 8px 分隔条拖动：分隔条位置按指针在容器内的比例换算为左面板宽度，限制在 20%–80% 之间；拖动时分隔线高亮为 #38bdf8，光标为 col-resize；两侧面板内实时显示各自的百分比。',
    promptEn:
      'Drag the 8px divider between the left and right panes: the divider position converts to the left pane width as a percentage of the container, clamped to 20%–80%. While dragging, the divider highlights #38bdf8 and the cursor becomes col-resize; each pane shows its own percentage live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .split { display: flex; width: 320px; height: 160px; border: 1px solid #e5e5e5; border-radius: 16px; overflow: hidden; }
  .left { background: #e0f2fe; color: #0369a1; display: grid; place-items: center; font-size: 14px; font-weight: 600; }
  .right { flex: 1; background: #fef3c7; color: #92400e; display: grid; place-items: center; font-size: 14px; font-weight: 600; }
  .div { width: 8px; flex: 0 0 8px; background: #d4d4d4; cursor: col-resize; touch-action: none; }
  .div:hover { background: #38bdf8; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="split" id="split">
      <div class="left" id="left" style="width:50%">左 50%</div>
      <div class="div" id="div"></div>
      <div class="right" id="right">右 50%</div>
    </div>
    <p>拖动分隔条调整比例 · 左右各不小于 20%</p>
  </div>
<script>
  var split = document.getElementById('split');
  var left = document.getElementById('left');
  var right = document.getElementById('right');
  var div = document.getElementById('div');
  var dragging = false;
  function setPct(p) {
    left.style.width = p + '%';
    left.textContent = '左 ' + p + '%';
    right.textContent = '右 ' + (100 - p) + '%';
  }
  div.addEventListener('pointerdown', function (e) {
    dragging = true;
    div.setPointerCapture(e.pointerId);
  });
  div.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var r = split.getBoundingClientRect();
    var p = Math.min(80, Math.max(20, Math.round((e.clientX - r.left) / r.width * 100)));
    setPct(p);
  });
  div.addEventListener('pointerup', function () { dragging = false; });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-puzzle',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽拼图',
    titleEn: 'Drag Puzzle',
    description: '把 4 块色块拖到对应虚线格，40px 内吸附锁定，拼好计数实时更新。',
    demoComponent: DragPuzzle,
    promptZh:
      '拖动 4 块色块到左侧 2×2 的虚线目标格：拖动时色块放大到 1.1 并置顶；松手时若色块中心与目标格中心距离 < 40px，以 spring(stiffness:400, damping:28) 吸附锁定到格内并变淡描边，否则停在松手位置；上方实时显示“已拼好 × / 4”。',
    promptEn:
      'Drag four colored tiles into the 2×2 dashed target grid on the left: while dragging a tile scales to 1.1 and moves to the top layer. On release, if the tile center is within 40px of its target cell center it snaps in via spring(stiffness:400, damping:28), locks and fades with a white ring; otherwise it stays where dropped. The line above shows "Completed × / 4" live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .board { position: relative; width: 320px; height: 288px; background: #e5e5e5; border: 1px solid #e5e5e5; border-radius: 16px; }
  .slot { position: absolute; width: 80px; height: 80px; border: 2px dashed #a3a3a3; border-radius: 8px; display: grid; place-items: center; color: #a3a3a3; font-size: 12px; }
  .tile { position: absolute; width: 80px; height: 80px; border-radius: 8px; color: #fff; display: grid; place-items: center; font-size: 18px; font-weight: 700; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 4px 12px rgba(0,0,0,.25); transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .tile.locked { opacity: .9; outline: 2px solid #fff; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="board" id="board"></div>
    <p id="note">已拼好 0 / 4 · 拖到对应虚线格 40px 内吸附锁定</p>
  </div>
<script>
  var board = document.getElementById('board');
  var note = document.getElementById('note');
  var pieces = [
    { label: 'A', color: '#0ea5e9', slot: { x: 16, y: 16 }, start: { x: 216, y: 16 } },
    { label: 'B', color: '#f43f5e', slot: { x: 112, y: 16 }, start: { x: 216, y: 112 } },
    { label: 'C', color: '#f59e0b', slot: { x: 16, y: 112 }, start: { x: 16, y: 208 } },
    { label: 'D', color: '#10b981', slot: { x: 112, y: 112 }, start: { x: 112, y: 208 } }
  ];
  var done = 0;
  pieces.forEach(function (p) {
    var slot = document.createElement('div');
    slot.className = 'slot';
    slot.style.left = p.slot.x + 'px';
    slot.style.top = p.slot.y + 'px';
    slot.textContent = p.label;
    board.appendChild(slot);
    var tile = document.createElement('div');
    tile.className = 'tile';
    tile.textContent = p.label;
    tile.style.background = p.color;
    var x = p.start.x, y = p.start.y, sx = 0, sy = 0, dragging = false, locked = false;
    function render() { tile.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
    tile.style.left = '0';
    tile.style.top = '0';
    tile.addEventListener('pointerdown', function (e) {
      if (locked) return;
      sx = e.clientX; sy = e.clientY; dragging = true;
      tile.setPointerCapture(e.pointerId);
      tile.style.transition = 'none';
      tile.style.zIndex = '10';
      tile.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(1.1)';
    });
    tile.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      x += e.clientX - sx;
      y += e.clientY - sy;
      sx = e.clientX; sy = e.clientY;
      tile.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(1.1)';
    });
    tile.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false;
      tile.style.transition = '';
      tile.style.zIndex = '';
      if (Math.hypot(x - p.slot.x, y - p.slot.y) < 40) {
        x = p.slot.x; y = p.slot.y;
        locked = true;
        tile.classList.add('locked');
        done++;
        note.textContent = '已拼好 ' + done + ' / 4 · 拖到对应虚线格 40px 内吸附锁定';
      }
      render();
    });
    board.appendChild(tile);
    render();
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-between-lists',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽跨列表移动',
    titleEn: 'Drag Between Lists',
    description: '把任务卡片拖到另一列松手归属，未跨列则弹簧弹回原位。',
    demoComponent: DragBetweenLists,
    promptZh:
      '拖动任务卡片：卡片放大到 1.06 并带阴影置顶跟随手指；松手时按指针位置判断归属列，落在目标列内则移入该列并更新两列计数，落在列外则以 spring(stiffness:400, damping:28) 弹回原位；空列显示“拖任务到这里”。',
    promptEn:
      'Drag a task card: it scales to 1.06 with a shadow and follows the finger on top. On release, the pointer position decides which column owns it — dropping inside the target column moves it there and updates both column counts, while dropping outside springs it back via spring(stiffness:400, damping:28). An empty column shows "Drag tasks here".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 12px; align-items: flex-start; }
  .col { width: 144px; min-height: 160px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; padding: 8px; }
  .col h3 { margin: 4px 8px 8px; font-size: 12px; color: #737373; }
  .card { background: #f5f5f5; border-radius: 8px; padding: 8px 12px; font-size: 12px; font-weight: 500; margin-bottom: 6px; cursor: grab; touch-action: none; user-select: none; transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease; }
  .card.drag { transform: scale(1.06); box-shadow: 0 12px 24px rgba(0,0,0,.18); z-index: 20; position: relative; }
  .empty { text-align: center; color: #d4d4d4; font-size: 11px; padding: 8px; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="row">
      <div class="col" id="todo"><h3>待办 · 3</h3></div>
      <div class="col" id="done"><h3>已完成 · 1</h3></div>
    </div>
    <p>拖动任务卡片到另一列松手 · 未跨列则弹回原位</p>
  </div>
<script>
  var todo = document.getElementById('todo');
  var done = document.getElementById('done');
  var data = { todo: ['写需求文档', '画原型图', '评审设计稿'], done: ['搭建脚手架'] };
  function render() {
    [todo, done].forEach(function (col) {
      col.querySelectorAll('.card, .empty').forEach(function (n) { n.remove(); });
    });
    function fill(col, key) {
      col.querySelector('h3').textContent = (key === 'todo' ? '待办' : '已完成') + ' · ' + data[key].length;
      if (data[key].length === 0) {
        var e = document.createElement('div');
        e.className = 'empty';
        e.textContent = '拖任务到这里';
        col.appendChild(e);
      }
      data[key].forEach(function (label) {
        var c = document.createElement('div');
        c.className = 'card';
        c.textContent = label;
        attach(c, key, label);
        col.appendChild(c);
      });
    }
    fill(todo, 'todo');
    fill(done, 'done');
  }
  function attach(card, from, label) {
    var dragging = false, ox = 0, oy = 0;
    card.addEventListener('pointerdown', function (e) {
      dragging = true;
      card.setPointerCapture(e.pointerId);
      card.classList.add('drag');
      var r = card.getBoundingClientRect();
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
      card.style.position = 'fixed';
      card.style.width = r.width + 'px';
      card.style.left = (e.clientX - ox) + 'px';
      card.style.top = (e.clientY - oy) + 'px';
      card.style.margin = '0';
    });
    card.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      card.style.left = (e.clientX - ox) + 'px';
      card.style.top = (e.clientY - oy) + 'px';
    });
    card.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      var to = null;
      [todo, done].forEach(function (col) {
        var r = col.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          to = col === todo ? 'todo' : 'done';
        }
      });
      if (to && to !== from) {
        data[from] = data[from].filter(function (t) { return t !== label; });
        data[to].push(label);
      }
      render();
    });
  }
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-to-trash',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽到回收站',
    titleEn: 'Drag to Trash',
    description: '把文件拖进回收站区域松手删除，悬停时回收站放大 1.12 变红。',
    demoComponent: DragToTrash,
    promptZh:
      '拖动文件卡片：卡片放大到 1.05 并带阴影置顶；拖到回收站区域上方时，回收站以 spring(stiffness:400, damping:24) 放大到 1.12 并变为红色、显示“松手删除”；松手时若指针在回收站内，该文件以 180ms 淡出缩小并移除，否则弹簧弹回原位。',
    promptEn:
      'Drag a file card: it scales to 1.05 with a shadow on top. When dragged over the trash zone, the trash scales to 1.12 via spring(stiffness:400, damping:24), turns red and shows "Release to delete". On release inside the trash, the file fades and shrinks away over 180ms; otherwise it springs back to place.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 300px; }
  .file { display: flex; align-items: center; background: #fff; border: 1px solid #e5e5e5; border-radius: 12px; padding: 12px 16px; font-size: 14px; margin-bottom: 8px; cursor: grab; touch-action: none; user-select: none; transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease, opacity .18s ease; }
  .file.drag { transform: scale(1.05); box-shadow: 0 12px 24px rgba(0,0,0,.18); z-index: 20; position: relative; }
  .trash { display: grid; place-items: center; height: 64px; border-radius: 16px; background: #f5f5f5; border: 1px solid #e5e5e5; color: #737373; font-size: 14px; font-weight: 600; transition: all .2s ease; }
  .trash.hot { transform: scale(1.12); background: #f43f5e; color: #fff; border-color: #f43f5e; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="file">▣ 旧截图.png</div>
    <div class="file">▣ 草稿.docx</div>
    <div class="file">▣ 临时笔记.txt</div>
    <div class="trash" id="trash">⌫ 拖文件到这里删除</div>
    <p>拖动文件到回收站松手删除 · 未拖到则弹回</p>
  </div>
<script>
  var trash = document.getElementById('trash');
  function overTrash(x, y) {
    var r = trash.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  }
  document.querySelectorAll('.file').forEach(function (file) {
    var dragging = false, ox = 0, oy = 0;
    file.addEventListener('pointerdown', function (e) {
      dragging = true;
      file.setPointerCapture(e.pointerId);
      file.classList.add('drag');
      var r = file.getBoundingClientRect();
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
      file.style.position = 'fixed';
      file.style.width = r.width + 'px';
      file.style.left = (e.clientX - ox) + 'px';
      file.style.top = (e.clientY - oy) + 'px';
      file.style.margin = '0';
    });
    file.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      file.style.left = (e.clientX - ox) + 'px';
      file.style.top = (e.clientY - oy) + 'px';
      var hot = overTrash(e.clientX, e.clientY);
      trash.classList.toggle('hot', hot);
      trash.textContent = hot ? '松手删除' : '⌫ 拖文件到这里删除';
    });
    file.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      trash.classList.remove('hot');
      trash.textContent = '⌫ 拖文件到这里删除';
      if (overTrash(e.clientX, e.clientY)) {
        file.style.opacity = '0';
        file.style.transform = 'scale(0.8)';
        setTimeout(function () { file.remove(); }, 180);
      } else {
        file.style.position = '';
        file.style.left = '';
        file.style.top = '';
        file.style.width = '';
        file.classList.remove('drag');
      }
    });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-month-calendar',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换月份',
    titleEn: 'Swipe Month Calendar',
    description: '横滑切换日历月份，超过 60px 切换，新月从 120px 外弹簧滑入。',
    demoComponent: SwipeMonthCalendar,
    promptZh:
      '横向拖动日历，月份格跟随手指移动；松手时若 |x| ≥ 60px 切换到相邻月份，旧月以 spring(stiffness:320, damping:30) 向反方向滑出 120px 并淡出，新月从同方向 120px 外滑入并淡入，全程约 250ms；点击左右箭头也可切换，8 号始终标出。',
    promptEn:
      'Drag the calendar horizontally; the month grid follows the finger. On release, if |x| ≥ 60px it switches to the adjacent month: the old month slides out 120px in the opposite direction and fades via spring(stiffness:320, damping:30), while the new month slides in from 120px away and fades in, taking about 250ms. The arrows also switch months, and the 8th is always highlighted.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .cal { width: 320px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; padding: 12px; }
  .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  .head b { font-size: 14px; }
  .head button { width: 28px; height: 28px; border: 0; border-radius: 50%; background: #f5f5f5; font-size: 14px; cursor: pointer; }
  .week { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-size: 10px; color: #a3a3a3; margin-bottom: 4px; }
  .grid { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; cursor: grab; touch-action: pan-y; user-select: none; transition: transform .25s cubic-bezier(.34,1.56,.64,1), opacity .25s ease; }
  .grid span { height: 32px; display: grid; place-items: center; border-radius: 50%; font-size: 12px; color: #525252; }
  .grid span.today { background: #171717; color: #fff; font-weight: 700; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="cal">
      <div class="head">
        <button type="button" id="prev">‹</button>
        <b id="title">2026 年 12 月</b>
        <button type="button" id="next">›</button>
      </div>
      <div class="week"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
      <div class="grid" id="grid"></div>
    </div>
    <p>横滑切换月份 · 8 号已标出 · 也可点箭头切换</p>
  </div>
<script>
  var grid = document.getElementById('grid');
  var title = document.getElementById('title');
  var date = new Date(2026, 11, 1);
  var sx = 0, dx = 0, dragging = false;
  function render(dir) {
    var y = date.getFullYear(), m = date.getMonth();
    title.textContent = y + ' 年 ' + (m + 1) + ' 月';
    var first = new Date(y, m, 1).getDay();
    var days = new Date(y, m + 1, 0).getDate();
    grid.style.transition = 'none';
    grid.style.transform = 'translateX(' + (dir >= 0 ? 120 : -120) + 'px)';
    grid.style.opacity = '0';
    grid.innerHTML = '';
    for (var i = 0; i < first; i++) grid.appendChild(document.createElement('span'));
    for (var d = 1; d <= days; d++) {
      var s = document.createElement('span');
      s.textContent = String(d);
      if (d === 8) s.className = 'today';
      grid.appendChild(s);
    }
    requestAnimationFrame(function () {
      grid.style.transition = '';
      grid.style.transform = 'translateX(0)';
      grid.style.opacity = '1';
    });
  }
  function go(delta) {
    date = new Date(date.getFullYear(), date.getMonth() + delta, 1);
    render(delta);
  }
  document.getElementById('prev').addEventListener('click', function () { go(-1); });
  document.getElementById('next').addEventListener('click', function () { go(1); });
  grid.addEventListener('pointerdown', function (e) {
    sx = e.clientX; dragging = true;
    grid.setPointerCapture(e.pointerId);
    grid.style.transition = 'none';
  });
  grid.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - sx;
    grid.style.transform = 'translateX(' + dx * 0.7 + 'px)';
  });
  grid.addEventListener('pointerup', function () {
    dragging = false;
    grid.style.transition = '';
    grid.style.transform = 'translateX(0)';
    if (dx < -60) go(1);
    else if (dx > 60) go(-1);
    dx = 0;
  });
  render(0);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-magnetic-snap',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽磁吸吸附',
    titleEn: 'Drag Magnetic Snap',
    description: '拖动圆点靠近四角锚点 60px 内，松手弹簧吸附到锚点中心。',
    demoComponent: DragMagneticSnap,
    promptZh:
      '在面板内拖动圆点：圆点跟随手指，拖动时放大到 1.15；松手时若圆点中心与任一锚点中心距离 < 60px，以 spring(stiffness:450, damping:26) 吸附到该锚点中心并高亮锚点，显示“已吸附到「×」锚点”；否则停在松手位置。',
    promptEn:
      'Drag a dot inside a panel: it follows the finger and scales to 1.15 while dragging. On release, if the dot center is within 60px of any anchor center it snaps to that anchor via spring(stiffness:450, damping:26), highlights the anchor and shows "Snapped to the × anchor"; otherwise it stays where dropped.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .board { position: relative; width: 288px; height: 176px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; }
  .anchor { position: absolute; width: 40px; height: 40px; margin: -20px 0 0 -20px; display: grid; place-items: center; }
  .anchor i { display: block; width: 16px; height: 16px; border-radius: 50%; border: 2px solid #d4d4d4; background: #f5f5f5; font-style: normal; transition: all .2s ease; }
  .anchor.hit i { border-color: #0ea5e9; background: #bae6fd; }
  .dot { position: absolute; left: 0; top: 0; width: 40px; height: 40px; border-radius: 50%; background: #0ea5e9; color: #fff; display: grid; place-items: center; font-size: 12px; font-weight: 700; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 4px 12px rgba(14,165,233,.4); transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="board" id="board">
      <span class="anchor" data-label="左上" style="left:24px; top:24px"><i></i></span>
      <span class="anchor" data-label="右上" style="left:264px; top:24px"><i></i></span>
      <span class="anchor" data-label="左下" style="left:24px; top:152px"><i></i></span>
      <span class="anchor" data-label="右下" style="left:264px; top:152px"><i></i></span>
      <div class="dot" id="dot">磁</div>
    </div>
    <p id="note">拖动圆点靠近锚点 60px 内松手吸附</p>
  </div>
<script>
  var board = document.getElementById('board');
  var dot = document.getElementById('dot');
  var note = document.getElementById('note');
  var anchors = Array.prototype.slice.call(document.querySelectorAll('.anchor')).map(function (a) {
    return { el: a, label: a.getAttribute('data-label'), x: parseInt(a.style.left, 10), y: parseInt(a.style.top, 10) };
  });
  var pos = { x: 124, y: 68 };
  var sx = 0, sy = 0, dragging = false;
  function render() {
    dot.style.transform = 'translate(' + pos.x + 'px,' + pos.y + 'px)';
  }
  dot.addEventListener('pointerdown', function (e) {
    sx = e.clientX; sy = e.clientY; dragging = true;
    dot.setPointerCapture(e.pointerId);
    dot.style.transition = 'none';
    dot.style.transform = 'translate(' + pos.x + 'px,' + pos.y + 'px) scale(1.15)';
  });
  dot.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var nx = Math.min(248, Math.max(0, pos.x + (e.clientX - sx)));
    var ny = Math.min(136, Math.max(0, pos.y + (e.clientY - sy)));
    dot.style.transform = 'translate(' + nx + 'px,' + ny + 'px) scale(1.15)';
    dot.dataset.nx = String(nx);
    dot.dataset.ny = String(ny);
  });
  dot.addEventListener('pointerup', function () {
    if (!dragging) return;
    dragging = false;
    dot.style.transition = '';
    var nx = Number(dot.dataset.nx || pos.x);
    var ny = Number(dot.dataset.ny || pos.y);
    var near = null;
    anchors.forEach(function (a) {
      if (Math.hypot(nx + 20 - a.x, ny + 20 - a.y) < 60) near = a;
    });
    anchors.forEach(function (a) { a.el.classList.toggle('hit', a === near); });
    if (near) {
      pos = { x: near.x - 20, y: near.y - 20 };
      note.textContent = '已吸附到「' + near.label + '」锚点';
    } else {
      pos = { x: nx, y: ny };
      note.textContent = '拖动圆点靠近锚点 60px 内松手吸附';
    }
    render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pull-up-panel',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '上滑展开面板',
    titleEn: 'Pull Up Panel',
    description: '拖动底部面板把手，在 64 / 180 / 320 三档高度间吸附，快速上甩跳档。',
    demoComponent: PullUpPanel,
    promptZh:
      '拖动底部面板的把手上下滑动：松手时吸附到最近的档位（64 / 180 / 320px），以 spring(stiffness:350, damping:30) 平滑过渡；快速上甩（速度 < -500px/s）直接跳一档，快速下甩跳回一档；点击三档按钮也可直接切换，当前档位实时显示。',
    promptEn:
      'Drag the bottom panel by its handle: on release it snaps to the nearest stop (64 / 180 / 320px) via spring(stiffness:350, damping:30). A fast upward flick (velocity < -500px/s) jumps one stop up, a fast downward flick jumps one down; the three stop buttons also switch directly, and the current stop is shown live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 320px; height: 288px; background: #e5e5e5; border: 1px solid #e5e5e5; border-radius: 16px; overflow: hidden; }
  .bg { position: absolute; inset: 0; display: grid; place-items: center; color: #a3a3a3; font-size: 12px; }
  .panel { position: absolute; left: 0; right: 0; top: 0; height: 320px; background: #fff; border-radius: 16px 16px 0 0; padding: 12px 16px; box-shadow: 0 -8px 24px rgba(0,0,0,.15); cursor: grab; touch-action: none; user-select: none; transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  .bar { width: 40px; height: 6px; border-radius: 999px; background: #d4d4d4; margin: 0 auto 12px; }
  .panel b { font-size: 14px; }
  .panel p { color: #737373; font-size: 12px; line-height: 1.6; margin: 4px 0 0; }
  .stops { display: flex; gap: 8px; margin-top: 12px; }
  .stops button { border: 0; border-radius: 999px; background: #f5f5f5; padding: 4px 12px; font-size: 12px; cursor: pointer; }
  .stops button.on { background: #171717; color: #fff; }
  p.note { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stage">
      <span class="bg">页面内容区</span>
      <div class="panel" id="panel">
        <div class="bar"></div>
        <b id="title">底部面板 · 收起</b>
        <p>拖动把手上下滑动，松手吸附到最近的档位；快速上甩直接跳一档。</p>
        <div class="stops" id="stops">
          <button type="button" class="on">收起</button>
          <button type="button">半开</button>
          <button type="button">全开</button>
        </div>
      </div>
    </div>
    <p class="note">三档高度 64 / 180 / 320px · 松手吸附最近档</p>
  </div>
<script>
  var panel = document.getElementById('panel');
  var title = document.getElementById('title');
  var stops = document.querySelectorAll('#stops button');
  var STOPS = [64, 180, 320];
  var LABELS = ['收起', '半开', '全开'];
  var stop = 0;
  function render() {
    panel.style.transform = 'translateY(' + (288 - STOPS[stop]) + 'px)';
    title.textContent = '底部面板 · ' + LABELS[stop];
    stops.forEach(function (b, i) { b.classList.toggle('on', i === stop); });
  }
  var sy = 0, dy = 0, dragging = false, lt = 0, ly = 0, v = 0;
  panel.addEventListener('pointerdown', function (e) {
    sy = e.clientY; ly = e.clientY; lt = performance.now(); dragging = true;
    panel.setPointerCapture(e.pointerId);
    panel.style.transition = 'none';
  });
  panel.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    v = (e.clientY - ly) / Math.max(1, now - lt) * 1000;
    ly = e.clientY; lt = now;
    dy = e.clientY - sy;
    panel.style.transform = 'translateY(' + (288 - STOPS[stop] + dy) + 'px)';
  });
  panel.addEventListener('pointerup', function () {
    dragging = false;
    panel.style.transition = '';
    var current = STOPS[stop] - dy;
    var best = 0;
    STOPS.forEach(function (s, i) {
      if (Math.abs(s - current) < Math.abs(STOPS[best] - current)) best = i;
    });
    if (v < -500 && stop < 2) best = stop + 1;
    if (v > 500 && stop > 0) best = stop - 1;
    stop = best;
    dy = 0;
    render();
  });
  stops.forEach(function (b, i) { b.addEventListener('click', function () { stop = i; render(); }); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flick-spin-wheel',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '甩动转盘',
    titleEn: 'Flick Spin Wheel',
    description: '横向拖动转盘后松手，惯性转动 0.9s 并吸附到最近扇区，显示结果。',
    demoComponent: FlickSpinWheel,
    promptZh:
      '横向拖动转盘：拖动 1px 旋转 0.8°；松手时按抬手速度计算惯性目标角度（速度 × 0.45），在 0.9s 内以 cubic-bezier(0.15, 0.85, 0.35, 1) 减速转动，并吸附到最近的 45° 扇区；停稳后顶部指针指示的扇区即为结果并实时显示。',
    promptEn:
      'Drag the wheel horizontally: 1px of drag rotates it 0.8°. On release, the inertia target angle is computed from the lift-off velocity (velocity × 0.45); the wheel decelerates over 0.9s with cubic-bezier(0.15, 0.85, 0.35, 1) and snaps to the nearest 45° segment. The segment under the top pointer is the result and is shown live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 176px; height: 176px; }
  .ptr { position: absolute; left: 50%; top: -6px; transform: translateX(-50%); font-size: 18px; color: #171717; z-index: 10; }
  .wheel { width: 176px; height: 176px; border-radius: 50%; overflow: hidden; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 8px 24px rgba(0,0,0,.2); border: 4px solid #fff; }
  .hub { position: absolute; left: 50%; top: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 10px; font-weight: 700; color: #525252; box-shadow: 0 2px 8px rgba(0,0,0,.2); pointer-events: none; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="wrap">
      <span class="ptr">▼</span>
      <div class="wheel" id="wheel"></div>
      <div class="hub">转盘</div>
    </div>
    <p id="note">横向拖动转盘后松手，惯性转动并停在扇区</p>
  </div>
<script>
  var wheel = document.getElementById('wheel');
  var note = document.getElementById('note');
  var segs = ['谢谢参与', '一等奖', '二等奖', '三等奖', '谢谢参与', '幸运奖', '二等奖', '三等奖'];
  var colors = ['#f59e0b', '#f43f5e', '#8b5cf6', '#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6', '#0ea5e9'];
  var bg = 'conic-gradient(';
  colors.forEach(function (c, i) { bg += c + ' ' + i * 45 + 'deg ' + (i + 1) * 45 + 'deg' + (i < 7 ? ', ' : ''); });
  bg += ')';
  wheel.style.background = bg;
  var angle = 0, lx = 0, dragging = false, lt = 0, lv = 0, spinning = false;
  function render() { wheel.style.transform = 'rotate(' + angle + 'deg)'; }
  wheel.addEventListener('pointerdown', function (e) {
    if (spinning) return;
    lx = e.clientX; dragging = true;
    wheel.setPointerCapture(e.pointerId);
  });
  wheel.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    lv = (e.clientX - lx) / Math.max(1, now - lt) * 1000;
    lt = now;
    angle += (e.clientX - lx) * 0.8;
    lx = e.clientX;
    render();
  });
  wheel.addEventListener('pointerup', function () {
    if (!dragging) return;
    dragging = false;
    spinning = true;
    note.textContent = '转动中…';
    var target = angle + lv * 0.45;
    var snapped = Math.round(target / 45) * 45;
    var from = angle, start = performance.now();
    function frame(t) {
      var p = Math.min(1, (t - start) / 900);
      var e = 1 - Math.pow(1 - p, 3);
      angle = from + (snapped - from) * e;
      render();
      if (p < 1) requestAnimationFrame(frame);
      else {
        spinning = false;
        var idx = ((Math.round(snapped / 45) % 8) + 8) % 8;
        note.textContent = '结果：' + segs[(8 - idx) % 8];
      }
    }
    requestAnimationFrame(frame);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-multi-select',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽框选',
    titleEn: 'Drag Multi Select',
    description: '拖出矩形选框，框住的格子全部选中，数量与序号实时显示。',
    demoComponent: DragMultiSelect,
    promptZh:
      '在 4×4 格子区按住拖动拉出矩形选框：选框边框为 #0ea5e9、填充为 15% 透明度的蓝色；拖动中实时计算每个格子中心是否落在框内，框住的格子立即变蓝选中；松手后选框消失、选中态保留，下方实时显示已选数量与序号。',
    promptEn:
      'Press and drag inside a 4×4 grid to draw a selection rectangle: its border is #0ea5e9 with a 15% blue fill. While dragging, each cell center is tested against the rectangle live and enclosed cells turn blue immediately; on release the rectangle disappears, the selection stays, and the count and indices are shown live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .grid { position: relative; display: grid; grid-template-columns: repeat(4, 56px); grid-template-rows: repeat(4, 56px); background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; cursor: crosshair; touch-action: none; user-select: none; }
  .cell { display: grid; place-items: center; }
  .cell i { width: 48px; height: 48px; border-radius: 12px; background: #f5f5f5; color: #737373; display: grid; place-items: center; font-style: normal; font-size: 14px; font-weight: 700; transition: background .12s ease, color .12s ease; }
  .cell.on i { background: #0ea5e9; color: #fff; }
  .rect { position: absolute; border: 2px solid #0ea5e9; background: rgba(14,165,233,.15); border-radius: 6px; pointer-events: none; display: none; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="grid" id="grid"><div class="rect" id="rect"></div></div>
    <p id="note">已选 0 个 · 拖出矩形框选</p>
  </div>
<script>
  var grid = document.getElementById('grid');
  var rect = document.getElementById('rect');
  var note = document.getElementById('note');
  var cells = [];
  for (var i = 0; i < 16; i++) {
    var c = document.createElement('div');
    c.className = 'cell';
    c.innerHTML = '<i>' + (i + 1) + '</i>';
    grid.appendChild(c);
    cells.push(c);
  }
  var start = { x: 0, y: 0 }, dragging = false;
  function local(e) {
    var r = grid.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  grid.addEventListener('pointerdown', function (e) {
    dragging = true;
    grid.setPointerCapture(e.pointerId);
    start = local(e);
    rect.style.display = 'block';
  });
  grid.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var p = local(e);
    var x = Math.min(start.x, p.x), y = Math.min(start.y, p.y);
    var w = Math.abs(p.x - start.x), h = Math.abs(p.y - start.y);
    rect.style.left = x + 'px';
    rect.style.top = y + 'px';
    rect.style.width = w + 'px';
    rect.style.height = h + 'px';
    var sel = [];
    cells.forEach(function (c, i) {
      var cx = (i % 4) * 56 + 28, cy = Math.floor(i / 4) * 56 + 28;
      var hit = cx >= x && cx <= x + w && cy >= y && cy <= y + h;
      c.classList.toggle('on', hit);
      if (hit) sel.push(i + 1);
    });
    note.textContent = '已选 ' + sel.length + ' 个' + (sel.length ? '：' + sel.join('、') : '') + ' · 拖出矩形框选';
  });
  grid.addEventListener('pointerup', function () {
    dragging = false;
    rect.style.display = 'none';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-to-confirm',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动确认支付',
    titleEn: 'Swipe to Confirm',
    description: '把滑块拖到最右端确认支付，进度条跟随填充，未到端点松手弹回防误触。',
    demoComponent: SwipeToConfirm,
    promptZh:
      '横向拖动确认滑块：滑块跟随手指并放大到 1.08，底部进度条按位移比例填充；松手时若位移 > 230px（总行程 272px），滑块以 spring(stiffness:400, damping:32) 滑到最右端，轨道变为绿色并显示“✓ 已确认支付”，可点击“重新发起”复位；未到端点松手则弹回起点，防止误触。',
    promptEn:
      'Drag the confirm knob horizontally: it follows the finger, scales to 1.08, and a progress bar fills in proportion to the displacement. On release, if it moved more than 230px (of a 272px track), the knob springs to the far end via spring(stiffness:400, damping:32), the track turns green and shows "✓ Payment confirmed", with a "Restart" button to reset; otherwise it springs back to the start to prevent accidental confirmation.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 320px; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; padding: 16px; }
  .card b { font-size: 14px; }
  .card span.sub { display: block; color: #a3a3a3; font-size: 12px; margin-top: 2px; }
  .track { position: relative; height: 48px; border-radius: 999px; background: #e5e5e5; overflow: hidden; margin-top: 12px; transition: background .2s ease; }
  .track.on { background: #10b981; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; background: rgba(16,185,129,.35); width: 0; }
  .track em { position: absolute; inset: 0; display: grid; place-items: center; color: #737373; font-size: 12px; font-weight: 600; font-style: normal; }
  .knob { position: absolute; left: 4px; top: 4px; width: 40px; height: 40px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 16px; color: #525252; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 2px 8px rgba(0,0,0,.25); transition: transform .25s cubic-bezier(.34,1.56,.64,1); z-index: 5; }
  .reset { display: block; margin: 12px auto 0; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 6px 16px; font-size: 12px; cursor: pointer; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card">
      <b>确认支付 ¥128.00</b>
      <span class="sub">滑动到最右端完成确认</span>
      <div class="track" id="track">
        <div class="fill" id="fill"></div>
        <em id="label">滑动确认</em>
        <div class="knob" id="knob">→</div>
      </div>
    </div>
    <button type="button" class="reset" id="reset" hidden>重新发起</button>
    <p>未滑到端点松手弹回 · 防止误触确认</p>
  </div>
<script>
  var track = document.getElementById('track');
  var knob = document.getElementById('knob');
  var fill = document.getElementById('fill');
  var label = document.getElementById('label');
  var reset = document.getElementById('reset');
  var sx = 0, dx = 0, dragging = false;
  knob.addEventListener('pointerdown', function (e) {
    sx = e.clientX; dragging = true;
    knob.setPointerCapture(e.pointerId);
    knob.style.transition = 'none';
  });
  knob.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = Math.max(0, Math.min(272, e.clientX - sx));
    knob.style.transform = 'translateX(' + dx + 'px) scale(1.08)';
    fill.style.width = (dx / 272 * 100) + '%';
  });
  knob.addEventListener('pointerup', function () {
    dragging = false;
    knob.style.transition = '';
    if (dx > 230) {
      knob.style.transform = 'translateX(272px)';
      fill.style.width = '100%';
      track.classList.add('on');
      label.textContent = '✓ 已确认支付';
      reset.hidden = false;
    } else {
      knob.style.transform = 'translateX(0)';
      fill.style.width = '0%';
    }
    dx = 0;
  });
  reset.addEventListener('click', function () {
    knob.style.transform = 'translateX(0)';
    fill.style.width = '0%';
    track.classList.remove('on');
    label.textContent = '滑动确认';
    reset.hidden = true;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-ruler',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽标尺选值',
    titleEn: 'Drag Ruler',
    description: '横向拖动标尺选体重，40–120kg，中央红针指示，松手吸附整数。',
    demoComponent: DragRuler,
    promptZh:
      '横向拖动 40–120kg 的标尺：每 1kg 占 8px，每 10kg 为长刻度并标注数字；中央红色指针固定不动，标尺在其下滑动；拖动超出边界时用 dragElastic 0.08 产生阻尼；松手时四舍五入吸附到最近整数，并以 spring(stiffness:350, damping:30) 滑动到位，顶部实时显示当前公斤数。',
    promptEn:
      'Drag a 40–120kg ruler horizontally: each kilogram spans 8px, with long ticks and labels every 10kg. A red pointer stays fixed in the center while the ruler slides beneath it. Dragging past the edges applies dragElastic 0.08 damping. On release it rounds to the nearest integer and slides into place via spring(stiffness:350, damping:30); the current weight is shown live above.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .val { text-align: center; font-size: 28px; font-weight: 700; }
  .val span { font-size: 14px; color: #a3a3a3; font-weight: 400; margin-left: 4px; }
  .ruler { position: relative; width: 320px; height: 80px; overflow: hidden; background: #fff; border: 1px solid #e5e5e5; border-radius: 16px; margin-top: 12px; cursor: grab; touch-action: none; user-select: none; }
  .ptr { position: absolute; left: 50%; top: 0; width: 2px; height: 100%; background: #f43f5e; z-index: 5; }
  .ptr::before { content: ''; position: absolute; left: -5px; top: 0; border: 6px solid transparent; border-top: 8px solid #f43f5e; }
  .strip { position: absolute; top: 0; bottom: 0; left: 50%; display: flex; will-change: transform; }
  .tick { position: relative; flex: 0 0 8px; }
  .tick i { position: absolute; left: 50%; bottom: 0; width: 1px; height: 16px; background: #d4d4d4; }
  .tick.big i { height: 32px; background: #a3a3a3; }
  .tick b { position: absolute; left: 50%; bottom: 36px; transform: translateX(-50%); font-size: 10px; color: #a3a3a3; font-weight: 400; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="val"><span id="num">72</span><span>kg</span></div>
    <div class="ruler" id="ruler">
      <div class="ptr"></div>
      <div class="strip" id="strip"></div>
    </div>
    <p>拖动标尺选体重 · 40–120kg · 松手吸附到整数</p>
  </div>
<script>
  var strip = document.getElementById('strip');
  var ruler = document.getElementById('ruler');
  var num = document.getElementById('num');
  var MIN = 40, MAX = 120, PX = 8;
  var value = 72, x = 0, sx = 0, bx = 0, dragging = false;
  for (var v = MIN; v <= MAX; v++) {
    var t = document.createElement('div');
    t.className = 'tick' + (v % 10 === 0 ? ' big' : '');
    t.innerHTML = '<i></i>' + (v % 10 === 0 ? '<b>' + v + '</b>' : '');
    strip.appendChild(t);
  }
  function render() {
    x = -(value - MIN) * PX;
    strip.style.transform = 'translateX(' + x + 'px)';
    num.textContent = String(value);
  }
  ruler.addEventListener('pointerdown', function (e) {
    sx = e.clientX; bx = x; dragging = true;
    ruler.setPointerCapture(e.pointerId);
    strip.style.transition = 'none';
  });
  ruler.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var nx = bx + (e.clientX - sx);
    var over = 0;
    if (nx < -(MAX - MIN) * PX) over = (nx + (MAX - MIN) * PX) * 0.92;
    if (nx > 0) over = nx * 0.92;
    x = nx - over;
    strip.style.transform = 'translateX(' + x + 'px)';
  });
  ruler.addEventListener('pointerup', function () {
    dragging = false;
    strip.style.transition = 'transform .25s cubic-bezier(.34,1.56,.64,1)';
    value = Math.min(MAX, Math.max(MIN, Math.round(value - (x - (-(value - MIN) * PX)) / PX)));
    render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-drag-slider',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽弹性滑杆',
    titleEn: 'Elastic Drag Slider',
    description: '拖动滑块实时跟随手指，松手后按真实拖拽速度带入弹簧模拟，甩得越快超调越大。',
    demoComponent: ElasticDragSlider,
    promptZh:
      '拖动滑块时滑块 1:1 跟随手指，轨道填充同步变化；松手时把 pointermove 测得的末速度作为弹簧初速度，用 stiffness:220、damping:14 的弹簧模拟滑向目标值，速度越大超调幅度越大、回稳时间越长（约 400–700ms），轻推几乎不超调。',
    promptEn:
      'While dragging, the thumb follows the pointer 1:1 and the track fill updates in sync; on release, feed the last pointermove velocity into a spring (stiffness:220, damping:14) that settles toward the target value — a harder flick overshoots further and takes ~400–700ms to settle, a gentle nudge barely overshoots.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 280px; height: 48px; border-radius: 999px; background: #e5e5e5; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 45%; border-radius: 999px; background: #0ea5e9; }
  .thumb { position: absolute; left: 45%; top: 4px; width: 40px; height: 40px; margin-left: -20px; border-radius: 50%; background: #0284c7; color: #fff; display: grid; place-items: center; cursor: grab; touch-action: none; box-shadow: 0 4px 12px rgba(0,0,0,.25); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="thumb" id="thumb">≡</div></div>
    <p id="note">拖动滑块 · 甩动松手带惯性超调 · 当前 45%</p>
  </div>
<script>
  var track = document.getElementById('track');
  var thumb = document.getElementById('thumb');
  var fill = document.getElementById('fill');
  var note = document.getElementById('note');
  var value = 45, vel = 0, dragging = false, lastX = 0, lastT = 0, raf = 0;
  function render() {
    thumb.style.left = value + '%';
    fill.style.width = value + '%';
    note.textContent = '拖动滑块 · 甩动松手带惯性超调 · 当前 ' + Math.round(value) + '%';
  }
  function spring() {
    var target = Math.max(0, Math.min(100, value));
    var acc = -0.22 * (value - target) - 0.62 * vel;
    vel += acc; value += vel;
    render();
    if (Math.abs(vel) > 0.05 || Math.abs(value - target) > 0.05) raf = requestAnimationFrame(spring);
    else { value = target; vel = 0; render(); }
  }
  thumb.addEventListener('pointerdown', function (e) {
    dragging = true; cancelAnimationFrame(raf); vel = 0;
    lastX = e.clientX; lastT = performance.now();
    thumb.setPointerCapture(e.pointerId);
  });
  thumb.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var r = track.getBoundingClientRect();
    var now = performance.now();
    var nv = (e.clientX - lastX) / Math.max(1, now - lastT) * 16;
    vel = nv * 0.4;
    lastX = e.clientX; lastT = now;
    value = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
    render();
  });
  thumb.addEventListener('pointerup', function () {
    dragging = false;
    raf = requestAnimationFrame(spring);
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: 'https://webdevpuneet.com/ui-snippets/elastic-drag-slider/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slingshot-drag',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽弹弓发射',
    titleEn: 'Slingshot Drag',
    description: '向后拉动小球，橡皮筋虚线拉伸，松手按拉力弹簧发射，650ms 后回到原位。',
    demoComponent: SlingshotDrag,
    promptZh:
      '按住小球向后拖，橡皮筋虚线从中心锚点拉到小球，拉力随距离线性增大；松手时小球沿拉力反方向以 spring(stiffness:180, damping:12) 飞出，落点距离约为拉开距离的 1.6 倍，飞行 650ms 后小球淡回中心锚点；拉开不足 24px 松手直接回弹。',
    promptEn:
      'Pull the ball back from its anchor; a dashed elastic line stretches from the center to the ball and tension grows with distance. On release it launches opposite the pull with spring(stiffness:180, damping:12), landing ~1.6x the pulled distance, then returns to the anchor after 650ms; a pull under 24px just springs back.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: #e5e5e5; overflow: hidden; }
  .anchor { position: absolute; left: 50%; top: 50%; width: 12px; height: 12px; margin: -6px; border-radius: 50%; background: #a3a3a3; }
  .ball { position: absolute; left: 50%; top: 50%; width: 44px; height: 44px; margin: -22px; border-radius: 50%; background: #f43f5e; color: #fff; display: grid; place-items: center; cursor: grab; touch-action: none; box-shadow: 0 6px 16px rgba(0,0,0,.25); transition: transform .35s cubic-bezier(.34,1.56,.64,1); }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box" id="box">
      <svg><line id="line" x1="160" y1="88" x2="160" y2="88" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="4 3" /></svg>
      <div class="anchor"></div>
      <div class="ball" id="ball">●</div>
    </div>
    <p id="note">向后拉小球再松手发射 · 已发射 0 次</p>
  </div>
<script>
  var ball = document.getElementById('ball');
  var line = document.getElementById('line');
  var note = document.getElementById('note');
  var shots = 0, dx = 0, dy = 0, dragging = false, sx = 0, sy = 0;
  ball.addEventListener('pointerdown', function (e) {
    dragging = true; sx = e.clientX; sy = e.clientY;
    ball.setPointerCapture(e.pointerId);
    ball.style.transition = 'none';
  });
  ball.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - sx; dy = e.clientY - sy;
    ball.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    line.setAttribute('x2', 160 + dx);
    line.setAttribute('y2', 88 + dy);
  });
  ball.addEventListener('pointerup', function () {
    dragging = false;
    ball.style.transition = 'transform .35s cubic-bezier(.34,1.56,.64,1)';
    if (Math.hypot(dx, dy) < 24) {
      ball.style.transform = 'translate(0,0)';
      line.setAttribute('x2', 160); line.setAttribute('y2', 88);
      return;
    }
    shots++;
    ball.style.transform = 'translate(' + (-dx * 1.6) + 'px,' + (-dy * 1.6 - 40) + 'px)';
    note.textContent = '向后拉小球再松手发射 · 已发射 ' + shots + ' 次';
    setTimeout(function () {
      ball.style.transform = 'translate(0,0)';
      line.setAttribute('x2', 160); line.setAttribute('y2', 88);
      dx = 0; dy = 0;
    }, 650);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://docs.unysonplus.com/animation-engine/physics',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-direction-lock',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽方向锁定',
    titleEn: 'Drag Direction Lock',
    description: '拖动 10px 后锁定主导方向，横向拖只走横向，纵向拖只走纵向，斜拖保持自由。',
    demoComponent: DragDirectionLock,
    promptZh:
      '手指按下后开始拖动，位移超过 10px 时判定主导方向：|dx| 大于 2 倍 |dy| 锁定横向，|dy| 大于 2 倍 |dx| 锁定纵向，其余保持自由；锁定后另一轴位移被忽略，方块只沿锁定轴移动（横向 ±90px、纵向 ±56px），松手显示锁定方向，100ms 平滑跟随。',
    promptEn:
      'Start dragging and, once displacement passes 10px, lock the dominant axis: |dx| > 2×|dy| locks horizontal, |dy| > 2×|dx| locks vertical, otherwise stays free. While locked the other axis is ignored and the tile moves only along the locked axis (±90px horizontal, ±56px vertical); the locked direction is shown on release, with 100ms smooth following.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: #e5e5e5; overflow: hidden; }
  .tile { position: absolute; left: 50%; top: 50%; width: 64px; height: 64px; margin: -32px; border-radius: 16px; background: #8b5cf6; color: #fff; display: grid; place-items: center; font-weight: 700; cursor: grab; touch-action: none; transition: transform .1s linear; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box"><div class="tile" id="tile">拖我</div></div>
    <p id="note">拖动超过 10px 锁定方向 · 当前锁定：自由</p>
  </div>
<script>
  var tile = document.getElementById('tile');
  var note = document.getElementById('note');
  var sx = 0, sy = 0, px = 0, py = 0, dragging = false, lock = null;
  tile.addEventListener('pointerdown', function (e) {
    dragging = true; lock = null;
    sx = e.clientX; sy = e.clientY;
    tile.setPointerCapture(e.pointerId);
    note.textContent = '拖动超过 10px 锁定方向 · 当前锁定：自由';
  });
  tile.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (!lock && Math.hypot(dx, dy) > 10) {
      if (Math.abs(dx) > 2 * Math.abs(dy)) lock = 'x';
      else if (Math.abs(dy) > 2 * Math.abs(dx)) lock = 'y';
      if (lock) note.textContent = '拖动超过 10px 锁定方向 · 当前锁定：' + (lock === 'x' ? '横向' : '纵向');
    }
    var nx = lock === 'y' ? px : px + dx;
    var ny = lock === 'x' ? py : py + dy;
    nx = Math.max(-90, Math.min(90, nx));
    ny = Math.max(-56, Math.min(56, ny));
    tile.style.transform = 'translate(' + nx + 'px,' + ny + 'px)';
    tile.dataset.x = nx; tile.dataset.y = ny;
  });
  tile.addEventListener('pointerup', function () {
    dragging = false;
    px = Number(tile.dataset.x || 0);
    py = Number(tile.dataset.y || 0);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://labs.rndrealm.com/fluid-interactions/demos',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flick-to-corner',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '甩动吸附角落',
    titleEn: 'Flick to Corner',
    description: '甩动小播放器，松手按速度投影到最近的角落，弹簧吸附过去。',
    demoComponent: FlickToCorner,
    promptZh:
      '拖动播放器卡片，松手时取松手点速度乘以 0.12 秒做位置投影，投影点最近的角落即为目标角落；卡片用 spring(stiffness:260, damping:22) 在 300ms 内吸附到角落，短促一甩即可跨越半个屏幕，吸附后显示当前角落名称。',
    promptEn:
      'Drag the mini player; on release, project its position forward by velocity × 0.12s and pick the nearest corner as the target. The card springs to that corner with spring(stiffness:260, damping:22) within 300ms — a short flick crosses half the screen — and the current corner name is shown after snapping.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: #171717; overflow: hidden; color: #a3a3a3; }
  .hint { position: absolute; inset: 0; display: grid; place-items: center; font-size: 11px; }
  .player { position: absolute; left: 0; top: 0; width: 56px; height: 40px; border-radius: 12px; background: #10b981; color: #fff; display: grid; place-items: center; font-size: 12px; font-weight: 700; cursor: grab; touch-action: none; transition: transform .3s cubic-bezier(.34,1.56,.64,1), left .3s cubic-bezier(.34,1.56,.64,1), top .3s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box" id="box"><div class="hint">甩动播放器到任意角落</div><div class="player" id="player">▶ 播放</div></div>
    <p id="note">甩动播放器 · 松手吸附到最近角落 · 当前：右下</p>
  </div>
<script>
  var box = document.getElementById('box');
  var player = document.getElementById('player');
  var note = document.getElementById('note');
  var corners = [
    { name: '左上', x: 0, y: 0 },
    { name: '右上', x: 264, y: 0 },
    { name: '左下', x: 0, y: 136 },
    { name: '右下', x: 264, y: 136 }
  ];
  var px = 264, py = 136, sx = 0, sy = 0, dragging = false, lastX = 0, lastY = 0, lastT = 0, vx = 0, vy = 0;
  player.style.left = px + 'px'; player.style.top = py + 'px';
  player.addEventListener('pointerdown', function (e) {
    dragging = true;
    player.style.transition = 'none';
    sx = e.clientX - px; sy = e.clientY - py;
    lastX = e.clientX; lastY = e.clientY; lastT = performance.now();
    player.setPointerCapture(e.pointerId);
  });
  player.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    vx = (e.clientX - lastX) / Math.max(1, now - lastT);
    vy = (e.clientY - lastY) / Math.max(1, now - lastT);
    lastX = e.clientX; lastY = e.clientY; lastT = now;
    px = Math.max(0, Math.min(264, e.clientX - sx));
    py = Math.max(0, Math.min(136, e.clientY - sy));
    player.style.left = px + 'px'; player.style.top = py + 'px';
  });
  player.addEventListener('pointerup', function () {
    dragging = false;
    player.style.transition = 'left .3s cubic-bezier(.34,1.56,.64,1), top .3s cubic-bezier(.34,1.56,.64,1)';
    var projX = px + vx * 120, projY = py + vy * 120;
    var best = corners[0], bestD = Infinity;
    corners.forEach(function (c) {
      var d = Math.hypot(c.x - projX, c.y - projY);
      if (d < bestD) { bestD = d; best = c; }
    });
    px = best.x; py = best.y;
    player.style.left = px + 'px'; player.style.top = py + 'px';
    note.textContent = '甩动播放器 · 松手吸附到最近角落 · 当前：' + best.name;
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://labs.rndrealm.com/fluid-interactions/demos',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rubber-band-drag',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽橡皮筋回弹',
    titleEn: 'Rubber Band Drag',
    description: '拉出边界时按对数阻尼越拉越慢，松手 300ms 弹簧回弹。',
    demoComponent: RubberBandDrag,
    promptZh:
      '向下拉卡片，位移在边界内 1:1 跟随，超出边界后用橡皮筋公式 offset = 96 × (1 − 1 / (0.55 × x / 96 + 1)) 衰减，越拉越慢；松手后卡片用 cubic-bezier(.34,1.56,.64,1) 在 300ms 内弹簧回弹到原位，拉动距离实时显示。',
    promptEn:
      'Pull the card down: displacement follows 1:1 inside the bounds, and past the edge it decays with the rubber-band formula offset = 96 × (1 − 1 / (0.55 × x / 96 + 1)), slowing the further you pull. On release the card springs back with cubic-bezier(.34,1.56,.64,1) over 300ms, and the pulled distance is shown live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: #e5e5e5; overflow: hidden; }
  .card { position: absolute; inset-inline: 0; top: 0; height: 96px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; cursor: grab; touch-action: none; box-shadow: 0 4px 12px rgba(0,0,0,.12); }
  .card b { font-size: 14px; color: #262626; }
  .card span { font-size: 11px; color: #a3a3a3; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box"><div class="card" id="card"><b>下拉刷新卡片</b><span id="dist">越过边界后阻力递增 · 拉了 0px</span></div></div>
    <p>向下拉卡片 · 超出边界橡皮筋阻尼 · 松手 300ms 回弹</p>
  </div>
<script>
  var card = document.getElementById('card');
  var dist = document.getElementById('dist');
  var dragging = false, sy = 0, off = 0;
  function rubber(x, d) {
    if (x <= 0) return x;
    return d * (1 - 1 / (0.55 * (x / d) + 1));
  }
  card.addEventListener('pointerdown', function (e) {
    dragging = true; sy = e.clientY;
    card.setPointerCapture(e.pointerId);
    card.style.transition = 'none';
  });
  card.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var raw = e.clientY - sy;
    off = rubber(raw, 96);
    card.style.transform = 'translateY(' + off + 'px)';
    dist.textContent = '越过边界后阻力递增 · 拉了 ' + Math.round(off) + 'px';
  });
  card.addEventListener('pointerup', function () {
    dragging = false; off = 0;
    card.style.transition = 'transform 300ms cubic-bezier(.34,1.56,.64,1)';
    card.style.transform = 'translateY(0px)';
    dist.textContent = '越过边界后阻力递增 · 拉了 0px';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://labs.rndrealm.com/fluid-interactions/demos',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'scratch-card-drag',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽刮刮卡',
    titleEn: 'Scratch Card Drag',
    description: '手指在画布上刮开银色涂层，刮开 45% 揭晓奖品，涂层 400ms 淡出。',
    demoComponent: ScratchCardDrag,
    promptZh:
      '手指在画布涂层上拖动，用 destination-out 以 34px 圆头笔刷擦除涂层，擦除进度按采样像素实时计算；刮开面积达到 45% 时涂层在 400ms 内淡出并揭晓奖品文案，未达 45% 涂层保留，可继续刮。',
    promptEn:
      'Drag across the canvas coating to erase it with a 34px round brush using destination-out; cleared area is computed live from sampled pixels. Once 45% is scratched off, the coating fades out over 400ms and reveals the prize text; below 45% the coating stays so you can keep scratching.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 160px; border-radius: 16px; overflow: hidden; background: #fef3c7; }
  .prize { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 28px; }
  .prize b { font-size: 14px; color: #92400e; margin-top: 4px; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; transition: opacity .4s ease; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box">
      <div class="prize">🎁<b id="prize">刮开查看奖品</b></div>
      <canvas id="cv" width="320" height="160"></canvas>
    </div>
    <p id="note">拖动手指刮开涂层 · 已刮开 0% · 满 45% 揭晓</p>
  </div>
<script>
  var cv = document.getElementById('cv');
  var ctx = cv.getContext('2d');
  var note = document.getElementById('note');
  var prize = document.getElementById('prize');
  var drawing = false, last = { x: 0, y: 0 }, revealed = false;
  ctx.fillStyle = '#a8a29e'; ctx.fillRect(0, 0, 320, 160);
  ctx.fillStyle = '#d6d3d1'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('刮一刮', 160, 85);
  function point(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * 320, y: (e.clientY - r.top) / r.height * 160 };
  }
  cv.addEventListener('pointerdown', function (e) {
    drawing = true; last = point(e);
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', function (e) {
    if (!drawing || revealed) return;
    var p = point(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y);
    ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.stroke();
    last = p;
    var data = ctx.getImageData(0, 0, 320, 160).data;
    var clear = 0, total = 0;
    for (var i = 3; i < data.length; i += 400) { total++; if (data[i] === 0) clear++; }
    var pct = Math.round(clear / total * 100);
    note.textContent = '拖动手指刮开涂层 · 已刮开 ' + pct + '% · 满 45% 揭晓';
    if (pct >= 45) {
      revealed = true;
      cv.style.opacity = '0';
      cv.style.pointerEvents = 'none';
      prize.textContent = '恭喜中奖：88 元红包';
    }
  });
  cv.addEventListener('pointerup', function () { drawing = false; });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-crop-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽裁剪图片',
    titleEn: 'Drag Crop Image',
    description: '拖动裁剪框移动位置，拖右下角手柄改大小，框外遮罩变暗，实时显示裁剪尺寸。',
    demoComponent: DragCropImage,
    promptZh:
      '拖动裁剪框内部可移动位置（限制在图片 320×160 内），拖右下角手柄调整宽高（最小 60×60），框外 40% 黑色遮罩实时跟随，框内图片用负偏移保持对齐，尺寸数值实时更新；拖动时框的位置每帧（约 16ms）跟随手指，无过渡延迟。',
    promptEn:
      'Drag inside the crop frame to move it (clamped to the 320×160 image), drag the bottom-right handle to resize (minimum 60×60); a 40% black mask outside the frame follows live, the image inside stays aligned via negative offset, and the crop size updates in real time; the frame follows the pointer every frame (~16ms at 60fps) with no transition delay.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .img { position: relative; width: 320px; height: 160px; border-radius: 16px; overflow: hidden; background: linear-gradient(135deg, #38bdf8, #a78bfa, #fda4af); }
  .mask { position: absolute; inset: 0; background: rgba(0,0,0,.4); }
  .frame { position: absolute; left: 40px; top: 24px; width: 150px; height: 110px; border: 2px solid #fff; border-radius: 2px; overflow: hidden; }
  .frame .inner { position: absolute; width: 320px; height: 160px; background: linear-gradient(135deg, #38bdf8, #a78bfa, #fda4af); }
  .move { position: absolute; inset: 0; cursor: move; touch-action: none; }
  .handle { position: absolute; right: 0; bottom: 0; width: 20px; height: 20px; background: #fff; border-radius: 4px 0 0 0; cursor: nwse-resize; touch-action: none; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="img" id="img"><div class="mask"></div>
      <div class="frame" id="frame"><div class="inner" id="inner"></div><div class="move" id="move"></div><div class="handle" id="handle"></div></div>
    </div>
    <p id="note">拖框内移动 · 拖右下角改大小 · 裁剪 150 × 110</p>
  </div>
<script>
  var frame = document.getElementById('frame');
  var inner = document.getElementById('inner');
  var note = document.getElementById('note');
  var box = { x: 40, y: 24, w: 150, h: 110 };
  function render() {
    frame.style.left = box.x + 'px'; frame.style.top = box.y + 'px';
    frame.style.width = box.w + 'px'; frame.style.height = box.h + 'px';
    inner.style.left = -box.x + 'px'; inner.style.top = -box.y + 'px';
    note.textContent = '拖框内移动 · 拖右下角改大小 · 裁剪 ' + Math.round(box.w) + ' × ' + Math.round(box.h);
  }
  function bind(el, mode) {
    el.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
      var sx = e.clientX, sy = e.clientY, start = { x: box.x, y: box.y, w: box.w, h: box.h };
      el.setPointerCapture(e.pointerId);
      var move = function (ev) {
        var dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (mode === 'move') {
          box.x = Math.max(0, Math.min(320 - box.w, start.x + dx));
          box.y = Math.max(0, Math.min(160 - box.h, start.y + dy));
        } else {
          box.w = Math.max(60, Math.min(320 - box.x, start.w + dx));
          box.h = Math.max(60, Math.min(160 - box.y, start.h + dy));
        }
        render();
      };
      var up = function () {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
  }
  bind(document.getElementById('move'), 'move');
  bind(document.getElementById('handle'), 'resize');
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-page-flip',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动翻页书',
    titleEn: 'Swipe Page Flip',
    description: '横向拖动页面跟随手指弯曲，超过 80px 松手翻页，300ms 回弹曲线。',
    demoComponent: SwipePageFlip,
    promptZh:
      '横向拖动书页，页面以 perspective(700px) 按拖动距离实时 rotateY 弯曲（每 1px 约 0.12°，限 ±160px）；松手时位移超过 80px 翻到上一页或下一页，不足则用 cubic-bezier(.34,1.56,.64,1) 在 300ms 内回弹，页码实时更新。',
    promptEn:
      'Drag the page horizontally and it bends live with perspective(700px) rotateY (~0.12° per px, capped at ±160px). On release, a displacement over 80px flips to the previous or next page; otherwise it springs back with cubic-bezier(.34,1.56,.64,1) over 300ms, and the page number updates live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .book { width: 224px; height: 176px; border-radius: 4px 16px 16px 4px; background: #fffbeb; box-shadow: 0 8px 20px rgba(0,0,0,.18); border: 1px solid #fde68a; display: flex; align-items: center; justify-content: center; text-align: center; white-space: pre-line; line-height: 2; color: #78350f; font-size: 14px; font-weight: 500; cursor: grab; touch-action: none; user-select: none; transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="book" id="book">第一页
从前有一座山</div>
    <p id="note">左右滑动翻页 · 拖动超过 80px 松手翻页 · 1 / 4</p>
  </div>
<script>
  var pages = ['第一页\n从前有一座山', '第二页\n山里有座庙', '第三页\n庙里有个老和尚', '第四页\n在讲故事'];
  var book = document.getElementById('book');
  var note = document.getElementById('note');
  var page = 0, dx = 0, sx = 0, dragging = false;
  book.addEventListener('pointerdown', function (e) {
    dragging = true; sx = e.clientX;
    book.setPointerCapture(e.pointerId);
    book.style.transition = 'none';
  });
  book.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = Math.max(-160, Math.min(160, e.clientX - sx));
    book.style.transform = 'perspective(700px) rotateY(' + dx * 0.12 + 'deg)';
  });
  book.addEventListener('pointerup', function () {
    dragging = false;
    book.style.transition = 'transform .3s cubic-bezier(.34,1.56,.64,1)';
    book.style.transform = 'perspective(700px) rotateY(0deg)';
    if (dx < -80 && page < pages.length - 1) page++;
    else if (dx > 80 && page > 0) page--;
    book.textContent = pages[page];
    note.textContent = '左右滑动翻页 · 拖动超过 80px 松手翻页 · ' + (page + 1) + ' / ' + pages.length;
    dx = 0;
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-rotary-dial',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋转拨号盘',
    titleEn: 'Drag Rotary Dial',
    description: '绕圆心拖动旋转拨号盘，松手吸附到最近的数字刻度，250ms 回弹。',
    demoComponent: DragRotaryDial,
    promptZh:
      '绕圆心拖动拨号盘，指针角度实时映射到 0–9 的数字（每 36° 一个数字），中心大数字同步更新；松手时指针用 cubic-bezier(.34,1.56,.64,1) 在 250ms 内吸附到最近的 36° 刻度，数字随之定格。',
    promptEn:
      'Drag around the dial center; the pointer angle maps live to digits 0–9 (one digit per 36°) and the big center digit updates in sync. On release the pointer snaps to the nearest 36° detent with cubic-bezier(.34,1.56,.64,1) over 250ms and the digit settles.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .dial { position: relative; width: 160px; height: 160px; border-radius: 50%; background: #171717; box-shadow: 0 10px 24px rgba(0,0,0,.3); cursor: grab; touch-action: none; }
  .dial span { position: absolute; color: #d4d4d4; font-size: 14px; font-weight: 700; transform: translate(-50%,-50%); }
  .ptr { position: absolute; inset: 0; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .ptr i { position: absolute; left: 50%; top: 8px; width: 6px; height: 24px; margin-left: -3px; border-radius: 3px; background: #fbbf24; }
  .num { position: absolute; inset: 0; display: grid; place-items: center; }
  .num b { width: 48px; height: 48px; border-radius: 50%; background: #404040; color: #fff; display: grid; place-items: center; font-size: 20px; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="dial" id="dial"><div class="ptr" id="ptr"><i></i></div><div class="num"><b id="num">0</b></div></div>
    <p>绕圆心拖动拨号盘 · 松手吸附到最近数字 · 当前 0</p>
  </div>
<script>
  var dial = document.getElementById('dial');
  var ptr = document.getElementById('ptr');
  var num = document.getElementById('num');
  var note = document.querySelector('p');
  for (var n = 0; n < 10; n++) {
    var s = document.createElement('span');
    var a = (n * 36 - 90) * Math.PI / 180;
    s.textContent = String(n);
    s.style.left = (50 + Math.cos(a) * 39) + '%';
    s.style.top = (50 + Math.sin(a) * 39) + '%';
    dial.appendChild(s);
  }
  function angleOf(e) {
    var r = dial.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + 80), e.clientX - (r.left + 80)) * 180 / Math.PI;
  }
  function digitOf(a) { return Math.round((((a + 90 + 360) % 360) / 36)) % 10; }
  dial.addEventListener('pointerdown', function (e) {
    dial.setPointerCapture(e.pointerId);
    ptr.style.transition = 'none';
    var move = function (ev) {
      var a = angleOf(ev);
      ptr.style.transform = 'rotate(' + a + 'deg)';
      var d = digitOf(a);
      num.textContent = String(d);
      note.textContent = '绕圆心拖动拨号盘 · 松手吸附到最近数字 · 当前 ' + d;
    };
    var up = function (ev) {
      var a = angleOf(ev);
      var snapped = Math.round(a / 36) * 36;
      ptr.style.transition = 'transform .25s cubic-bezier(.34,1.56,.64,1)';
      ptr.style.transform = 'rotate(' + snapped + 'deg)';
      num.textContent = String(digitOf(snapped));
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-scroll-carousel',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽横向滚动',
    titleEn: 'Drag Scroll Carousel',
    description: '拖动横向卡片带，松手按速度惯性滑行并吸附到最近卡片，摩擦系数 0.94。',
    demoComponent: DragScrollCarousel,
    promptZh:
      '横向拖动卡片带实时跟随手指，pointermove 测速记录末速度；松手后进入 requestAnimationFrame 惯性滑行，每帧速度乘以摩擦系数 0.94 衰减，撞到两端停止；速度低于 0.5px/帧时用 cubic-bezier(.34,1.56,.64,1) 在 250ms 内吸附到最近的 80px 宽卡片。',
    promptEn:
      'Drag the card strip horizontally and it follows the pointer, with release velocity tracked from pointermove. On release it coasts in requestAnimationFrame, multiplying velocity by a 0.94 friction factor each frame and stopping at the ends; once speed drops below 0.5px/frame it snaps to the nearest 80px-wide card with cubic-bezier(.34,1.56,.64,1) over 250ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .view { width: 320px; height: 128px; border-radius: 16px; background: #e5e5e5; overflow: hidden; cursor: grab; touch-action: none; user-select: none; }
  .strip { display: flex; gap: 8px; height: 100%; padding: 12px 8px; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .card { flex: 0 0 80px; border-radius: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 13px; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="view" id="view"><div class="strip" id="strip"></div></div>
    <p>拖动卡片带 · 松手惯性滑行（摩擦 0.94）· 吸附到最近卡片</p>
  </div>
<script>
  var names = ['🌄 山川', '🌊 海洋', '🌲 森林', '🏜️ 沙漠', '❄️ 雪原', '🌋 火山'];
  var colors = ['#0ea5e9', '#14b8a6', '#10b981', '#f59e0b', '#64748b', '#f43f5e'];
  var strip = document.getElementById('strip');
  var view = document.getElementById('view');
  names.forEach(function (n, i) {
    var c = document.createElement('div');
    c.className = 'card'; c.textContent = n; c.style.background = colors[i];
    strip.appendChild(c);
  });
  var x = 0, sx = 0, bx = 0, v = 0, last = 0, t = 0, dragging = false, raf = 0;
  view.addEventListener('pointerdown', function (e) {
    dragging = true; cancelAnimationFrame(raf);
    sx = e.clientX; bx = x; last = e.clientX; t = performance.now(); v = 0;
    strip.style.transition = 'none';
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    v = (e.clientX - last) / Math.max(1, now - t);
    last = e.clientX; t = now;
    x = Math.max(-320, Math.min(0, bx + (e.clientX - sx)));
    strip.style.transform = 'translateX(' + x + 'px)';
  });
  view.addEventListener('pointerup', function () {
    dragging = false;
    var vel = v * 16;
    var pos = x;
    function step() {
      vel *= 0.94; pos += vel;
      if (pos > 0) { pos = 0; vel = 0; }
      if (pos < -320) { pos = -320; vel = 0; }
      strip.style.transform = 'translateX(' + pos + 'px)';
      if (Math.abs(vel) > 0.5) raf = requestAnimationFrame(step);
      else {
        strip.style.transition = 'transform .25s cubic-bezier(.34,1.56,.64,1)';
        strip.style.transform = 'translateX(' + (Math.round(pos / 80) * 80) + 'px)';
        x = Math.round(pos / 80) * 80;
      }
    }
    raf = requestAnimationFrame(step);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-filter-preview',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换滤镜',
    titleEn: 'Swipe Filter Preview',
    description: '左右滑动切换照片滤镜，滤镜 250ms 平滑过渡，底部滤镜点可点选。',
    demoComponent: SwipeFilterPreview,
    promptZh:
      '在照片上左右滑动，位移超过 50px 切换到下一个或上一个滤镜（原图、黑白、暖阳、冷调、高对比），滤镜用 CSS filter 在 250ms 内平滑过渡；底部滤镜圆点可直接点选，当前滤镜名和序号实时显示。',
    promptEn:
      'Swipe left or right on the photo; a displacement over 50px moves to the next or previous filter (Original, B&W, Warm, Cool, High Contrast), cross-fading via CSS filter over 250ms. Bottom dots select a filter directly, and the current filter name and index update live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .photo { position: relative; width: 320px; height: 160px; border-radius: 16px; overflow: hidden; cursor: grab; touch-action: none; user-select: none; }
  .scene { position: absolute; inset: 0; background: linear-gradient(135deg, #fdba74, #fb7185, #8b5cf6); transition: filter .25s ease; }
  .sun { position: absolute; left: 50%; bottom: 24px; width: 64px; height: 64px; margin-left: -32px; border-radius: 50%; background: #fde68a; }
  .tag { position: absolute; left: 12px; top: 12px; background: rgba(0,0,0,.5); color: #fff; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
  .dots { display: flex; gap: 6px; justify-content: center; margin-top: 12px; }
  .dots button { border: 0; border-radius: 999px; padding: 4px 10px; font-size: 11px; background: #e5e5e5; color: #737373; cursor: pointer; }
  .dots button.on { background: #171717; color: #fff; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="photo" id="photo"><div class="scene" id="scene"><div class="sun"></div></div><span class="tag" id="tag">原图</span></div>
    <div class="dots" id="dots"></div>
    <p>左右滑动切换滤镜 · 滑动超过 50px 切换 · 250ms 过渡</p>
  </div>
<script>
  var filters = [
    { name: '原图', css: 'none' },
    { name: '黑白', css: 'grayscale(1)' },
    { name: '暖阳', css: 'sepia(0.7) saturate(1.4)' },
    { name: '冷调', css: 'hue-rotate(160deg) saturate(1.2)' },
    { name: '高对比', css: 'contrast(1.5) saturate(1.3)' }
  ];
  var idx = 0, sx = 0;
  var scene = document.getElementById('scene');
  var tag = document.getElementById('tag');
  var dots = document.getElementById('dots');
  var photo = document.getElementById('photo');
  function render() {
    scene.style.filter = filters[idx].css;
    tag.textContent = filters[idx].name;
    var btns = dots.querySelectorAll('button');
    btns.forEach(function (b, i) { b.className = i === idx ? 'on' : ''; });
  }
  filters.forEach(function (f, i) {
    var b = document.createElement('button');
    b.textContent = f.name;
    b.addEventListener('click', function () { idx = i; render(); });
    dots.appendChild(b);
  });
  photo.addEventListener('pointerdown', function (e) {
    sx = e.clientX;
    photo.setPointerCapture(e.pointerId);
  });
  photo.addEventListener('pointerup', function (e) {
    var dx = e.clientX - sx;
    if (dx < -50) idx = Math.min(filters.length - 1, idx + 1);
    else if (dx > 50) idx = Math.max(0, idx - 1);
    render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-snap-edge',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽吸附边缘',
    titleEn: 'Drag Snap to Edge',
    description: '拖动悬浮球，松手弹簧吸附到最近的左右边缘，spring(320, 24)。',
    demoComponent: DragSnapEdge,
    promptZh:
      '拖动悬浮球在容器内自由移动，松手时比较球心到左右边缘的距离，取最近的一侧为目标；球用 spring(stiffness:320, damping:24) 在约 300ms 内吸附到边缘（距边缘 8px），纵向位置保持松手时的位置，当前吸附侧实时显示。',
    promptEn:
      'Drag the floating ball freely inside the container; on release, compare the ball center distance to the left and right edges and pick the nearer side. The ball springs to that edge (8px inset) with spring(stiffness:320, damping:24) in ~300ms, keeping its release height, and the current side is shown live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: #e5e5e5; overflow: hidden; }
  .hint { position: absolute; inset: 0; display: grid; place-items: center; font-size: 11px; color: #a3a3a3; }
  .ball { position: absolute; left: 268px; top: 60px; width: 44px; height: 44px; border-radius: 50%; background: #6366f1; color: #fff; display: grid; place-items: center; cursor: grab; touch-action: none; box-shadow: 0 6px 16px rgba(0,0,0,.25); transition: left .3s cubic-bezier(.34,1.56,.64,1), top .3s cubic-bezier(.34,1.56,.64,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box" id="box"><div class="hint">拖动悬浮球 · 松手吸附到最近边缘</div><div class="ball" id="ball">✦</div></div>
    <p id="note">拖动悬浮球 · 松手吸附到右边缘 · spring(320, 24)</p>
  </div>
<script>
  var box = document.getElementById('box');
  var ball = document.getElementById('ball');
  var note = document.getElementById('note');
  var dragging = false, ox = 0, oy = 0, x = 268, y = 60;
  ball.addEventListener('pointerdown', function (e) {
    dragging = true;
    ox = e.clientX - x; oy = e.clientY - y;
    ball.style.transition = 'none';
    ball.setPointerCapture(e.pointerId);
  });
  ball.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    x = Math.max(0, Math.min(276, e.clientX - ox));
    y = Math.max(0, Math.min(132, e.clientY - oy));
    ball.style.left = x + 'px'; ball.style.top = y + 'px';
  });
  ball.addEventListener('pointerup', function () {
    dragging = false;
    ball.style.transition = 'left .3s cubic-bezier(.34,1.56,.64,1), top .3s cubic-bezier(.34,1.56,.64,1)';
    var side = x + 22 < 160 ? 'left' : 'right';
    x = side === 'left' ? 8 : 268;
    ball.style.left = x + 'px'; ball.style.top = y + 'px';
    note.textContent = '拖动悬浮球 · 松手吸附到' + (side === 'left' ? '左' : '右') + '边缘 · spring(320, 24)';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-sticky-blob',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽粘性气泡',
    titleEn: 'Drag Sticky Blob',
    description: '拖动气泡拉出粘性连接，连接随距离变细，超过 90px 断开回弹。',
    demoComponent: DragStickyBlob,
    promptZh:
      '拖动气泡远离中心锚点，中间拉出一条粘性连接带，连接带长度等于拖动距离、粗细按 1 − 距离/220 收缩；拖动超过 90px 连接断开，松手后气泡用 cubic-bezier(.34,1.56,.64,1) 在 300ms 内回弹到中心，距离实时显示。',
    promptEn:
      'Drag the blob away from its center anchor and a sticky connector stretches between them — its length equals the drag distance and its thickness shrinks by 1 − distance/220. Past 90px the connector breaks; on release the blob springs back to center with cubic-bezier(.34,1.56,.64,1) over 300ms, and the distance is shown live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: #e5e5e5; overflow: hidden; }
  .dot { position: absolute; left: 50%; top: 50%; width: 40px; height: 40px; margin: -20px; border-radius: 50%; background: #2dd4bf; }
  .band { position: absolute; left: 50%; top: 50%; height: 40px; border-radius: 20px; background: #2dd4bf; transform-origin: left center; }
  .blob { position: absolute; left: 50%; top: 50%; width: 40px; height: 40px; margin: -20px; border-radius: 50%; background: #14b8a6; color: #fff; font-size: 10px; font-weight: 700; display: grid; place-items: center; cursor: grab; touch-action: none; transition: transform .3s cubic-bezier(.34,1.56,.64,1); z-index: 2; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box"><div class="dot"></div><div class="band" id="band" style="display:none"></div><div class="blob" id="blob">拖</div></div>
    <p id="note">拖动气泡 · 拉伸 0px · 超过 90px 断开回弹</p>
  </div>
<script>
  var blob = document.getElementById('blob');
  var band = document.getElementById('band');
  var note = document.getElementById('note');
  var dragging = false, sx = 0, sy = 0, dx = 0, dy = 0;
  blob.addEventListener('pointerdown', function (e) {
    dragging = true; sx = e.clientX - dx; sy = e.clientY - dy;
    blob.setPointerCapture(e.pointerId);
    blob.style.transition = 'none';
  });
  blob.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - sx; dy = e.clientY - sy;
    var dist = Math.hypot(dx, dy);
    blob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    if (dist > 4 && dist <= 90) {
      band.style.display = 'block';
      band.style.width = (dist + 20) + 'px';
      band.style.transform = 'translate(-50%,-50%) rotate(' + Math.atan2(dy, dx) + 'rad) scaleY(' + Math.max(0.4, 1 - dist / 220) + ')';
    } else {
      band.style.display = 'none';
    }
    note.textContent = '拖动气泡 · 拉伸 ' + Math.round(dist) + 'px · 超过 90px 断开回弹';
  });
  blob.addEventListener('pointerup', function () {
    dragging = false; dx = 0; dy = 0;
    blob.style.transition = 'transform .3s cubic-bezier(.34,1.56,.64,1)';
    blob.style.transform = 'translate(0,0)';
    band.style.display = 'none';
    note.textContent = '拖动气泡 · 拉伸 0px · 超过 90px 断开回弹';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-throw-gravity',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽抛掷落体',
    titleEn: 'Drag Throw Gravity',
    description: '拖动小球甩出，松手带入初速度，受重力下落、触地反弹衰减 0.55。',
    demoComponent: DragThrowGravity,
    promptZh:
      '拖动小球，pointermove 测速得到松手初速度（限 ±22px/帧）；松手后进入 requestAnimationFrame 物理循环，每帧（约 16ms）vy 增加重力 0.9，触地时 vy 反向并乘以 0.55 衰减、vx 乘以 0.8，速度低于 0.1px/帧停在地面，左右墙壁同样反弹 0.6。',
    promptEn:
      'Drag the ball; pointermove measures the release velocity (clamped to ±22px/frame). On release a requestAnimationFrame loop applies gravity (+0.9 to vy per frame); on floor contact vy reverses with 0.55 damping and vx × 0.8, stopping on the ground below 0.1px/frame, with side walls bouncing at 0.6.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: linear-gradient(#e0f2fe, #bae6fd); overflow: hidden; }
  .floor { position: absolute; inset-inline: 0; bottom: 0; height: 8px; background: rgba(16,185,129,.7); }
  .ball { position: absolute; width: 32px; height: 32px; border-radius: 50%; background: #f97316; color: #fff; display: grid; place-items: center; cursor: grab; touch-action: none; box-shadow: 0 4px 10px rgba(0,0,0,.25); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box" id="box"><div class="floor"></div><div class="ball" id="ball">●</div></div>
    <p>拖动小球甩出 · 松手带初速度 · 重力下落、触地反弹衰减 0.55</p>
  </div>
<script>
  var box = document.getElementById('box');
  var ball = document.getElementById('ball');
  var s = { x: 120, y: 20, vx: 0, vy: 0, dragging: false, lastX: 0, lastY: 0, t: 0 };
  var raf = 0;
  function draw() { ball.style.left = (s.x - 16) + 'px'; ball.style.top = (s.y - 16) + 'px'; }
  function physics() {
    s.vy += 0.9; s.x += s.vx; s.y += s.vy;
    if (s.x < 16) { s.x = 16; s.vx = -s.vx * 0.6; }
    if (s.x > 304) { s.x = 304; s.vx = -s.vx * 0.6; }
    if (s.y > 152) {
      s.y = 152; s.vy = -s.vy * 0.55; s.vx *= 0.8;
      if (Math.abs(s.vy) < 1.5) { s.vy = 0; s.vx *= 0.9; }
    }
    draw();
    if (Math.abs(s.vx) > 0.1 || Math.abs(s.vy) > 0.1 || s.y < 152) raf = requestAnimationFrame(physics);
  }
  ball.addEventListener('pointerdown', function (e) {
    cancelAnimationFrame(raf);
    s.dragging = true; s.lastX = e.clientX; s.lastY = e.clientY; s.t = performance.now();
    s.vx = 0; s.vy = 0;
    ball.setPointerCapture(e.pointerId);
  });
  ball.addEventListener('pointermove', function (e) {
    if (!s.dragging) return;
    var now = performance.now();
    var dt = Math.max(1, now - s.t);
    s.vx = (e.clientX - s.lastX) / dt * 16;
    s.vy = (e.clientY - s.lastY) / dt * 16;
    s.lastX = e.clientX; s.lastY = e.clientY; s.t = now;
    var r = box.getBoundingClientRect();
    s.x = Math.max(16, Math.min(304, e.clientX - r.left));
    s.y = Math.max(16, Math.min(152, e.clientY - r.top));
    draw();
  });
  ball.addEventListener('pointerup', function () {
    s.dragging = false;
    s.vx = Math.max(-22, Math.min(22, s.vx));
    s.vy = Math.max(-22, Math.min(22, s.vy));
    raf = requestAnimationFrame(physics);
  });
  draw();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-vertical-volume',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽竖向音量条',
    titleEn: 'Drag Vertical Volume',
    description: '上下拖动竖条调节音量，松手吸附到最近的 5 刻度，100ms 跟随。',
    demoComponent: DragVerticalVolume,
    promptZh:
      '上下拖动竖向音量条，手指纵向位置实时映射到 0–100 的音量值，填充高度 100ms 跟随；松手时音量吸附到最近的 5 刻度，数值和百分比同步显示在条内和条旁。',
    promptEn:
      'Drag the vertical volume bar up or down; the pointer height maps live to a 0–100 volume value with the fill following in 100ms. On release the volume snaps to the nearest multiple of 5, and the number shows both inside the bar and beside it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; align-items: flex-end; gap: 16px; }
  .track { position: relative; width: 40px; height: 160px; border-radius: 999px; background: #e5e5e5; overflow: hidden; cursor: grab; touch-action: none; }
  .fill { position: absolute; inset-inline: 0; bottom: 0; height: 60%; background: linear-gradient(#38bdf8, #0ea5e9); transition: height .1s linear; }
  .fill b { position: absolute; inset-inline: 0; bottom: 4px; text-align: center; color: #fff; font-size: 10px; }
  .side { text-align: center; color: #737373; font-size: 12px; }
  .side b { display: block; color: #262626; font-size: 16px; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="wrap">
      <div class="track" id="track"><div class="fill" id="fill"><b id="in">60</b></div></div>
      <div class="side">🔊<b id="num">60%</b>音量</div>
    </div>
    <p>上下拖动竖条调音量 · 松手吸附到最近 5 刻度 · 100ms 跟随</p>
  </div>
<script>
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var num = document.getElementById('num');
  var inn = document.getElementById('in');
  var value = 60, dragging = false;
  function render() {
    fill.style.height = value + '%';
    num.textContent = value + '%';
    inn.textContent = String(value);
  }
  function fromEvent(y) {
    var r = track.getBoundingClientRect();
    return Math.round(Math.max(0, Math.min(100, (r.bottom - y) / r.height * 100)));
  }
  track.addEventListener('pointerdown', function (e) {
    dragging = true; value = fromEvent(e.clientY); render();
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    value = fromEvent(e.clientY); render();
  });
  track.addEventListener('pointerup', function () {
    dragging = false;
    value = Math.round(value / 5) * 5; render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-zoom-lens',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽放大镜',
    titleEn: 'Drag Zoom Lens',
    description: '拖动放大镜在图片上移动，镜内显示 2 倍放大的局部，实时跟随手指。',
    demoComponent: DragZoomLens,
    promptZh:
      '拖动圆形放大镜在图片上移动，镜内用同一张背景以 2 倍尺寸、负偏移对齐显示放大细节，镜面带 4px 白色边框和阴影；放大镜位置每帧（约 16ms）实时跟随手指，限制在图片边界内不超出。',
    promptEn:
      'Drag the circular loupe across the image; inside it the same background renders at 2× size with a negative offset so the detail stays aligned, framed by a 4px white border and shadow. The lens follows the pointer live, updating every frame (~16ms at 60fps), and stays clamped inside the image bounds.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .img { position: relative; width: 320px; height: 160px; border-radius: 16px; overflow: hidden; background: linear-gradient(135deg, #6ee7b7, #99f6e4, #7dd3fc); cursor: crosshair; touch-action: none; user-select: none; }
  .img::before { content: ""; position: absolute; inset: 0; opacity: .6; background: repeating-linear-gradient(45deg, transparent 0 14px, rgba(255,255,255,.5) 14px 16px), radial-gradient(circle at 70% 30%, #f59e0b 0 20px, transparent 21px); }
  .hint { position: absolute; left: 12px; top: 8px; font-size: 11px; font-weight: 700; color: rgba(19,78,74,.7); z-index: 1; }
  .lens { position: absolute; width: 60px; height: 60px; border-radius: 50%; border: 4px solid #fff; box-shadow: 0 8px 20px rgba(0,0,0,.3); overflow: hidden; pointer-events: none; z-index: 2; }
  .lens .big { position: absolute; width: 640px; height: 320px; background: linear-gradient(135deg, #6ee7b7, #99f6e4, #7dd3fc); }
  .lens .big::before { content: ""; position: absolute; inset: 0; opacity: .6; background: repeating-linear-gradient(45deg, transparent 0 28px, rgba(255,255,255,.5) 28px 32px), radial-gradient(circle at 70% 30%, #f59e0b 0 40px, transparent 41px); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="img" id="img"><span class="hint">拖动放大镜查看细节</span><div class="lens" id="lens"><div class="big" id="big"></div></div></div>
    <p>拖动放大镜 · 镜内 2 倍放大 · 跟随手指实时移动</p>
  </div>
<script>
  var img = document.getElementById('img');
  var lens = document.getElementById('lens');
  var big = document.getElementById('big');
  var pos = { x: 140, y: 80 }, dragging = false;
  function render() {
    lens.style.left = (pos.x - 30) + 'px';
    lens.style.top = (pos.y - 30) + 'px';
    big.style.left = (-pos.x * 2 + 30) + 'px';
    big.style.top = (-pos.y * 2 + 30) + 'px';
  }
  function move(e) {
    var r = img.getBoundingClientRect();
    pos.x = Math.max(30, Math.min(r.width - 30, e.clientX - r.left));
    pos.y = Math.max(30, Math.min(r.height - 30, e.clientY - r.top));
    render();
  }
  img.addEventListener('pointerdown', function (e) {
    dragging = true; move(e);
    img.setPointerCapture(e.pointerId);
  });
  img.addEventListener('pointermove', function (e) { if (dragging) move(e); });
  img.addEventListener('pointerup', function () { dragging = false; });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-emoji-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽滑动选表情',
    titleEn: 'Drag Emoji Picker',
    description: '手指划过表情行，划到的表情放大 1.6 倍弹起，松手选中，150ms 过渡。',
    demoComponent: DragEmojiPicker,
    promptZh:
      '按住表情行横向滑动，手指经过的表情用 150ms 过渡放大到 1.6 倍并上浮 6px，相邻表情保持原样；松手时当前划到的表情成为已选表情并显示在上方大图标区，手指离开后放大态复位。',
    promptEn:
      'Press and slide across the emoji row; the emoji under your finger scales to 1.6× and lifts 6px over a 150ms transition while neighbors stay put. On release the hovered emoji becomes the selected one and appears in the big preview above, and the zoom resets.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .sel { display: flex; align-items: center; gap: 8px; height: 64px; padding: 0 16px; border-radius: 999px; background: #fff; box-shadow: 0 6px 16px rgba(0,0,0,.12); font-size: 32px; margin-bottom: 16px; }
  .sel span { font-size: 12px; color: #a3a3a3; }
  .row { display: flex; gap: 4px; padding: 8px 12px; border-radius: 999px; background: #e5e5e5; cursor: grab; touch-action: none; user-select: none; }
  .row i { font-style: normal; font-size: 24px; transition: transform .15s ease; }
  .row i.hot { transform: scale(1.6) translateY(-6px); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div style="display:flex;flex-direction:column;align-items:center">
    <div class="sel"><b id="big">😀</b><span>已选</span></div>
    <div class="row" id="row"></div>
    <p>按住划过表情行 · 划到的放大 1.6 倍弹起 · 松手选中 · 150ms 过渡</p>
  </div>
<script>
  var emojis = ['😀', '😍', '😂', '😮', '😢', '😡', '👍', '❤️'];
  var row = document.getElementById('row');
  var big = document.getElementById('big');
  var hover = -1, dragging = false;
  emojis.forEach(function (e) {
    var i = document.createElement('i');
    i.textContent = e;
    row.appendChild(i);
  });
  function pick(e) {
    var r = row.getBoundingClientRect();
    var i = Math.floor((e.clientX - r.left) / r.width * emojis.length);
    hover = Math.max(0, Math.min(emojis.length - 1, i));
    var items = row.querySelectorAll('i');
    items.forEach(function (el, j) { el.className = j === hover ? 'hot' : ''; });
  }
  row.addEventListener('pointerdown', function (e) {
    dragging = true; pick(e);
    row.setPointerCapture(e.pointerId);
  });
  row.addEventListener('pointermove', function (e) { if (dragging) pick(e); });
  row.addEventListener('pointerup', function () {
    dragging = false;
    if (hover >= 0) big.textContent = emojis[hover];
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-connect-dots',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽连线配对',
    titleEn: 'Drag Connect Dots',
    description: '从左侧圆点拖出虚线连线，松手连到正确的右侧圆点得分，连错提示再试。',
    demoComponent: DragConnectDots,
    promptZh:
      '按住左侧圆点拖出蓝色虚线（6px 线段、4px 间隔），线头实时跟随手指；松手时若落在正确的右侧词上，虚线变 3px 绿色实线固定并计分，已配对的圆点变淡；连错则显示提示 1200ms 后消失，可重新拖。',
    promptEn:
      'Press a left dot and drag out a blue dashed line (6px dash, 4px gap) that follows your finger live. On release over the matching right word, the line becomes a fixed 3px green solid line, scores a point and dims the used dot; a wrong match shows a hint for 1200ms and lets you retry.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 176px; border-radius: 16px; background: #e5e5e5; }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .col { position: absolute; top: 0; height: 100%; display: flex; flex-direction: column; justify-content: space-around; padding: 16px 0; }
  .left { left: 16px; }
  .right { right: 16px; }
  .dot { width: 48px; height: 48px; border-radius: 50%; color: #fff; font-size: 20px; display: grid; place-items: center; cursor: grab; touch-action: none; border: 0; }
  .word { width: 80px; height: 48px; border-radius: 999px; color: #fff; font-size: 12px; font-weight: 700; display: grid; place-items: center; border: 0; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="box" id="box">
      <svg id="svg"></svg>
      <div class="col left">
        <button class="dot" data-id="sun" style="background:#fbbf24">☀️</button>
        <button class="dot" data-id="moon" style="background:#818cf8">🌙</button>
        <button class="dot" data-id="star" style="background:#fb7185">⭐</button>
      </div>
      <div class="col right">
        <button class="word" data-id="star" style="background:#fb7185">星星</button>
        <button class="word" data-id="sun" style="background:#fbbf24">太阳</button>
        <button class="word" data-id="moon" style="background:#818cf8">月亮</button>
      </div>
    </div>
    <p id="note">拖左侧圆点连到右侧对应词 · 已配对 0/3</p>
  </div>
<script>
  var box = document.getElementById('box');
  var svg = document.getElementById('svg');
  var note = document.getElementById('note');
  var done = [], score = 0, from = null, line = null;
  function pos(e) {
    var r = box.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  document.querySelectorAll('.dot').forEach(function (d) {
    d.addEventListener('pointerdown', function (e) {
      if (done.indexOf(d.dataset.id) >= 0) return;
      var p = pos(e);
      from = { id: d.dataset.id, x: p.x, y: p.y };
      line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', p.x); line.setAttribute('y1', p.y);
      line.setAttribute('x2', p.x); line.setAttribute('y2', p.y);
      line.setAttribute('stroke', '#0ea5e9'); line.setAttribute('stroke-width', '3');
      line.setAttribute('stroke-dasharray', '6 4'); line.setAttribute('stroke-linecap', 'round');
      svg.appendChild(line);
      d.setPointerCapture(e.pointerId);
      var move = function (ev) {
        var q = pos(ev);
        line.setAttribute('x2', q.x); line.setAttribute('y2', q.y);
      };
      var up = function (ev) {
        var t = ev.target.closest('[data-id].word');
        if (t && t.dataset.id === from.id) {
          line.setAttribute('stroke', '#10b981');
          line.setAttribute('stroke-dasharray', 'none');
          line.setAttribute('x2', 268); line.setAttribute('y2', 36 + [ 'star', 'sun', 'moon' ].indexOf(from.id) * 56);
          done.push(from.id); score++;
          note.textContent = '配对成功 +1 · 已配对 ' + score + '/3';
          d.style.opacity = '0.4';
        } else {
          svg.removeChild(line);
          note.textContent = '没连对 · 再试一次';
          setTimeout(function () { note.textContent = '拖左侧圆点连到右侧对应词 · 已配对 ' + score + '/3'; }, 1200);
        }
        line = null; from = null;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-slide-captcha',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽滑块验证码',
    titleEn: 'Drag Slide Captcha',
    description: '把滑块拖到最右端验证，未拖满 300ms 弹簧回弹，通过后变绿可重置。',
    demoComponent: DragSlideCaptcha,
    promptZh:
      '按住滑块向右拖，轨道填充随滑块实时增长；松手时滑块到达最右端（≥ 276px）即验证通过，轨道和滑块变绿并显示勾选，通过后点下方文字可重置；未拖满则滑块和填充用 cubic-bezier(.34,1.56,.64,1) 在 300ms 内弹簧回弹到起点。',
    promptEn:
      'Hold and drag the thumb right; the track fill grows with it live. On release, reaching the far end (≥ 276px) passes verification — track and thumb turn green with a checkmark, resettable by tapping. Falling short springs thumb and fill back to the start with cubic-bezier(.34,1.56,.64,1) over 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 320px; height: 48px; border-radius: 999px; background: #e5e5e5; overflow: hidden; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 48px; background: #7dd3fc; transition: width .3s cubic-bezier(.34,1.56,.64,1); }
  .txt { position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; font-weight: 500; color: #737373; }
  .thumb { position: absolute; left: 0; top: 4px; width: 40px; height: 40px; border-radius: 50%; background: #0ea5e9; color: #fff; display: grid; place-items: center; cursor: grab; touch-action: none; box-shadow: 0 4px 12px rgba(0,0,0,.25); transition: left .3s cubic-bezier(.34,1.56,.64,1); z-index: 2; }
  .ok .fill { background: #6ee7b7; }
  .ok .thumb { background: #10b981; }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="txt" id="txt">向右拖动滑块完成验证</div><div class="thumb" id="thumb">→</div></div>
    <p id="note">拖到最右端验证 · 未拖满 300ms 弹簧回弹</p>
  </div>
<script>
  var track = document.getElementById('track');
  var thumb = document.getElementById('thumb');
  var fill = document.getElementById('fill');
  var txt = document.getElementById('txt');
  var note = document.getElementById('note');
  var MAX = 276, x = 0, dragging = false, start = 0, ok = false;
  thumb.addEventListener('pointerdown', function (e) {
    if (ok) return;
    dragging = true; start = e.clientX - x;
    thumb.style.transition = 'none'; fill.style.transition = 'none';
    thumb.setPointerCapture(e.pointerId);
  });
  thumb.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    x = Math.max(0, Math.min(MAX, e.clientX - start));
    thumb.style.left = x + 'px';
    fill.style.width = (x + 48) + 'px';
  });
  thumb.addEventListener('pointerup', function () {
    dragging = false;
    thumb.style.transition = 'left .3s cubic-bezier(.34,1.56,.64,1)';
    fill.style.transition = 'width .3s cubic-bezier(.34,1.56,.64,1)';
    if (x >= MAX - 4) {
      x = MAX; ok = true;
      thumb.style.left = x + 'px';
      fill.style.width = (x + 48) + 'px';
      track.classList.add('ok');
      thumb.textContent = '✓';
      txt.textContent = '✓ 验证通过';
      note.innerHTML = '<button id="reset" style="color:#0284c7;text-decoration:underline;background:none;border:0;cursor:pointer">重新验证</button>';
      document.getElementById('reset').addEventListener('click', function () {
        ok = false; x = 0;
        track.classList.remove('ok');
        thumb.textContent = '→';
        txt.textContent = '向右拖动滑块完成验证';
        thumb.style.left = '0px'; fill.style.width = '48px';
        note.textContent = '拖到最右端验证 · 未拖满 300ms 弹簧回弹';
      });
    } else {
      x = 0;
      thumb.style.left = '0px';
      fill.style.width = '48px';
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
    id: 'drag-rotate-globe',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋转地球仪',
    titleEn: 'Drag Rotate Globe',
    description: '横向拖动旋转地球，松手按速度惯性继续转并缓慢停下，经度实时显示。',
    demoComponent: DragRotateGlobe,
    promptZh:
      '左右拖动地球仪，地表按 0.6 倍拖动距离横向平移（经线每 80px 一条），经度数值实时更新；松手时按拖动速度的 0.5 倍继续惯性旋转（限 ±160px），再用 spring(stiffness:120, damping:18) 在约 500ms 内缓慢停下，球面带内阴影立体感。',
    promptEn:
      'Drag the globe sideways; the surface pans at 0.6× the drag distance (a meridian every 80px) and the longitude updates live. On release it keeps spinning with 0.5× the drag velocity (capped at ±160px), then eases to a stop with spring(stiffness:120, damping:18) over ~500ms, with an inner shadow for depth.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .globe { position: relative; width: 160px; height: 160px; border-radius: 50%; background: #0ea5e9; overflow: hidden; cursor: grab; touch-action: none; user-select: none; box-shadow: 0 10px 24px rgba(0,0,0,.2), inset -18px -12px 30px rgba(0,0,0,.35), inset 10px 8px 24px rgba(255,255,255,.25); }
  .surface { position: absolute; top: 0; left: 0; width: 640px; height: 160px; background: radial-gradient(circle at 25% 35%, #34d399 0 26px, transparent 27px), radial-gradient(circle at 60% 65%, #34d399 0 34px, transparent 35px), radial-gradient(circle at 85% 30%, #fbbf24 0 14px, transparent 15px), repeating-linear-gradient(90deg, transparent 0 78px, rgba(255,255,255,.35) 78px 80px); transition: transform .5s cubic-bezier(.22,1,.36,1); }
  p { text-align: center; color: #737373; font-size: 12px; }
</style>
</head>
<body>
  <div>
    <div class="globe" id="globe"><div class="surface" id="surface"></div></div>
    <p id="note">左右拖动旋转地球 · 松手惯性续转 · 经度 0°</p>
  </div>
<script>
  var globe = document.getElementById('globe');
  var surface = document.getElementById('surface');
  var note = document.getElementById('note');
  var rot = 0, sx = 0, startRot = 0, dragging = false;
  function render() {
    var off = -(((rot % 360) + 360) % 360) / 360 * 320;
    surface.style.transform = 'translateX(' + off + 'px)';
    var lon = Math.round((((rot % 360) + 360) % 360) * 100) / 100;
    note.textContent = '左右拖动旋转地球 · 松手惯性续转 · 经度 ' + lon + '°';
  }
  globe.addEventListener('pointerdown', function (e) {
    dragging = true; sx = e.clientX; startRot = rot;
    surface.style.transition = 'none';
    globe.setPointerCapture(e.pointerId);
  });
  globe.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    rot = startRot + (e.clientX - sx) * 0.6;
    render();
  });
  globe.addEventListener('pointerup', function (e) {
    dragging = false;
    var v = (e.clientX - sx) * 0.6;
    rot += Math.max(-160, Math.min(160, v * 0.5));
    surface.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1)';
    render();
  });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
