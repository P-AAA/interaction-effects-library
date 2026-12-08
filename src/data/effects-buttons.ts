import RippleFollowButton from '../demos/buttons/RippleFollowButton';
import MagneticButton from '../demos/buttons/MagneticButton';
import CheckDrawButton from '../demos/buttons/CheckDrawButton';
import LoadingButton from '../demos/buttons/LoadingButton';
import ShineSweepButton from '../demos/buttons/ShineSweepButton';
import JellyButton from '../demos/buttons/JellyButton';
import LikeBurstButton from '../demos/buttons/LikeBurstButton';
import HoldToConfirmButton from '../demos/buttons/HoldToConfirmButton';
import SplitButton from '../demos/buttons/SplitButton';
import IconMorphButton from '../demos/buttons/IconMorphButton';
import NeonGlowButton from '../demos/buttons/NeonGlowButton';
import CountdownButton from '../demos/buttons/CountdownButton';
import GradientShiftButton from '../demos/buttons/GradientShiftButton';
import SlideFillButton from '../demos/buttons/SlideFillButton';
import FlipTextButton from '../demos/buttons/FlipTextButton';
import GlowPulseButton from '../demos/buttons/GlowPulseButton';
import IconSlideButton from '../demos/buttons/IconSlideButton';
import SuccessMorphButton from '../demos/buttons/SuccessMorphButton';
import ProgressButton from '../demos/buttons/ProgressButton';
import PlayPauseMorphButton from '../demos/buttons/PlayPauseMorphButton';
import SendFlyButton from '../demos/buttons/SendFlyButton';
import CopyFeedbackButton from '../demos/buttons/CopyFeedbackButton';
import RefreshSpinButton from '../demos/buttons/RefreshSpinButton';
import ShareSpreadButton from '../demos/buttons/ShareSpreadButton';
import BorderDrawButton from '../demos/buttons/BorderDrawButton';
import ShadowLiftButton from '../demos/buttons/ShadowLiftButton';
import Tilt3dButton from '../demos/buttons/Tilt3dButton';
import ArrowNudgeButton from '../demos/buttons/ArrowNudgeButton';
import UnderlineSlideButton from '../demos/buttons/UnderlineSlideButton';
import DoubleLayerButton from '../demos/buttons/DoubleLayerButton';
import PressDepthButton from '../demos/buttons/PressDepthButton';
import KeyboardKeyButton from '../demos/buttons/KeyboardKeyButton';
import DisabledShakeButton from '../demos/buttons/DisabledShakeButton';
import BookmarkSaveButton from '../demos/buttons/BookmarkSaveButton';
import DownloadButton from '../demos/buttons/DownloadButton';
import FollowButton from '../demos/buttons/FollowButton';
import AddToCartButton from '../demos/buttons/AddToCartButton';
import MicRecordButton from '../demos/buttons/MicRecordButton';
import EyeToggleButton from '../demos/buttons/EyeToggleButton';
import ExpandFabButton from '../demos/buttons/ExpandFabButton';
import MoreOptionsButton from '../demos/buttons/MoreOptionsButton';
import SlideUnlockButton from '../demos/buttons/SlideUnlockButton';
import SwipeConfirmButton from '../demos/buttons/SwipeConfirmButton';
import SpringBounceButton from '../demos/buttons/SpringBounceButton';
import WobbleButton from '../demos/buttons/WobbleButton';
import ElasticStretchButton from '../demos/buttons/ElasticStretchButton';
import StarBurstButton from '../demos/buttons/StarBurstButton';
import SparkleButton from '../demos/buttons/SparkleButton';
import ScrollDownButton from '../demos/buttons/ScrollDownButton';
import LiquidRiseButton from '../demos/buttons/LiquidRiseButton';
import SkewSlideButton from '../demos/buttons/SkewSlideButton';
import GooeyMergeButton from '../demos/buttons/GooeyMergeButton';
import GradientBorderButton from '../demos/buttons/GradientBorderButton';
import IconBounceButton from '../demos/buttons/IconBounceButton';
import SpotlightFollowButton from '../demos/buttons/SpotlightFollowButton';
import ConfettiBurstButton from '../demos/buttons/ConfettiBurstButton';
import MorphPillButton from '../demos/buttons/MorphPillButton';
import Flip3dButton from '../demos/buttons/Flip3dButton';
import ExpandingRingButton from '../demos/buttons/ExpandingRingButton';
import ScrambleTextButton from '../demos/buttons/ScrambleTextButton';
import FoldCornerButton from '../demos/buttons/FoldCornerButton';
import RotatingHaloButton from '../demos/buttons/RotatingHaloButton';
import HeartbeatButton from '../demos/buttons/HeartbeatButton';
import SnakeBorderButton from '../demos/buttons/SnakeBorderButton';
import PowerGlowButton from '../demos/buttons/PowerGlowButton';
import ShutterFlashButton from '../demos/buttons/ShutterFlashButton';
import BellShakeButton from '../demos/buttons/BellShakeButton';
import UploadFlyButton from '../demos/buttons/UploadFlyButton';
import ChatPopButton from '../demos/buttons/ChatPopButton';
import type { Effect } from '../types';

/**
 * 按钮与触发器分类效果（第二轮 12 条）
 * 每条含 11 个字段；codeSnippet 为可独立运行的单文件 HTML/CSS/JS
 */
export const effectsButtons: Effect[] = [
  {
    id: 'ripple-follow-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '波纹跟随按钮',
    titleEn: 'Ripple Follow Button',
    description: '点击处生成圆形涟漪，从点击点扩散到 240px 并在 0.6s 内淡出。',
    demoComponent: RippleFollowButton,
    promptZh:
      '点击按钮时，以点击坐标为中心生成一个直径 12px 的圆形涟漪，0.6s 内用 easeOut 缓动放大到 240px 并淡出到透明；涟漪颜色为白色 50% 透明度，动画结束后从 DOM 移除；多次点击可叠加多个涟漪。',
    promptEn:
      'On click, spawn a 12px circular ripple centered on the click point; over 0.6s with easeOut easing, scale it to 240px and fade to transparent. The ripple is white at 50% opacity and removed from the DOM after the animation; rapid clicks stack multiple ripples.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { position: relative; overflow: hidden; border: 0; border-radius: 16px; padding: 14px 32px; background: #0284c7; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .ripple { position: absolute; width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,.5); transform: translate(-50%,-50%) scale(0); pointer-events: none; animation: rip .6s ease-out forwards; }
  @keyframes rip { to { transform: translate(-50%,-50%) scale(20); opacity: 0; } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">点击任意位置</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function (e) {
      var r = btn.getBoundingClientRect();
      var s = document.createElement('span');
      s.className = 'ripple';
      s.style.left = (e.clientX - r.left) + 'px';
      s.style.top = (e.clientY - r.top) + 'px';
      btn.appendChild(s);
      setTimeout(function () { s.remove(); }, 650);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'magnetic-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '磁吸按钮',
    titleEn: 'Magnetic Button',
    description: '光标靠近时按钮向光标方向吸附位移最大 12px，离开后弹簧回弹原位。',
    demoComponent: MagneticButton,
    promptZh:
      '光标在按钮周围 40px 范围内移动时，按钮向光标方向位移，位移量为光标到按钮中心距离的 0.3 倍，x/y 各钳制在 ±12px 内；光标离开后用 spring(stiffness:180, damping:14, mass:0.4) 回弹到原位；点击时 scale(0.94)。',
    promptEn:
      'While the cursor moves within 40px of the button, the button translates toward the cursor by 0.3x the cursor-to-center distance, clamped to ±12px on both axes. On leave, it springs back with spring(stiffness:180, damping:14, mass:0.4); on press it scales to 0.94.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .wrap { padding: 40px; }
  .btn { border: 0; border-radius: 999px; padding: 14px 32px; background: #171717; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: transform .35s cubic-bezier(.22, 1, .36, 1); will-change: transform; }
  .btn:active { transform: scale(.94) !important; }
</style>
</head>
<body>
  <div class="wrap" id="wrap"><button class="btn" type="button" id="btn">靠近我试试</button></div>
  <script>
    var wrap = document.getElementById('wrap');
    var btn = document.getElementById('btn');
    wrap.addEventListener('mousemove', function (e) {
      var r = wrap.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height / 2);
      var x = Math.max(-12, Math.min(12, dx * 0.3));
      var y = Math.max(-12, Math.min(12, dy * 0.3));
      btn.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    wrap.addEventListener('mouseleave', function () { btn.style.transform = 'translate(0,0)'; });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'check-draw-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '勾选描边按钮',
    titleEn: 'Check Draw Button',
    description: '点击后 SVG 勾选沿路径描画出来，按钮背景同步从白变绿，再点击复位。',
    demoComponent: CheckDrawButton,
    promptZh:
      '点击按钮切换选中态：选中时 SVG 勾选路径以 pathLength 0→1 在 0.45s 内用 easeInOut 描画出来，按钮背景在 300ms 内从白色过渡到 #22c55e，文字从“标记完成”变为“已完成”；再次点击反向复位。',
    promptEn:
      'On tap, toggle the checked state: when checked, the SVG check path draws in with pathLength 0 to 1 over 0.45s using easeInOut, the background transitions from white to #22c55e within 300ms, and the label changes from "Mark done" to "Done". Tapping again reverses it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { display: flex; align-items: center; gap: 10px; border: 1px solid #e5e5e5; border-radius: 16px; padding: 12px 24px; background: #fff; color: #262626; font: 600 15px/1 system-ui; cursor: pointer; transition: background .3s ease, color .3s ease; }
  .btn.on { background: #22c55e; border-color: #22c55e; color: #fff; }
  .btn svg path { stroke-dasharray: 30; stroke-dashoffset: 30; transition: stroke-dashoffset .45s ease-in-out; }
  .btn.on svg path { stroke-dashoffset: 0; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 12.5 L9.5 18 L20 6.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <span id="label">标记完成</span>
  </button>
  <script>
    var btn = document.getElementById('btn');
    var label = document.getElementById('label');
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('on');
      label.textContent = on ? '已完成' : '标记完成';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'loading-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '加载按钮',
    titleEn: 'Loading Button',
    description: '点击后按钮变加载态转圈 1.5s，再变成功勾显示 1.2s，随后自动回到初始态。',
    demoComponent: LoadingButton,
    promptZh:
      '点击按钮进入加载态：显示 16px 转圈 spinner（border 2px，白色 40% 底色 + 白色顶边，0.8s 一圈），文案变为“提交中…”并禁用点击；1.5s 后进入成功态，背景变 #22c55e，显示 ✓ 与“提交成功”；1.2s 后自动回到初始态。',
    promptEn:
      'On click, enter the loading state: show a 16px spinner (2px border, white at 40% opacity with a solid white top edge, one revolution per 0.8s), change the label to "Submitting…" and disable clicks. After 1.5s switch to success: background #22c55e with a ✓ and "Submitted". After 1.2s return to the idle state automatically.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 160px; border: 0; border-radius: 16px; padding: 14px 24px; background: #4f46e5; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: background .3s ease; }
  .btn.ok { background: #22c55e; }
  .btn:disabled { cursor: wait; }
  .spin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid rgba(255,255,255,.4); border-top-color: #fff; animation: sp .8s linear infinite; }
  @keyframes sp { to { transform: rotate(360deg); } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">提交</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      btn.disabled = true;
      btn.innerHTML = '<span class="spin"></span>提交中…';
      setTimeout(function () {
        btn.classList.add('ok');
        btn.textContent = '✓ 提交成功';
        setTimeout(function () {
          btn.classList.remove('ok');
          btn.textContent = '提交';
          btn.disabled = false;
        }, 1200);
      }, 1500);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'shine-sweep-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '流光扫过按钮',
    titleEn: 'Shine Sweep Button',
    description: '悬停时一道 60px 宽的光带以 35° 斜角在 0.7s 内从左扫到右。',
    demoComponent: ShineSweepButton,
    promptZh:
      '按钮常态为紫到品红的渐变背景；悬停时一道 60px 宽、白色 60% 透明度的光带以 skewX(-20deg) 的斜角，在 0.7s 内用 ease-out 从按钮左侧 -30% 平移到 110%，形成斜扫流光；鼠标离开后光带回到起点。',
    promptEn:
      'The button has a violet-to-fuchsia gradient by default. On hover, a 60px-wide light band at 60% white opacity, skewed -20deg, sweeps from -30% to 110% of the button width in 0.7s with ease-out easing; on mouse leave the band returns to its start position.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { position: relative; overflow: hidden; border: 0; border-radius: 16px; padding: 14px 32px; background: linear-gradient(90deg, #7c3aed, #d946ef); color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn .shine { position: absolute; top: 0; bottom: 0; left: -30%; width: 64px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.6), transparent); transform: skewX(-20deg); transition: left .7s ease-out; pointer-events: none; }
  .btn:hover .shine { left: 110%; }
</style>
</head>
<body>
  <button class="btn" type="button"><span style="position:relative;z-index:1">悬停看流光</span><span class="shine"></span></button>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'jelly-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '果冻按钮',
    titleEn: 'Jelly Button',
    description: '点击时按钮横向拉长、纵向压扁，像果冻一样在 0.55s 内抖动回弹。',
    demoComponent: JellyButton,
    promptZh:
      '点击按钮触发果冻形变：0.55s 内 scaleX 按 [1, 1.25, 0.9, 1.06, 1]、scaleY 按 [1, 0.8, 1.12, 0.96, 1] 同步变化，关键帧时间点为 [0, 0.25, 0.5, 0.75, 1]，用 easeOut 缓动；每次点击都重新播放完整形变。',
    promptEn:
      'On click, trigger a jelly squash: over 0.55s, scaleX follows [1, 1.25, 0.9, 1.06, 1] and scaleY follows [1, 0.8, 1.12, 0.96, 1] in sync, with keyframe times [0, 0.25, 0.5, 0.75, 1] and easeOut easing. Every click replays the full deformation.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #f43f5e; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn.jelly { animation: jelly .55s ease-out; }
  @keyframes jelly {
    0% { transform: scale(1, 1); }
    25% { transform: scale(1.25, .8); }
    50% { transform: scale(.9, 1.12); }
    75% { transform: scale(1.06, .96); }
    100% { transform: scale(1, 1); }
  }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">捏我一下</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      btn.classList.remove('jelly');
      void btn.offsetWidth;
      btn.classList.add('jelly');
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'like-burst-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '点赞粒子爆发',
    titleEn: 'Like Burst Button',
    description: '点击爱心放大到 1.4 回弹，同时 8 颗粒子沿放射方向飞出 56px 后淡出。',
    demoComponent: LikeBurstButton,
    promptZh:
      '点击爱心按钮：爱心在 0.4s 内放大到 1.4 再回弹到 1.0，颜色变红，计数 +1；同时生成 8 颗 5–10px 的玫瑰色圆形粒子，沿等角放射方向飞出 44–68px，0.65s 内用 easeOut 缩小到 0.4 倍并淡出；再次点击取消点赞，计数 -1，不产生粒子。',
    promptEn:
      'On tap, the heart scales to 1.4 and back to 1.0 within 0.4s, turns red, and the count increases by 1. At the same time, 8 rose-colored circular particles (5–10px) burst outward at equal angles, flying 44–68px and shrinking to 0.4x while fading out over 0.65s with easeOut. Tapping again unlikes, decrements the count, and emits no particles.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .row { display: flex; align-items: center; gap: 12px; font: 600 15px/1 system-ui; }
  .btn { position: relative; width: 48px; height: 48px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; color: #f43f5e; font-size: 24px; cursor: pointer; }
  .btn.liked { background: #f43f5e; color: #fff; animation: pop .4s ease-out; }
  @keyframes pop { 50% { transform: scale(1.4); } }
  .p { position: absolute; left: 50%; top: 50%; border-radius: 50%; background: #fb7185; pointer-events: none; animation: fly .65s ease-out forwards; }
  @keyframes fly { to { transform: translate(var(--dx), var(--dy)) scale(.4); opacity: 0; } }
</style>
</head>
<body>
  <div class="row"><button class="btn" type="button" id="btn">♥</button><span id="count">128</span></div>
  <script>
    var btn = document.getElementById('btn');
    var count = document.getElementById('count');
    var n = 128;
    btn.addEventListener('click', function () {
      var liked = btn.classList.toggle('liked');
      n += liked ? 1 : -1;
      count.textContent = n;
      if (!liked) return;
      for (var i = 0; i < 8; i++) {
        var a = (i / 8) * Math.PI * 2;
        var d = 44 + Math.random() * 24;
        var s = document.createElement('span');
        s.className = 'p';
        var sz = 5 + Math.random() * 5;
        s.style.width = sz + 'px';
        s.style.height = sz + 'px';
        s.style.setProperty('--dx', (Math.cos(a) * d) + 'px');
        s.style.setProperty('--dy', (Math.sin(a) * d) + 'px');
        btn.appendChild(s);
        (function (el) { setTimeout(function () { el.remove(); }, 700); })(s);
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
    id: 'hold-to-confirm',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '长按确认按钮',
    titleEn: 'Hold to Confirm Button',
    description: '按住 1.2s 环形进度从 0 填满到 100% 后触发确认，中途松开进度回落到 0。',
    demoComponent: HoldToConfirmButton,
    promptZh:
      '按住按钮开始计时：按钮内的 SVG 环形进度（半径 15.5px）在 1.2s 内用 stroke-dashoffset 从 0% 填满到 100%，中央数字同步显示百分比；按住满 1.2s 后触发确认，按钮变绿并显示 ✓；中途松开或移出则取消计时，进度立即回落到 0。',
    promptEn:
      'Press and hold to start: the SVG ring inside the button (radius 15.5px) fills from 0% to 100% via stroke-dashoffset over 1.2s, with the percentage shown in the center. Holding the full 1.2s confirms the action — the button turns green and shows a ✓. Releasing early or moving off cancels the timer and the progress snaps back to 0.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { display: flex; align-items: center; gap: 10px; border: 0; border-radius: 16px; padding: 10px 24px; background: #ef4444; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; user-select: none; transition: background .3s ease; }
  .btn.ok { background: #22c55e; }
  .ring { transform: rotate(-90deg); }
  .ring .fg { stroke-dasharray: 97.4; stroke-dashoffset: 97.4; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">
    <svg width="36" height="36" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/><circle class="ring fg" cx="18" cy="18" r="15.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><text x="18" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" id="pct">0%</text></svg>
    <span id="label">长按 1.2s 确认删除</span>
  </button>
  <script>
    var btn = document.getElementById('btn');
    var fg = document.querySelector('.fg');
    var pct = document.getElementById('pct');
    var label = document.getElementById('label');
    var raf = 0, start = 0, done = false;
    function tick(now) {
      var p = Math.min(1, (now - start) / 1200);
      fg.style.strokeDashoffset = 97.4 * (1 - p);
      pct.textContent = Math.round(p * 100) + '%';
      if (p >= 1) { done = true; btn.classList.add('ok'); pct.textContent = '✓'; label.textContent = '已确认 · 点我重置'; return; }
      raf = requestAnimationFrame(tick);
    }
    btn.addEventListener('pointerdown', function () {
      if (done) return;
      start = performance.now();
      raf = requestAnimationFrame(tick);
    });
    function cancel() {
      cancelAnimationFrame(raf);
      if (done) return;
      fg.style.strokeDashoffset = 97.4;
      pct.textContent = '0%';
    }
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('click', function () {
      if (!done) return;
      done = false;
      btn.classList.remove('ok');
      label.textContent = '长按 1.2s 确认删除';
      pct.textContent = '0%';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'split-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '分段按钮',
    titleEn: 'Split Button',
    description: '左侧主按钮执行默认新建动作，右侧箭头点击展开下拉菜单，菜单 0.18s 淡入下滑。',
    demoComponent: SplitButton,
    promptZh:
      '按钮分为左右两段：左侧主按钮点击直接执行默认动作“新建文档”；右侧箭头按钮点击展开下拉菜单，菜单在 0.18s 内用 easeOut 从上方 -6px 淡入下滑，箭头同步旋转 180°；点击菜单项执行对应动作并关闭菜单，点击外部区域也关闭菜单。',
    promptEn:
      'The button is split in two: the left main button directly runs the default action "New document"; the right arrow button opens a dropdown menu that fades and slides in from -6px above over 0.18s with easeOut while the arrow rotates 180°. Choosing a menu item runs it and closes the menu; clicking outside also closes it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .split { position: relative; display: flex; }
  .split button { border: 0; background: #4f46e5; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; padding: 12px 18px; }
  .split button:hover { background: #6366f1; }
  .main { border-radius: 12px 0 0 12px; }
  .arrow { border-radius: 0 12px 12px 0; border-left: 1px solid rgba(255,255,255,.3); padding: 12px 12px !important; }
  .arrow span { display: inline-block; transition: transform .2s ease; }
  .open .arrow span { transform: rotate(180deg); }
  .menu { position: absolute; right: 0; top: calc(100% + 8px); width: 176px; margin: 0; padding: 4px; list-style: none; background: #fff; border-radius: 12px; box-shadow: 0 12px 32px rgba(0,0,0,.15); opacity: 0; transform: translateY(-6px) scale(.98); pointer-events: none; transition: opacity .18s ease-out, transform .18s ease-out; }
  .open .menu { opacity: 1; transform: none; pointer-events: auto; }
  .menu button { display: block; width: 100%; text-align: left; background: none !important; color: #404040 !important; padding: 9px 12px !important; border-radius: 8px; font-weight: 500 !important; }
  .menu button:hover { background: #eef2ff !important; color: #4338ca !important; }
  .hint { margin-top: 16px; font-size: 13px; color: #737373; text-align: center; }
</style>
</head>
<body>
  <div>
    <div class="split" id="split">
      <button class="main" type="button" id="mainBtn">＋ 新建</button>
      <button class="arrow" type="button" id="arrowBtn" aria-expanded="false"><span>▾</span></button>
      <ul class="menu" id="menu">
        <li><button type="button">新建文档</button></li>
        <li><button type="button">新建文件夹</button></li>
        <li><button type="button">从模板创建</button></li>
        <li><button type="button">导入文件</button></li>
      </ul>
    </div>
    <p class="hint" id="hint">上次选择：新建文档</p>
  </div>
  <script>
    var split = document.getElementById('split');
    var arrow = document.getElementById('arrowBtn');
    var menu = document.getElementById('menu');
    var hint = document.getElementById('hint');
    arrow.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = split.classList.toggle('open');
      arrow.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      hint.textContent = '上次选择：' + e.target.textContent;
      split.classList.remove('open');
    });
    document.getElementById('mainBtn').addEventListener('click', function () { hint.textContent = '上次选择：新建文档'; });
    document.addEventListener('click', function () { split.classList.remove('open'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'icon-morph-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '图标形变按钮',
    titleEn: 'Icon Morph Button',
    description: '点击圆形按钮，加号旋转 45° 变成叉号，按钮颜色同步从蓝变红。',
    demoComponent: IconMorphButton,
    promptZh:
      '点击圆形按钮切换展开/收起：加号图标在 0.3s 内用 easeInOut 旋转 45° 变成叉号，同时按钮背景色在 0.3s 内从 #0284c7 过渡到 #ef4444；再次点击反向旋转回加号并恢复蓝色；点击时按钮 scale(0.9)。',
    promptEn:
      'On tap, toggle expand/collapse: the plus icon rotates 45° into a close icon over 0.3s with easeInOut, while the background transitions from #0284c7 to #ef4444 within 0.3s. Tapping again rotates it back to a plus and restores the blue; on press the button scales to 0.9.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { width: 48px; height: 48px; border: 0; border-radius: 50%; background: #0284c7; color: #fff; font-size: 26px; line-height: 1; cursor: pointer; transition: background .3s ease-in-out, transform .15s ease; box-shadow: 0 8px 20px rgba(2,132,199,.35); }
  .btn:active { transform: scale(.9); }
  .btn.open { background: #ef4444; }
  .btn span { display: inline-block; transition: transform .3s ease-in-out; }
  .btn.open span { transform: rotate(45deg); }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn" aria-label="展开"><span>＋</span></button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      var open = btn.classList.toggle('open');
      btn.setAttribute('aria-label', open ? '关闭' : '展开');
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'neon-glow-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '霓虹光晕按钮',
    titleEn: 'Neon Glow Button',
    description: '深色底上的青色描边按钮，悬停时辉光从 8px 扩到 28px 并叠加第二层外晕。',
    demoComponent: NeonGlowButton,
    promptZh:
      '按钮常态为深色底 #020617、青色描边 rgba(34,211,238,0.6)，带 8px 透明度 0.35 的辉光；悬停时在 0.3s 内用 ease-out 将辉光扩到 28px、透明度 0.8，并叠加一层 64px 透明度 0.4 的外晕，边框同步变亮到 #a5f3fc；点击时 scale(0.96)。',
    promptEn:
      'By default the button has a dark #020617 background, a cyan border at rgba(34,211,238,0.6), and an 8px glow at 0.35 opacity. On hover, over 0.3s with ease-out, the glow expands to 28px at 0.8 opacity plus a second 64px halo at 0.4 opacity, and the border brightens to #a5f3fc. On press it scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #020617; }
  .btn { border: 1px solid rgba(34,211,238,.6); border-radius: 12px; padding: 14px 32px; background: #020617; color: #67e8f9; font: 600 15px/1 system-ui; letter-spacing: .2em; cursor: pointer; box-shadow: 0 0 8px rgba(34,211,238,.35), inset 0 0 4px rgba(34,211,238,.15); transition: box-shadow .3s ease-out, border-color .3s ease-out, transform .15s ease; }
  .btn:hover { border-color: #a5f3fc; box-shadow: 0 0 28px rgba(34,211,238,.8), 0 0 64px rgba(34,211,238,.4), inset 0 0 12px rgba(34,211,238,.35); }
  .btn:active { transform: scale(.96); }
</style>
</head>
<body>
  <button class="btn" type="button">NEON 启动</button>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'countdown-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '倒计时按钮',
    titleEn: 'Countdown Button',
    description: '点击发送验证码后按钮进入 60s 倒计时，期间禁用并每秒刷新剩余秒数。',
    demoComponent: CountdownButton,
    promptZh:
      '点击“获取验证码”后按钮进入倒计时态：禁用点击，背景变 #e5e5e5、文字变 #a3a3a3，文案变为“重新发送 (60s)”并每秒减 1；倒计时归零后自动恢复可点击的初始态，背景回 #0284c7。',
    promptEn:
      'On tap, the button enters a 60-second countdown: it becomes disabled, the background turns #e5e5e5 with #a3a3a3 text, and the label becomes "Resend (60s)" decreasing by 1 every second. When the countdown reaches zero it automatically returns to the clickable idle state with background #0284c7.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; }
  .btn { width: 176px; border: 0; border-radius: 16px; padding: 14px 24px; background: #0284c7; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: background .3s ease, color .3s ease; }
  .btn:disabled { background: #e5e5e5; color: #a3a3a3; cursor: not-allowed; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">获取验证码</button>
  <script>
    var btn = document.getElementById('btn');
    var left = 0;
    var timer = null;
    btn.addEventListener('click', function () {
      if (left > 0) return;
      left = 60;
      btn.disabled = true;
      btn.textContent = '重新发送 (60s)';
      timer = setInterval(function () {
        left -= 1;
        if (left <= 0) {
          clearInterval(timer);
          btn.disabled = false;
          btn.textContent = '获取验证码';
          return;
        }
        btn.textContent = '重新发送 (' + left + 's)';
      }, 1000);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'gradient-shift-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '渐变流动按钮',
    titleEn: 'Gradient Shift Button',
    description: '渐变带每 2.2s 从左向右流动一圈，悬停与点击均有反馈。',
    demoComponent: GradientShiftButton,
    promptZh:
      '按钮常态为靛蓝底色；其上的渐变带（靛蓝 #6366f1 → 粉 #ec4899 → 琥珀 #f59e0b → 靛蓝，背景尺寸 200%）每 2.2s 以 linear 匀速从左向右流动一圈并无限循环；点击时按钮 scale(0.97)。',
    promptEn:
      'The button has an indigo base; a gradient band (indigo #6366f1 to pink #ec4899 to amber #f59e0b to indigo, 200% background size) flows left to right once every 2.2s with linear easing, looping forever. On press the button scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; overflow: hidden; border: 0; border-radius: 16px; padding: 14px 32px; background: #4f46e5; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .flow { position: absolute; inset: 0; background: linear-gradient(90deg, #6366f1, #ec4899, #f59e0b, #6366f1); background-size: 200% 100%; animation: fl 2.2s linear infinite; }
  @keyframes fl { from { transform: translateX(-50%); } to { transform: translateX(0); } }
  .btn .lbl { position: relative; z-index: 1; }
</style>
</head>
<body>
  <button class="btn" type="button"><span class="flow"></span><span class="lbl">开始体验</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slide-fill-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '滑动填充按钮',
    titleEn: 'Slide Fill Button',
    description: '悬停时翠绿填充色 0.35s 从左滑满按钮，文字同步变白。',
    demoComponent: SlideFillButton,
    promptZh:
      '悬停时填充色从按钮左侧以 easeOut 在 0.35s 内横向滑满整个按钮，文字颜色同步在 0.3s 内由彩色变白；鼠标离开后填充在 0.35s 内滑回左侧；点击时按钮 scale(0.97)。',
    promptEn:
      'On hover, a fill color slides in from the left and covers the whole button in 0.35s with easeOut, while the label turns white within 0.3s. On leave the fill slides back left in 0.35s; on press the button scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; overflow: hidden; border: 2px solid #10b981; border-radius: 16px; padding: 14px 32px; background: #fff; color: #10b981; font: 600 15px/1 system-ui; cursor: pointer; }
  .fill { position: absolute; inset: 0; background: #10b981; transform: translateX(-101%); transition: transform .35s ease-out; }
  .btn:hover .fill { transform: translateX(0); }
  .btn .lbl { position: relative; z-index: 1; transition: color .3s ease; }
  .btn:hover .lbl { color: #fff; }
</style>
</head>
<body>
  <button class="btn" type="button"><span class="fill"></span><span>了解更多</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flip-text-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '文字翻转按钮',
    titleEn: 'Flip Text Button',
    description: '悬停时文字 0.3s 向上翻出第二行琥珀色文案。',
    demoComponent: FlipTextButton,
    promptZh:
      '悬停时两行文案整体在 0.3s 内用 easeInOut 向上平移 22px，第一行滑出、第二行（琥珀色）滑入；鼠标离开后 0.3s 反向复位；点击时按钮 scale(0.96)。',
    promptEn:
      'On hover, the two-line label slides up 22px in 0.3s with easeInOut: the first line slides out and the second line (amber) slides in. On leave it reverses in 0.3s; on press the button scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { overflow: hidden; border: 0; border-radius: 16px; padding: 0 32px; height: 48px; background: #171717; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .flip { display: block; transition: transform .3s ease-in-out; }
  .flip span { display: block; height: 48px; line-height: 48px; }
  .flip span:last-child { color: #fcd34d; }
  .btn:hover .flip { transform: translateY(-48px); }
</style>
</head>
<body>
  <button class="btn" type="button"><span class="flip"><span>查看详情</span><span>立即进入 →</span></span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'glow-pulse-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '辉光脉冲按钮',
    titleEn: 'Glow Pulse Button',
    description: '紫色辉光每 1.8s 呼吸一次，从 0 扩到 32px 再收回。',
    demoComponent: GlowPulseButton,
    promptZh:
      '按钮无需交互即持续呼吸：紫色辉光每 1.8s 以 easeInOut 从 0px 扩到 32px（透明度 0.65）再收回 0px，无限循环；点击时按钮 scale(0.96)。',
    promptEn:
      'The button breathes on its own: a purple glow expands from 0px to 32px (0.65 opacity) and back every 1.8s with easeInOut, looping forever. On press the button scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #9333ea; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; animation: pulse 1.8s ease-in-out infinite; }
  @keyframes pulse { 0%, 100% { box-shadow: 0 0 0 rgba(168,85,247,0); } 50% { box-shadow: 0 0 32px rgba(168,85,247,.65); } }
</style>
</head>
<body>
  <button class="btn" type="button">开始创作</button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'icon-slide-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '图标滑动按钮',
    titleEn: 'Icon Slide Button',
    description: '悬停时右侧箭头图标 0.25s 向右滑 6px。',
    demoComponent: IconSlideButton,
    promptZh:
      '悬停时按钮右侧图标在 0.25s 内用 easeOut 向右平移 6px，鼠标离开后 0.25s 滑回原位；点击时按钮整体 scale(0.97)。',
    promptEn:
      'On hover, the icon on the right slides 6px to the right in 0.25s with easeOut, and slides back in 0.25s on leave. On press the whole button scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: flex; align-items: center; gap: 8px; border: 0; border-radius: 16px; padding: 14px 32px; background: #0d9488; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn .ic { display: inline-block; transition: transform .25s ease-out; }
  .btn:hover .ic { transform: translateX(6px); }
</style>
</head>
<body>
  <button class="btn" type="button"><span>下一步</span><span class="ic">→</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'success-morph-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '成功形变按钮',
    titleEn: 'Success Morph Button',
    description: '点击后 0.35s 从 168px 胶囊缩成 56px 圆形并变绿打勾。',
    demoComponent: SuccessMorphButton,
    promptZh:
      '点击后按钮在 0.35s 内用 easeInOut 从宽 168px 的胶囊缩成宽 56px 的圆形，背景同步从 #2563eb 过渡到 #16a34a，文字淡出、✓ 从 scale(0) 放大出现；1.6s 后自动恢复原状。',
    promptEn:
      'On click, the button morphs over 0.35s with easeInOut from a 168px-wide pill into a 56px circle, the background shifting from #2563eb to #16a34a, the label fading out and a ✓ scaling in from 0. It returns to normal after 1.6s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { width: 168px; height: 48px; border: 0; border-radius: 999px; background: #2563eb; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: width .35s ease-in-out, background .35s ease-in-out, border-radius .35s ease-in-out; }
  .btn.ok { width: 56px; background: #16a34a; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">提交订单</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      if (btn.classList.contains('ok')) return;
      btn.classList.add('ok');
      btn.textContent = '✓';
      setTimeout(function () { btn.classList.remove('ok'); btn.textContent = '提交订单'; }, 1600);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'progress-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '进度按钮',
    titleEn: 'Progress Button',
    description: '点击后绿色进度条每 40ms 涨 2%，约 2s 跑满 100%。',
    demoComponent: ProgressButton,
    promptZh:
      '点击后按钮内的绿色进度条从 0% 开始，每 40ms 增加 2%，约 2s 跑满 100%，文案同步显示百分比；跑满后文案变为“✓ 已完成”，再次点击重新开始。',
    promptEn:
      'On click, the green progress bar inside the button starts at 0% and grows 2% every 40ms, reaching 100% in about 2s, with the label showing the percentage live. At 100% the label becomes "✓ Done"; clicking again restarts it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 224px; height: 48px; overflow: hidden; border: 0; border-radius: 16px; background: #e5e5e5; color: #262626; font: 600 15px/1 system-ui; cursor: pointer; }
  .bar { position: absolute; top: 0; bottom: 0; left: 0; width: 0; background: #10b981; transition: width .1s linear; }
  .btn .lbl { position: relative; z-index: 1; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="bar" id="bar"></span><span class="lbl" id="label">开始上传</span></button>
  <script>
    var btn = document.getElementById('btn');
    var bar = document.getElementById('bar');
    var label = document.getElementById('label');
    var p = 0, id = null;
    btn.addEventListener('click', function () {
      if (id) return;
      p = 0;
      id = setInterval(function () {
        p += 2;
        if (p >= 100) { p = 100; clearInterval(id); id = null; label.textContent = '✓ 已完成'; }
        else { label.textContent = '进行中 ' + p + '%'; }
        bar.style.width = p + '%';
      }, 40);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'play-pause-morph-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '播放暂停形变按钮',
    titleEn: 'Play Pause Morph Button',
    description: '点击在播放三角与跳动暂停双杠之间切换。',
    demoComponent: PlayPauseMorphButton,
    promptZh:
      '点击圆形按钮切换播放/暂停：播放态显示两条竖杠并以 0.7s 为周期上下跳动（scaleY 在 1 与 1.4 之间循环），暂停态显示向右的三角形，图标切换用 0.2s 的 scale 从 0.8 放大到 1；点击时按钮 scale(0.9)。',
    promptEn:
      'Tap the round button to toggle play/pause: the playing state shows two vertical bars bouncing with scaleY between 1 and 1.4 on a 0.7s loop, the paused state shows a right-pointing triangle, and the icon scales from 0.8 to 1 in 0.2s. On press the button scales to 0.9.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { width: 56px; height: 56px; border: 0; border-radius: 50%; background: #f43f5e; color: #fff; font-size: 20px; cursor: pointer; transition: transform .15s ease; }
  .btn:active { transform: scale(.9); }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">▶</button>
  <script>
    var btn = document.getElementById('btn');
    var playing = false;
    btn.addEventListener('click', function () { playing = !playing; btn.textContent = playing ? '❚❚' : '▶'; });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'send-fly-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '发送飞行动画按钮',
    titleEn: 'Send Fly Button',
    description: '点击纸飞机 0.55s 向右上方飞出淡出，文案变已发送。',
    demoComponent: SendFlyButton,
    promptZh:
      '点击后纸飞机图标在 0.55s 内用 easeIn 向右平移 72px、向上平移 36px，同时旋转 12° 并淡出到透明，文案同步变为“已发送 ✓”；1.4s 后图标从原位淡入复位。',
    promptEn:
      'On click, the paper-plane icon flies 72px right and 36px up over 0.55s with easeIn, rotating 12° and fading to transparent, while the label becomes "Sent ✓". After 1.4s the icon fades back in at its start position.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: flex; align-items: center; gap: 8px; overflow: hidden; border: 0; border-radius: 16px; padding: 14px 32px; background: #0284c7; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn .pl { display: inline-block; transition: transform .55s ease-in, opacity .55s ease-in; }
  .btn.sent .pl { transform: translate(72px, -36px) rotate(12deg); opacity: 0; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="pl">✈</span><span id="label">发送消息</span></button>
  <script>
    var btn = document.getElementById('btn');
    var label = document.getElementById('label');
    btn.addEventListener('click', function () {
      if (btn.classList.contains('sent')) return;
      btn.classList.add('sent');
      label.textContent = '已发送 ✓';
      setTimeout(function () { btn.classList.remove('sent'); label.textContent = '发送消息'; }, 1400);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'copy-feedback-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '复制反馈按钮',
    titleEn: 'Copy Feedback Button',
    description: '点击图标 0.2s 变 ✓ 并变绿，1.6s 后自动复位。',
    demoComponent: CopyFeedbackButton,
    promptZh:
      '点击后图标在 0.2s 内从 scale(0.6) 放大到 1 并由 ⧉ 变为 ✓，按钮背景在 0.2s 内从白变绿 #16a34a，文案变为“已复制到剪贴板”；1.6s 后自动恢复初始态。',
    promptEn:
      'On click, the icon scales from 0.6 to 1 in 0.2s and changes from ⧉ to ✓, the background turns green #16a34a within 0.2s, and the label becomes "Copied to clipboard". It reverts automatically after 1.6s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: flex; align-items: center; gap: 8px; border: 1px solid #d4d4d4; border-radius: 16px; padding: 12px 24px; background: #fff; color: #404040; font: 600 15px/1 system-ui; cursor: pointer; transition: background .2s ease, border-color .2s ease, color .2s ease; }
  .btn.ok { background: #16a34a; border-color: #16a34a; color: #fff; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span id="ic">⧉</span><span id="label">复制链接</span></button>
  <script>
    var btn = document.getElementById('btn');
    var ic = document.getElementById('ic');
    var label = document.getElementById('label');
    btn.addEventListener('click', function () {
      btn.classList.add('ok');
      ic.textContent = '✓';
      label.textContent = '已复制到剪贴板';
      setTimeout(function () { btn.classList.remove('ok'); ic.textContent = '⧉'; label.textContent = '复制链接'; }, 1600);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'refresh-spin-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '刷新旋转按钮',
    titleEn: 'Refresh Spin Button',
    description: '每次点击刷新图标顺时针转 360°，耗时 0.6s。',
    demoComponent: RefreshSpinButton,
    promptZh:
      '每次点击刷新图标顺时针旋转 360°，耗时 0.6s，用 easeInOut 缓动，右侧计数 +1；连续点击可连续旋转，点击时按钮 scale(0.92)。',
    promptEn:
      'Each click spins the refresh icon 360° clockwise over 0.6s with easeInOut easing, and the counter beside it increases by 1. Rapid clicks spin it repeatedly; on press the button scales to 0.92.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { width: 48px; height: 48px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; color: #404040; font-size: 22px; cursor: pointer; }
  .btn .ic { display: inline-block; transition: transform .6s ease-in-out; }
  .btn.spin .ic { transform: rotate(360deg); }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="ic">↻</span></button><span id="n">已刷新 0 次</span>
  <script>
    var btn = document.getElementById('btn');
    var n = document.getElementById('n');
    var c = 0;
    btn.addEventListener('click', function () {
      btn.classList.remove('spin');
      void btn.offsetWidth;
      btn.classList.add('spin');
      c += 1;
      n.textContent = '已刷新 ' + c + ' 次';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'share-spread-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '分享扩散按钮',
    titleEn: 'Share Spread Button',
    description: '点击分享，3 个渠道按钮依次延迟 0.06s 弹出。',
    demoComponent: ShareSpreadButton,
    promptZh:
      '点击分享按钮展开 3 个渠道按钮（邮件、微信、链接）：容器在 0.25s 内从下方 12px 淡入上滑，3 个按钮依次延迟 0.06s 用 spring(stiffness:400, damping:18) 从 scale(0) 弹出；主按钮同时旋转 45°，再次点击收起。',
    promptEn:
      'Tap the share button to spread out 3 channel buttons (Email, WeChat, Link): the row fades and slides up from 12px below in 0.25s, and the 3 buttons pop in from scale(0) with a spring (stiffness:400, damping:18), staggered by 0.06s. The main button rotates 45°; tapping again collapses them.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 8px; margin-bottom: 12px; opacity: 0; transform: translateY(12px); transition: opacity .25s ease, transform .25s ease; }
  .row.open { opacity: 1; transform: none; }
  .chip { border: 1px solid #e5e5e5; border-radius: 999px; padding: 6px 12px; background: #fff; color: #404040; font: 500 12px/1 system-ui; cursor: pointer; }
  .btn { border: 0; border-radius: 999px; padding: 12px 24px; background: #171717; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div style="display:flex;flex-direction:column;align-items:center"><div class="row" id="row"><button class="chip" type="button">✉ 邮件</button><button class="chip" type="button">◐ 微信</button><button class="chip" type="button">↗ 链接</button></div><button class="btn" type="button" id="btn">↗ 分享</button></div>
  <script>
    var btn = document.getElementById('btn');
    var row = document.getElementById('row');
    btn.addEventListener('click', function () { row.classList.toggle('open'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'border-draw-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '描边环绕按钮',
    titleEn: 'Border Draw Button',
    description: '悬停时蓝色描边 0.6s 沿矩形边缘描画一圈。',
    demoComponent: BorderDrawButton,
    promptZh:
      '悬停时蓝色描边（#0284c7，2.5px）沿按钮矩形边缘以 pathLength 0→1 在 0.6s 内用 easeInOut 描画一圈；鼠标离开后描边反向擦除；点击时按钮 scale(0.97)。',
    promptEn:
      'On hover, a blue outline (#0284c7, 2.5px) draws itself around the button rectangle with pathLength 0 to 1 over 0.6s using easeInOut. On leave it erases in reverse; on press the button scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 192px; height: 48px; border: 0; border-radius: 16px; background: #fff; color: #262626; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn svg rect { stroke-dasharray: 480; stroke-dashoffset: 480; transition: stroke-dashoffset .6s ease-in-out; }
  .btn:hover svg rect { stroke-dashoffset: 0; }
</style>
</head>
<body>
  <button class="btn" type="button"><svg viewBox="0 0 200 48" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><rect x="2" y="2" width="196" height="44" rx="14" fill="none" stroke="#0284c7" stroke-width="2.5"/></svg><span style="position:relative;z-index:1">悬停描边</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'shadow-lift-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '阴影抬升按钮',
    titleEn: 'Shadow Lift Button',
    description: '悬停 0.25s 上浮 6px，阴影扩到 18px/30px。',
    demoComponent: ShadowLiftButton,
    promptZh:
      '悬停时按钮在 0.25s 内用 easeOut 向上浮起 6px，阴影同步从 0 4px 12px 扩到 0 18px 30px（透明度 0.22）；点击时回落到 -2px 并 scale(0.97)。',
    promptEn:
      'On hover, the button lifts 6px in 0.25s with easeOut while its shadow grows from 0 4px 12px to 0 18px 30px (0.22 opacity). On press it settles back to -2px and scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #fff; color: #262626; font: 600 15px/1 system-ui; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.12); transition: transform .25s ease-out, box-shadow .25s ease-out; }
  .btn:hover { transform: translateY(-6px); box-shadow: 0 18px 30px rgba(0,0,0,.22); }
  .btn:active { transform: translateY(-2px) scale(.97); }
</style>
</head>
<body>
  <button class="btn" type="button">悬停抬升</button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tilt-3d-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '3D倾斜按钮',
    titleEn: 'Tilt 3D Button',
    description: '光标移动时按钮带 600px 透视倾斜，最大 18° 跟随。',
    demoComponent: Tilt3dButton,
    promptZh:
      '光标在按钮上移动时，按钮绕 X/Y 轴倾斜跟随光标：倾斜角为光标到中心偏移的 18 倍，x/y 各钳制在 ±18° 内，带 600px 透视，响应过渡 0.15s；光标离开后 0.15s 回正；点击时 scale(0.96)。',
    promptEn:
      'As the cursor moves over the button, it tilts around the X/Y axes to follow it: the tilt angle is 18x the cursor offset from center, clamped to ±18° on each axis, with 600px perspective and a 0.15s response. On leave it straightens in 0.15s; on press it scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: linear-gradient(135deg, #0ea5e9, #7c3aed); color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: transform .15s ease-out; transform-style: preserve-3d; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">移动光标倾斜我</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('mousemove', function (e) {
      var b = btn.getBoundingClientRect();
      var px = (e.clientX - b.left) / b.width - 0.5;
      var py = (e.clientY - b.top) / b.height - 0.5;
      btn.style.transform = 'perspective(600px) rotateX(' + (-py * 18) + 'deg) rotateY(' + (px * 18) + 'deg)';
    });
    btn.addEventListener('mouseleave', function () { btn.style.transform = 'perspective(600px)'; });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'arrow-nudge-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '箭头位移按钮',
    titleEn: 'Arrow Nudge Button',
    description: '悬停时右侧箭头 0.25s 向右平移 5px。',
    demoComponent: ArrowNudgeButton,
    promptZh:
      '悬停时按钮右侧箭头在 0.25s 内用 easeOut 向右平移 5px，离开后 0.25s 回位；点击时按钮整体 scale(0.97)。',
    promptEn:
      'On hover, the arrow on the right slides 5px to the right in 0.25s with easeOut and returns in 0.25s on leave. On press the whole button scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: flex; align-items: center; gap: 8px; border: 0; border-radius: 16px; padding: 14px 32px; background: #171717; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn .ar { display: inline-block; transition: transform .25s ease-out; }
  .btn:hover .ar { transform: translateX(5px); }
</style>
</head>
<body>
  <button class="btn" type="button"><span>继续</span><span class="ar">→</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'underline-slide-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '下划线滑入按钮',
    titleEn: 'Underline Slide Button',
    description: '悬停 0.3s 底部下划线从左向右长满。',
    demoComponent: UnderlineSlideButton,
    promptZh:
      '悬停时按钮底部 2px 天蓝下划线从 scaleX(0) 在 0.3s 内用 easeOut 从左向右长满到 100% 宽度；离开后 0.3s 从右向左缩回；点击时按钮 scale(0.97)。',
    promptEn:
      'On hover, a 2px sky-blue underline at the bottom grows from scaleX(0) to full width in 0.3s with easeOut, expanding left to right. On leave it shrinks back in 0.3s; on press the button scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; border: 0; border-radius: 12px; padding: 14px 32px 14px 32px; background: #fff; color: #262626; font: 600 15px/1 system-ui; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,.1); }
  .btn .ul { position: absolute; bottom: 8px; left: 24px; right: 24px; height: 2px; background: #0284c7; transform: scaleX(0); transform-origin: left; transition: transform .3s ease-out; }
  .btn:hover .ul { transform: scaleX(1); }
</style>
</head>
<body>
  <button class="btn" type="button"><span>阅读文章</span><span class="ul"></span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'double-layer-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '双层叠影按钮',
    titleEn: 'Double Layer Button',
    description: '悬停时底层浅色块 0.25s 向右下错位 7px。',
    demoComponent: DoubleLayerButton,
    promptZh:
      '按钮由上下两层同色系色块叠成：悬停时底层浅色块在 0.25s 内用 easeOut 向右下错位 7px，露出双层叠影；离开后 0.25s 对齐复位；点击时按钮 scale(0.96)。',
    promptEn:
      'The button is two same-family color layers stacked: on hover, the lighter bottom layer shifts 7px down-right in 0.25s with easeOut, revealing a double-layer shadow. On leave it realigns in 0.25s; on press the button scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; border: 0; border-radius: 16px; padding: 14px 32px; background: #f43f5e; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn::before { content: ""; position: absolute; inset: 0; border-radius: 16px; background: #fb7185; z-index: -1; transition: transform .25s ease-out; }
  .btn:hover::before { transform: translate(7px, 7px); }
</style>
</head>
<body>
  <button class="btn" type="button">双层按钮</button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'press-depth-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '按压下沉按钮',
    titleEn: 'Press Depth Button',
    description: '按压 0.12s 下沉 5px，底部阴影从 6px 压到 1px。',
    demoComponent: PressDepthButton,
    promptZh:
      '常态按钮带 6px 底部实色阴影，像立在桌面上；按压时在 0.12s 内下沉 5px，阴影同步压到 1px，像被真实按下；松开后 0.12s 弹回原位。',
    promptEn:
      'At rest the button carries a 6px solid bottom shadow, like it sits on a surface. On press it sinks 5px in 0.12s while the shadow compresses to 1px, like a real key press; on release it springs back in 0.12s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #f59e0b; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; box-shadow: 0 6px 0 rgba(0,0,0,.25); transition: transform .12s ease, box-shadow .12s ease; }
  .btn:active { transform: translateY(5px); box-shadow: 0 1px 0 rgba(0,0,0,.25); }
</style>
</head>
<body>
  <button class="btn" type="button">按下去试试</button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'keyboard-key-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '键盘按键按钮',
    titleEn: 'Keyboard Key Button',
    description: '像真实键帽：按压 0.08s 下沉 3px，计数 +1。',
    demoComponent: KeyboardKeyButton,
    promptZh:
      '按钮做成键盘键帽：常态带 4px 底部阴影，按压时在 0.08s 内下沉 3px、阴影压到 1px，松开立即弹回；每次点击右侧计数 +1。',
    promptEn:
      'The button is a keyboard keycap: at rest it has a 4px bottom shadow; on press it sinks 3px in 0.08s with the shadow compressing to 1px, then springs back on release. Each click increments the counter beside it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .key { width: 48px; height: 48px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; color: #262626; font: 700 18px/1 system-ui; cursor: pointer; box-shadow: 0 4px 0 rgba(0,0,0,.3); transition: transform .08s ease, box-shadow .08s ease; }
  .key:active { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0,0,0,.3); }
</style>
</head>
<body>
  <button class="key" type="button" id="key">A</button><span id="n">按了 0 次</span>
  <script>
    var key = document.getElementById('key');
    var n = document.getElementById('n');
    var c = 0;
    key.addEventListener('click', function () { c += 1; n.textContent = '按了 ' + c + ' 次'; });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'disabled-shake-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '禁用抖动按钮',
    titleEn: 'Disabled Shake Button',
    description: '禁用的按钮被点时 0.4s 左右抖动提示不可用。',
    demoComponent: DisabledShakeButton,
    promptZh:
      '按钮处于禁用态（灰底 #e5e5e5、灰字 #a3a3a3、not-allowed 光标）；每次点击它都在 0.4s 内按 x=[0,-9,9,-6,6,0] 左右抖动一次，提示当前不可用，位置始终回到原点。',
    promptEn:
      'The button is disabled (grey #e5e5e5 background, #a3a3a3 text, not-allowed cursor). Each click shakes it left-right over 0.4s with x=[0,-9,9,-6,6,0] to signal it cannot be used, always returning to its start position.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #e5e5e5; color: #a3a3a3; font: 600 15px/1 system-ui; cursor: not-allowed; }
  .btn.shake { animation: sh .4s ease; }
  @keyframes sh { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-9px); } 40% { transform: translateX(9px); } 60% { transform: translateX(-6px); } 80% { transform: translateX(6px); } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">提交（未填完）</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () { btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bookmark-save-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '收藏保存按钮',
    titleEn: 'Bookmark Save Button',
    description: '点击星星 0.4s 放大 1.5 倍摇摆，按钮变琥珀色。',
    demoComponent: BookmarkSaveButton,
    promptZh:
      '点击切换收藏态：收藏时星星在 0.4s 内放大到 1.5 倍并带 -12° 摇摆后回正，按钮背景在 0.3s 内从白变琥珀 #f59e0b，文案变“已收藏”；再点取消恢复空心星。',
    promptEn:
      'Tap to toggle the saved state: when saved, the star scales to 1.5x with a -12° wobble over 0.4s and settles, the background turns amber #f59e0b within 0.3s, and the label becomes "Saved". Tapping again restores the hollow star.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: flex; align-items: center; gap: 8px; border: 1px solid #d4d4d4; border-radius: 16px; padding: 12px 24px; background: #fff; color: #404040; font: 600 15px/1 system-ui; cursor: pointer; transition: background .3s ease, border-color .3s ease, color .3s ease; }
  .btn.on { background: #f59e0b; border-color: #f59e0b; color: #fff; }
  .btn .st { display: inline-block; color: #f59e0b; transition: transform .4s ease; }
  .btn.on .st { color: #fff; transform: scale(1.4) rotate(-12deg); }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="st" id="st">☆</span><span id="label">收藏文章</span></button>
  <script>
    var btn = document.getElementById('btn');
    var st = document.getElementById('st');
    var label = document.getElementById('label');
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('on');
      st.textContent = on ? '★' : '☆';
      label.textContent = on ? '已收藏' : '收藏文章';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'download-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '下载进度按钮',
    titleEn: 'Download Button',
    description: '点击下载，进度每 50ms 涨 3%，约 1.7s 完成。',
    demoComponent: DownloadButton,
    promptZh:
      '点击后按钮内深色进度条从 0% 开始，每 50ms 增加 3%，约 1.7s 跑满 100%，文案同步显示“↓ 下载中 百分比”；跑满后变为“✓ 下载完成”，再次点击重新下载。',
    promptEn:
      'On click, a darker progress bar inside the button starts at 0% and grows 3% every 50ms, reaching 100% in about 1.7s, with the label showing "↓ Downloading percentage" live. At 100% it becomes "✓ Download complete"; clicking again restarts the download.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 240px; height: 48px; overflow: hidden; border: 0; border-radius: 16px; background: #0284c7; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .bar { position: absolute; top: 0; bottom: 0; left: 0; width: 0; background: rgba(7,89,133,.6); transition: width .1s linear; }
  .btn .lbl { position: relative; z-index: 1; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="bar" id="bar"></span><span class="lbl" id="label">下载文件</span></button>
  <script>
    var btn = document.getElementById('btn');
    var bar = document.getElementById('bar');
    var label = document.getElementById('label');
    var p = 0, id = null;
    btn.addEventListener('click', function () {
      if (id) return;
      p = 0;
      id = setInterval(function () {
        p += 3;
        if (p >= 100) { p = 100; clearInterval(id); id = null; label.textContent = '✓ 下载完成'; }
        else { label.textContent = '↓ 下载中 ' + p + '%'; }
        bar.style.width = p + '%';
      }, 50);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'follow-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '关注按钮',
    titleEn: 'Follow Button',
    description: '点击 0.25s 在红底关注与灰底已关注之间切换。',
    demoComponent: FollowButton,
    promptZh:
      '点击切换关注态：未关注时红底 #ef4444 白字“+ 关注”，关注后在 0.25s 内过渡到灰底 #e5e5e5、深灰字“✓ 已关注”；再点取消关注恢复红底；点击时 scale(0.95)。',
    promptEn:
      'Tap to toggle follow: unfollowed is a red #ef4444 button reading "+ Follow"; followed transitions within 0.25s to a grey #e5e5e5 background with dark-grey "✓ Following" text. Tapping again restores red; on press it scales to 0.95.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 999px; padding: 10px 28px; background: #ef4444; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: background .25s ease, color .25s ease; }
  .btn.on { background: #e5e5e5; color: #525252; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">+ 关注</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('on');
      btn.textContent = on ? '✓ 已关注' : '+ 关注';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'add-to-cart-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '加入购物车按钮',
    titleEn: 'Add to Cart Button',
    description: '点击橙色圆点 0.6s 向上飞出消失，购物车计数 +1。',
    demoComponent: AddToCartButton,
    promptZh:
      '点击加入购物车：一个 12px 橙色圆点从按钮右上角在 0.6s 内用 easeOut 向上飞 36px 并缩小到 0.6 倍淡出，右侧购物车计数同步 +1；每次点击都重新飞出一个圆点。',
    promptEn:
      'On click, a 12px orange dot flies 36px upward from the button top-right over 0.6s with easeOut, shrinking to 0.6x and fading out, while the cart counter beside it increments by 1. Every click launches a fresh dot.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; border: 0; border-radius: 16px; padding: 12px 24px; background: #f97316; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .dot { position: absolute; top: -4px; right: 8px; width: 12px; height: 12px; border-radius: 50%; background: #f97316; animation: up .6s ease-out forwards; }
  @keyframes up { to { transform: translateY(-36px) scale(.6); opacity: 0; } }
  .cart { display: inline-block; margin-left: 16px; border-radius: 999px; padding: 4px 12px; background: #171717; color: #fff; font: 600 12px/1.6 system-ui; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">🛒 加入购物车</button><span class="cart" id="cart">购物车 0</span>
  <script>
    var btn = document.getElementById('btn');
    var cart = document.getElementById('cart');
    var n = 0;
    btn.addEventListener('click', function () {
      n += 1;
      cart.textContent = '购物车 ' + n;
      var d = document.createElement('span');
      d.className = 'dot';
      btn.appendChild(d);
      setTimeout(function () { d.remove(); }, 650);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'mic-record-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '录音按钮',
    titleEn: 'Record Mic Button',
    description: '点击红点每 1s 呼吸一次并开始计时，再点停止。',
    demoComponent: MicRecordButton,
    promptZh:
      '点击开始录音：按钮内红点以 1s 为周期在 scale(1↔1.35)、透明度(1↔0.6) 之间呼吸，右侧计时每秒 +1；再次点击停止录音，红点变回 ♪，文案显示已录秒数。',
    promptEn:
      'Tap to start recording: a red dot inside the button breathes on a 1s cycle, scaling between 1 and 1.35 with opacity between 1 and 0.6, while the timer beside it counts up each second. Tap again to stop: the dot returns to ♪ and the label shows the recorded seconds.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { width: 56px; height: 56px; border: 0; border-radius: 50%; background: #fff; color: #404040; font-size: 20px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.15); }
  .dot { display: inline-block; width: 16px; height: 16px; border-radius: 50%; background: #ef4444; animation: br 1s ease-in-out infinite; }
  @keyframes br { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.35); opacity: .6; } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">♪</button><span id="t">点击开始录音</span>
  <script>
    var btn = document.getElementById('btn');
    var t = document.getElementById('t');
    var rec = false, sec = 0, id = null;
    btn.addEventListener('click', function () {
      rec = !rec;
      if (rec) {
        sec = 0;
        btn.innerHTML = '<span class=\'dot\'></span>';
        id = setInterval(function () { sec += 1; t.textContent = '● 录音中 ' + sec + 's，点击停止'; }, 1000);
      } else {
        clearInterval(id);
        btn.textContent = '♪';
        t.textContent = '已录 ' + sec + 's，点击重新录音';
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
    id: 'eye-toggle-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '显隐切换按钮',
    titleEn: 'Eye Toggle Button',
    description: '点击眼睛 0.2s 切换密码明文与圆点遮罩。',
    demoComponent: EyeToggleButton,
    promptZh:
      '点击眼睛按钮切换密码可见性：显示时图标由 ○ 变 ◉（0.2s 从 scale(0.6) 放大到 1），密码由“••••••”变为明文“123456”；再点恢复隐藏。',
    promptEn:
      'Tap the eye button to toggle password visibility: when shown, the icon changes from ○ to ◉ (scaling from 0.6 to 1 in 0.2s) and the password changes from "••••••" to plain text "123456". Tap again to hide it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { display: inline-block; border: 1px solid #e5e5e5; border-radius: 12px; padding: 12px 16px; background: #fff; color: #404040; font: 500 15px/1 system-ui; }
  .btn { width: 44px; height: 44px; margin-left: 12px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; color: #404040; font-size: 20px; cursor: pointer; vertical-align: middle; }
</style>
</head>
<body>
  <span class="box" id="box">密码 ••••••</span><button class="btn" type="button" id="btn">○</button>
  <script>
    var btn = document.getElementById('btn');
    var box = document.getElementById('box');
    var show = false;
    btn.addEventListener('click', function () {
      show = !show;
      btn.textContent = show ? '◉' : '○';
      box.textContent = show ? '密码 123456' : '密码 ••••••';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'expand-fab-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '浮动展开按钮',
    titleEn: 'Expand FAB Button',
    description: '点击加号旋转 45° 变红，3 个小按钮依次向上弹出。',
    demoComponent: ExpandFabButton,
    promptZh:
      '点击圆形加号展开 3 个操作按钮：加号在 0.3s 内旋转 45°、底色从 #2563eb 变 #ef4444，3 个小按钮依次延迟 0.07s 用 spring(stiffness:380, damping:18) 从 scale(0) 向上弹出到 56px、100px、144px 高度；再点收起。',
    promptEn:
      'Tap the round plus to expand 3 action buttons: the plus rotates 45° and turns from #2563eb to #ef4444 in 0.3s, while the 3 small buttons pop upward to 56px, 100px and 144px heights, staggered by 0.07s with a spring (stiffness:380, damping:18) from scale(0). Tap again to collapse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .fab { position: relative; width: 56px; height: 56px; border: 0; border-radius: 50%; background: #2563eb; color: #fff; font-size: 26px; cursor: pointer; transition: transform .3s ease, background .3s ease; }
  .fab.open { transform: rotate(45deg); background: #ef4444; }
  .act { display: block; margin: 0 auto 8px; border: 1px solid #e5e5e5; border-radius: 999px; padding: 8px 16px; background: #fff; color: #404040; font: 500 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div style="display:flex;flex-direction:column;align-items:center"><div id="acts" style="display:none"><button class="act" type="button">✎ 写</button><button class="act" type="button">⌘ 命令</button><button class="act" type="button">↑ 分享</button></div><button class="fab" type="button" id="fab">+</button></div>
  <script>
    var fab = document.getElementById('fab');
    var acts = document.getElementById('acts');
    fab.addEventListener('click', function () {
      var open = fab.classList.toggle('open');
      acts.style.display = open ? 'block' : 'none';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'more-options-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '更多选项按钮',
    titleEn: 'More Options Button',
    description: '点击更多，菜单 0.18s 淡入下滑，选项依次滑入。',
    demoComponent: MoreOptionsButton,
    promptZh:
      '点击“••• 更多”展开菜单：菜单在 0.18s 内用 easeOut 从上方 -6px 淡入下滑并从 scale(0.98) 放到 1，3 个选项依次延迟 0.04s 从左侧 -8px 滑入；点选项记录选择并关闭菜单，点外部也关闭。',
    promptEn:
      'Tap "••• More" to open the menu: it fades and slides in from -6px above over 0.18s with easeOut, scaling from 0.98 to 1, while the 3 items slide in from -8px left, staggered by 0.04s. Choosing an item records it and closes the menu; clicking outside also closes it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 1px solid #e5e5e5; border-radius: 999px; padding: 8px 16px; background: #fff; color: #404040; font: 600 14px/1 system-ui; cursor: pointer; }
  .menu { position: absolute; right: 0; top: calc(100% + 8px); width: 144px; margin: 0; padding: 4px; list-style: none; background: #fff; border-radius: 12px; box-shadow: 0 12px 32px rgba(0,0,0,.15); opacity: 0; transform: translateY(-6px) scale(.98); pointer-events: none; transition: opacity .18s ease-out, transform .18s ease-out; }
  .menu.open { opacity: 1; transform: none; pointer-events: auto; }
  .menu button { display: block; width: 100%; text-align: left; border: 0; background: none; color: #404040; padding: 9px 12px; border-radius: 8px; font: 500 14px/1 system-ui; cursor: pointer; }
  .menu button:hover { background: #f5f5f5; }
</style>
</head>
<body>
  <div style="position:relative"><button class="btn" type="button" id="btn">••• 更多</button><ul class="menu" id="menu"><li><button type="button">编辑</button></li><li><button type="button">复制链接</button></li><li><button type="button">删除</button></li></ul></div>
  <script>
    var btn = document.getElementById('btn');
    var menu = document.getElementById('menu');
    btn.addEventListener('click', function (e) { e.stopPropagation(); menu.classList.toggle('open'); });
    document.addEventListener('click', function () { menu.classList.remove('open'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slide-unlock-button',
    componentCategory: '按钮与触发器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动解锁按钮',
    titleEn: 'Slide Unlock Button',
    description: '拖动滑块超过 120px 即解锁，不足则 0.3s 回弹。',
    demoComponent: SlideUnlockButton,
    promptZh:
      '拖动绿色圆形滑块向右滑动：滑块在 0–192px 轨道内跟随手指，dragElastic 为 0 不出界；松手时若位移超过 120px 即解锁，文案变“✓ 已解锁”；不足 120px 则滑块 0.3s 回弹到起点。',
    promptEn:
      'Drag the green round knob right: it follows the pointer within the 0–192px track with dragElastic 0. On release, if the offset exceeds 120px it unlocks and the label becomes "✓ Unlocked"; below 120px the knob springs back to the start in 0.3s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 256px; height: 48px; overflow: hidden; border-radius: 999px; background: #e5e5e5; }
  .track .tip { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #737373; font: 500 14px/1 system-ui; }
  .knob { position: absolute; left: 0; top: 0; width: 48px; height: 48px; border-radius: 50%; background: #10b981; color: #fff; font-size: 18px; border: 0; cursor: grab; transition: left .3s ease-out; }
</style>
</head>
<body>
  <div class="track"><span class="tip" id="tip">向右滑动解锁 →</span><button class="knob" type="button" id="knob">→</button></div>
  <script>
    var knob = document.getElementById('knob');
    var tip = document.getElementById('tip');
    var down = false, startX = 0, x = 0;
    knob.addEventListener('pointerdown', function (e) { down = true; startX = e.clientX - x; knob.setPointerCapture(e.pointerId); });
    knob.addEventListener('pointermove', function (e) { if (!down) return; x = Math.max(0, Math.min(208, e.clientX - startX)); knob.style.left = x + 'px'; });
    knob.addEventListener('pointerup', function () {
      down = false;
      if (x > 120) { tip.textContent = '✓ 已解锁'; knob.style.left = '208px'; }
      else { x = 0; knob.style.left = '0px'; }
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-confirm-button',
    componentCategory: '按钮与触发器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动确认按钮',
    titleEn: 'Swipe Confirm Button',
    description: '拖动滑块，蓝色填充跟随，超过 150px 确认付款。',
    demoComponent: SwipeConfirmButton,
    promptZh:
      '拖动白色滑块向右滑动确认付款：蓝色填充条宽度实时跟随滑块（滑块宽 48px），滑块在 0–208px 内拖动；松手时位移超过 150px 即确认，填充铺满、文案变“✓ 已确认付款”；不足则滑块与填充 0.3s 回弹起点。',
    promptEn:
      'Drag the white knob right to confirm payment: a blue fill bar follows the knob live (knob width 48px) within a 0–208px range. On release past 150px it confirms — the fill covers the track and the label becomes "✓ Payment confirmed". Below that, knob and fill spring back in 0.3s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 256px; height: 48px; overflow: hidden; border-radius: 16px; background: #e5e5e5; }
  .fill { position: absolute; top: 0; bottom: 0; left: 0; width: 48px; background: #0ea5e9; }
  .tip { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #404040; font: 500 14px/1 system-ui; z-index: 1; }
  .knob { position: absolute; left: 0; top: 0; width: 48px; height: 48px; border: 0; border-radius: 16px; background: #fff; color: #0284c7; font-size: 18px; cursor: grab; z-index: 2; }
</style>
</head>
<body>
  <div class="track"><span class="fill" id="fill"></span><span class="tip" id="tip">滑动确认付款 →</span><button class="knob" type="button" id="knob">→</button></div>
  <script>
    var knob = document.getElementById('knob');
    var fill = document.getElementById('fill');
    var tip = document.getElementById('tip');
    var down = false, startX = 0, x = 0;
    knob.addEventListener('pointerdown', function (e) { down = true; startX = e.clientX - x; knob.setPointerCapture(e.pointerId); });
    knob.addEventListener('pointermove', function (e) { if (!down) return; x = Math.max(0, Math.min(208, e.clientX - startX)); knob.style.left = x + 'px'; fill.style.width = (x + 48) + 'px'; });
    knob.addEventListener('pointerup', function () {
      down = false;
      if (x > 150) { tip.textContent = '✓ 已确认付款'; fill.style.width = '100%'; knob.style.display = 'none'; }
      else { x = 0; knob.style.left = '0px'; fill.style.width = '48px'; }
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spring-bounce-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '弹簧回弹按钮',
    titleEn: 'Spring Bounce Button',
    description: '按压压到 0.82，松开用弹簧 stiffness 500 回弹。',
    demoComponent: SpringBounceButton,
    promptZh:
      '按压时按钮在 0.08s 内压到 scale(0.82)，松开后用 spring(stiffness:500, damping:9) 带轻微过冲回弹到 1，整个回弹约 0.45s。',
    promptEn:
      'On press the button compresses to scale(0.82) in 0.08s; on release it springs back to 1 with spring(stiffness:500, damping:9), slightly overshooting, over about 0.45s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #0891b2; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: transform .45s cubic-bezier(.34, 1.56, .64, 1); }
  .btn:active { transform: scale(.82); transition-duration: .08s; }
</style>
</head>
<body>
  <button class="btn" type="button">按我回弹</button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'wobble-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '摇摆按钮',
    titleEn: 'Wobble Button',
    description: '每次点击 0.5s 左右摇摆，幅度逐次衰减回正。',
    demoComponent: WobbleButton,
    promptZh:
      '每次点击按钮在 0.5s 内按 rotate=[0,-7°,7°,-4°,4°,0°] 左右摇摆，用 easeInOut 缓动，摇摆幅度逐次衰减并回到 0°；每次点击都重新播放完整摇摆。',
    promptEn:
      'Each click wobbles the button over 0.5s with rotate=[0,-7°,7°,-4°,4°,0°] and easeInOut easing, the swing decaying back to 0°. Every click replays the full wobble.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #65a30d; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn.wob { animation: wob .5s ease-in-out; }
  @keyframes wob { 0%, 100% { transform: rotate(0); } 20% { transform: rotate(-7deg); } 40% { transform: rotate(7deg); } 60% { transform: rotate(-4deg); } 80% { transform: rotate(4deg); } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">摇一摇我</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () { btn.classList.remove('wob'); void btn.offsetWidth; btn.classList.add('wob'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-stretch-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性拉伸按钮',
    titleEn: 'Elastic Stretch Button',
    description: '点击 0.6s 横向拉长 1.35 倍、纵向压扁 0.72 再回弹。',
    demoComponent: ElasticStretchButton,
    promptZh:
      '点击触发弹性拉伸：0.6s 内 scaleX 按 [1, 1.35, 0.92, 1.05, 1]、scaleY 按 [1, 0.72, 1.12, 0.96, 1] 同步变化，关键帧时间点为 [0, 0.25, 0.5, 0.75, 1]，用 easeOut 缓动；每次点击重播。',
    promptEn:
      'On click, the button stretches elastically: over 0.6s, scaleX follows [1, 1.35, 0.92, 1.05, 1] and scaleY follows [1, 0.72, 1.12, 0.96, 1] in sync, with keyframe times [0, 0.25, 0.5, 0.75, 1] and easeOut easing. Every click replays it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 0; border-radius: 16px; padding: 14px 32px; background: #c026d3; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn.el { animation: el .6s ease-out; }
  @keyframes el { 0% { transform: scale(1, 1); } 25% { transform: scale(1.35, .72); } 50% { transform: scale(.92, 1.12); } 75% { transform: scale(1.05, .96); } 100% { transform: scale(1, 1); } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">拉伸一下</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () { btn.classList.remove('el'); void btn.offsetWidth; btn.classList.add('el'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'star-burst-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '星星爆发按钮',
    titleEn: 'Star Burst Button',
    description: '点击 8 颗小星星沿放射方向飞出 46–68px 后淡出。',
    demoComponent: StarBurstButton,
    promptZh:
      '点击星星按钮：主星在 0.3s 内缩到 0.88 回弹，同时生成 8 颗 14px 琥珀色小星星，沿等角放射方向飞出 46–68px，0.65s 内用 easeOut 缩小到 0.4 倍并淡出；每次点击都重新爆发。',
    promptEn:
      'On tap, the main star presses to 0.88 and back in 0.3s while 8 small 14px amber stars burst outward at equal angles, flying 46–68px and shrinking to 0.4x while fading out over 0.65s with easeOut. Every click bursts again.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 48px; height: 48px; border: 1px solid #fde68a; border-radius: 50%; background: #fffbeb; color: #f59e0b; font-size: 24px; cursor: pointer; }
  .p { position: absolute; left: 50%; top: 50%; color: #fbbf24; font-size: 14px; pointer-events: none; animation: fly .65s ease-out forwards; }
  @keyframes fly { to { transform: translate(var(--dx), var(--dy)) scale(.4); opacity: 0; } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">★</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      for (var i = 0; i < 8; i++) {
        var a = (i / 8) * Math.PI * 2;
        var d = 46 + Math.random() * 22;
        var s = document.createElement('span');
        s.className = 'p';
        s.textContent = '★';
        s.style.setProperty('--dx', (Math.cos(a) * d) + 'px');
        s.style.setProperty('--dy', (Math.sin(a) * d) + 'px');
        btn.appendChild(s);
        (function (el) { setTimeout(function () { el.remove(); }, 700); })(s);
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
    id: 'sparkle-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '闪烁星光按钮',
    titleEn: 'Sparkle Button',
    description: '点击 6 颗星光在按钮上随机位置闪烁 0.9s。',
    demoComponent: SparkleButton,
    promptZh:
      '点击后在按钮区域随机位置生成 6 颗 10–20px 的 ✦ 星光，每颗在 0.9s 内用 easeOut 从 scale(0) 放到 1.2 再缩回 0，同时旋转 90° 并淡出；每次点击重新生成。',
    promptEn:
      'On click, 6 ✦ sparkles (10–20px) appear at random positions over the button; each scales from 0 to 1.2 and back to 0 over 0.9s with easeOut, rotating 90° and fading out. Every click spawns a fresh set.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; border: 0; border-radius: 16px; padding: 14px 32px; background: #7c3aed; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .sp { position: absolute; color: #fcd34d; pointer-events: none; animation: spk .9s ease-out forwards; }
  @keyframes spk { 0% { transform: scale(0) rotate(0); opacity: 1; } 50% { transform: scale(1.2) rotate(45deg); opacity: 1; } 100% { transform: scale(0) rotate(90deg); opacity: 0; } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">点亮星光</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      for (var i = 0; i < 6; i++) {
        var s = document.createElement('span');
        s.className = 'sp';
        s.textContent = '✦';
        s.style.left = (8 + Math.random() * 84) + '%';
        s.style.top = (8 + Math.random() * 70) + '%';
        s.style.fontSize = (10 + Math.random() * 10) + 'px';
        btn.appendChild(s);
        (function (el) { setTimeout(function () { el.remove(); }, 950); })(s);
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
    id: 'scroll-down-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '向下滚动按钮',
    titleEn: 'Scroll Down Button',
    description: '箭头每 1.2s 上下浮动一次，点击平滑下滚 200px。',
    demoComponent: ScrollDownButton,
    promptZh:
      '按钮内 ⌄ 箭头无需交互即每 1.2s 以 easeInOut 上下浮动一次（y 从 0 到 5px 再回 0），无限循环提示向下滚动；每次点击计数 +1 并平滑下滚 200px，点击时按钮 scale(0.92)。',
    promptEn:
      'The ⌄ arrow inside the button bobs on its own every 1.2s with easeInOut (y from 0 to 5px and back), looping forever to invite scrolling down. Each click increments the counter by 1 and smooth-scrolls 200px down; on press the button scales to 0.92.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { width: 48px; height: 48px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; color: #525252; font-size: 20px; cursor: pointer; }
  .btn .ar { display: inline-block; animation: bob 1.2s ease-in-out infinite; }
  @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="ar">⌄</span></button><span id="n">点击向下滚动</span>
  <script>
    var btn = document.getElementById('btn');
    var n = document.getElementById('n');
    var c = 0;
    btn.addEventListener('click', function () { c += 1; n.textContent = '已向下滚动 ' + c + ' 次'; window.scrollBy({ top: 200, behavior: 'smooth' }); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'liquid-rise-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '液体上升按钮',
    titleEn: 'Liquid Rise Button',
    description: '悬停时蓝色液体从底部 0.5s 涌满按钮，顶部带弧形液面，文字同步由蓝变白。',
    demoComponent: LiquidRiseButton,
    promptZh:
      '悬停时按钮内的蓝色液体层从底部 translateY(100%) 在 0.5s 内用 ease-out 上升到 translateY(0)，液体顶部带 50% 椭圆弧形液面；文字颜色同步在 0.3s 内由 #0284c7 变白；鼠标离开后液体 0.5s 落回底部。',
    promptEn:
      'On hover, the blue liquid layer inside the button rises from translateY(100%) to translateY(0) in 0.5s with ease-out, its top edge an elliptical 50% liquid surface. The label changes from #0284c7 to white within 0.3s; on leave the liquid drops back in 0.5s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 176px; height: 48px; overflow: hidden; border: 2px solid #0284c7; border-radius: 16px; background: #fff; color: #0284c7; font: 600 15px/1 system-ui; cursor: pointer; }
  .fill { position: absolute; left: 0; right: 0; bottom: 0; height: 130%; border-radius: 50% 50% 0 0; background: #0284c7; transform: translateY(100%); transition: transform .5s ease-out; }
  .btn:hover .fill { transform: translateY(0); }
  .btn .lbl { position: relative; z-index: 1; transition: color .3s ease; }
  .btn:hover .lbl { color: #fff; }
</style>
</head>
<body>
  <button class="btn" type="button"><span class="fill"></span><span class="lbl">悬停看液体上升</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'skew-slide-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '斜切滑动按钮',
    titleEn: 'Skew Slide Button',
    description: '悬停时按钮整体斜切 -6° 并右移 4px，玫红底色 0.3s 从左滑入。',
    demoComponent: SkewSlideButton,
    promptZh:
      '悬停时按钮整体在 0.3s 内用 ease-out 斜切 skewX(-6deg) 并向右平移 4px，同时玫红色填充层从左侧 translateX(-100%) 在 0.3s 内滑到 0 覆盖按钮；鼠标离开后 0.3s 内全部复位；点击时按钮 scale(0.96)。',
    promptEn:
      'On hover, the whole button skews -6deg and shifts 4px right in 0.3s with ease-out, while a rose fill layer slides from translateX(-100%) to 0 in 0.3s to cover the button. On leave everything resets within 0.3s; on press the button scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; overflow: hidden; border: 0; border-radius: 12px; padding: 14px 32px; background: #171717; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: transform .3s ease-out; }
  .btn:hover { transform: skewX(-6deg) translateX(4px); }
  .btn:active { transform: skewX(-6deg) translateX(4px) scale(.96); }
  .fill { position: absolute; inset: 0; background: #f43f5e; transform: translateX(-100%); transition: transform .3s ease-out; }
  .btn:hover .fill { transform: translateX(0); }
  .btn .lbl { position: relative; z-index: 1; }
</style>
</head>
<body>
  <button class="btn" type="button"><span class="fill"></span><span class="lbl">斜切滑动</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'gooey-merge-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '粘性融合按钮',
    titleEn: 'Gooey Merge Button',
    description: '悬停时两侧 16px 圆点滑向按钮，SVG 粘性滤镜让它们 0.4s 融为一体。',
    demoComponent: GooeyMergeButton,
    promptZh:
      '按钮左右两侧各有一个 16px 紫色圆点，悬停时它们在 0.4s 内用 ease-out 向按钮中心各平移 20px；整个区域套用 SVG gooey 滤镜（feGaussianBlur stdDeviation 6 + feColorMatrix alpha 18/-7），圆点靠近按钮时边缘拉丝融合；鼠标离开后 0.4s 分离复位。',
    promptEn:
      'A 16px violet dot sits on each side of the button. On hover, both slide 20px toward the button center in 0.4s with ease-out. The whole area uses an SVG gooey filter (feGaussianBlur stdDeviation 6 plus feColorMatrix alpha 18/-7), so the dots stretch and merge into the button as they approach; on leave they separate back in 0.4s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; display: flex; align-items: center; justify-content: center; padding: 0 32px; filter: url(#goo); }
  .dot { position: absolute; top: 50%; width: 16px; height: 16px; margin-top: -8px; border-radius: 50%; background: #8b5cf6; transition: transform .4s ease-out; }
  .dot.l { left: 8px; }
  .dot.r { right: 8px; }
  .wrap:hover .dot.l { transform: translateX(20px); }
  .wrap:hover .dot.r { transform: translateX(-20px); }
  .btn { position: relative; border: 0; border-radius: 999px; padding: 14px 32px; background: #8b5cf6; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <svg width="0" height="0" aria-hidden="true"><defs><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/><feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter></defs></svg>
  <div class="wrap"><span class="dot l"></span><span class="dot r"></span><button class="btn" type="button">悬停看粘合</button></div>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'gradient-border-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '渐变边框按钮',
    titleEn: 'Gradient Border Button',
    description: '悬停时 2px 边框由灰变靛粉琥珀三色流动渐变，2s 流转一圈，按钮轻抬 2px。',
    demoComponent: GradientBorderButton,
    promptZh:
      '按钮常态为 2px 中性灰边框；悬停时边框层在 0.3s 内淡入靛蓝 #6366f1 → 粉 #ec4899 → 琥珀 #f59e0b 的三色渐变（background-size 200%，2s linear 无限流转），按钮同时在 0.3s 内上移 2px；鼠标离开后边框 0.3s 淡回灰色。',
    promptEn:
      'By default the button has a 2px neutral gray border. On hover, the border layer fades in over 0.3s as a three-color gradient (indigo #6366f1 to pink #ec4899 to amber #f59e0b, 200% background size, flowing once every 2s with linear easing, looping forever), and the button lifts 2px within 0.3s. On leave the border fades back to gray in 0.3s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; border-radius: 999px; padding: 2px; background: #d4d4d4; transition: transform .3s ease; }
  .wrap:hover { transform: translateY(-2px); }
  .glow { position: absolute; inset: 0; border-radius: 999px; background: linear-gradient(90deg, #6366f1, #ec4899, #f59e0b, #6366f1); background-size: 200% 100%; opacity: 0; transition: opacity .3s ease; animation: flow 2s linear infinite; }
  .wrap:hover .glow { opacity: 1; }
  @keyframes flow { from { background-position: 0% 0; } to { background-position: 200% 0; } }
  .btn { position: relative; border: 0; border-radius: 999px; padding: 12px 32px; background: #fff; color: #262626; font: 600 15px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap"><span class="glow"></span><button class="btn" type="button">悬停看渐变边框</button></div>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'icon-bounce-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '图标弹跳按钮',
    titleEn: 'Icon Bounce Button',
    description: '悬停时箭头图标用弹簧上跳 7px，stiffness 400 / damping 8，带回弹过冲。',
    demoComponent: IconBounceButton,
    promptZh:
      '悬停时按钮右侧的 ↑ 箭头用 spring(stiffness:400, damping:8) 向上弹跳 7px 并带过冲回落，鼠标离开后弹簧回落原位；点击时按钮整体 scale(0.95)。',
    promptEn:
      'On hover, the ↑ arrow on the right springs 7px upward with spring(stiffness:400, damping:8), overshooting before settling. On leave it springs back to place; on press the whole button scales to 0.95.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: flex; align-items: center; gap: 8px; border: 0; border-radius: 16px; padding: 14px 32px; background: #0d9488; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; transition: transform .15s ease; }
  .btn:active { transform: scale(.95); }
  .btn .ic { display: inline-block; transition: transform .45s cubic-bezier(.34, 1.56, .64, 1); }
  .btn:hover .ic { transform: translateY(-7px); }
</style>
</head>
<body>
  <button class="btn" type="button"><span>返回顶部</span><span class="ic">↑</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spotlight-follow-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '聚光跟随按钮',
    titleEn: 'Spotlight Follow Button',
    description: '光标在深色按钮上移动时，120px 圆形聚光实时跟随，离开后 0.3s 渐隐。',
    demoComponent: SpotlightFollowButton,
    promptZh:
      '光标在深色按钮上移动时，一层 120px 半径的 radial-gradient 聚光（白色 35% 透明度，70% 处透明）实时跟随光标坐标，每帧更新位置；光标离开按钮后聚光在 0.3s 内淡出到透明；点击时按钮 scale(0.97)。',
    promptEn:
      'While the cursor moves over the dark button, a 120px radial-gradient spotlight (white at 35% opacity, transparent at 70%) follows the cursor position frame by frame. On leave the spotlight fades to transparent within 0.3s; on press the button scales to 0.97.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 192px; height: 48px; overflow: hidden; border: 0; border-radius: 16px; background: #171717; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .spot { position: absolute; inset: 0; opacity: 0; transition: opacity .3s ease; pointer-events: none; background: radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.35), transparent 70%); }
  .btn:hover .spot { opacity: 1; }
  .btn .lbl { position: relative; z-index: 1; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="spot"></span><span class="lbl">移动光标看聚光</span></button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('mousemove', function (e) {
      var r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      btn.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'confetti-burst-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '彩带喷发按钮',
    titleEn: 'Confetti Burst Button',
    description: '点击后 14 片六色彩带沿放射方向飞出 52–92px，0.9s 内旋转 360° 淡出。',
    demoComponent: ConfettiBurstButton,
    promptZh:
      '点击按钮生成 14 片 6–11px 的六色彩带（玫瑰、琥珀、绿、蓝、紫、粉），沿等角放射方向飞出 52–92px，同时旋转至多 360°、下落 28px，0.9s 内用 easeOut 缩小并淡出到透明；0.95s 后从 DOM 移除，连续点击可叠加。',
    promptEn:
      'On click, spawn 14 confetti pieces (6–11px, six colors: rose, amber, green, blue, violet, pink) that burst outward at equal angles, flying 52–92px while rotating up to 360° and dropping 28px, shrinking and fading out over 0.9s with easeOut. They are removed from the DOM after 0.95s; rapid clicks stack bursts.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; border: 0; border-radius: 16px; padding: 14px 32px; background: #f59e0b; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .cf { position: absolute; left: 50%; top: 50%; pointer-events: none; animation: fly .9s ease-out forwards; }
  @keyframes fly { to { transform: translate(var(--dx), var(--dy)) rotate(360deg) scale(.6); opacity: 0; } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">点击喷彩带</button>
  <script>
    var btn = document.getElementById('btn');
    var colors = ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
    btn.addEventListener('click', function () {
      for (var i = 0; i < 14; i++) {
        var a = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
        var d = 52 + Math.random() * 40;
        var s = document.createElement('span');
        s.className = 'cf';
        var w = 6 + Math.random() * 5;
        s.style.width = w + 'px';
        s.style.height = (w * 0.6) + 'px';
        s.style.background = colors[i % colors.length];
        s.style.setProperty('--dx', (Math.cos(a) * d) + 'px');
        s.style.setProperty('--dy', (Math.sin(a) * d + 28) + 'px');
        btn.appendChild(s);
        (function (el) { setTimeout(function () { el.remove(); }, 950); })(s);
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
    id: 'morph-pill-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '胶囊形态按钮',
    titleEn: 'Morph Pill Button',
    description: '悬停时描边胶囊 0.3s 变成实心紫，文字由紫变白并轻微放大 1.03 倍。',
    demoComponent: MorphPillButton,
    promptZh:
      '按钮常态为 2px 紫色描边、透明底、紫色文字的胶囊；悬停时在 0.3s 内用 ease-out 背景变为实心 #7c3aed、文字变白、整体放大到 1.03 倍并带紫色阴影；鼠标离开后 0.3s 恢复描边态；点击时 scale(0.96)。',
    promptEn:
      'By default the pill has a 2px violet outline, transparent background and violet label. On hover, over 0.3s with ease-out, the background becomes solid #7c3aed, the label turns white, the pill scales to 1.03 and gains a violet shadow. On leave it returns to the outline state in 0.3s; on press it scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { border: 2px solid #7c3aed; border-radius: 999px; padding: 12px 32px; background: transparent; color: #7c3aed; font: 600 15px/1 system-ui; cursor: pointer; transition: background .3s ease-out, color .3s ease-out, transform .3s ease-out, box-shadow .3s ease-out; }
  .btn:hover { background: #7c3aed; color: #fff; transform: scale(1.03); box-shadow: 0 8px 24px rgba(124,58,237,.3); }
  .btn:active { transform: scale(.96); }
</style>
</head>
<body>
  <button class="btn" type="button">悬停变实心</button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flip-3d-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '3D翻面按钮',
    titleEn: '3D Flip Button',
    description: '点击后按钮 0.6s 沿 Y 轴翻转 180°，正面蓝“了解更多”翻成背面玫红“立即进入”。',
    demoComponent: Flip3dButton,
    promptZh:
      '点击按钮沿 Y 轴翻转：容器 perspective 800px，内层 preserve-3d，在 0.6s 内用 cubic-bezier(.22,1,.36,1) 从 rotateY(0deg) 转到 rotateY(180deg)，正反两面 backface-visibility hidden，正面蓝底“了解更多”、背面玫红底“立即进入 →”；再次点击翻回。',
    promptEn:
      'On click the button flips around the Y axis: the container has perspective 800px, the inner layer uses preserve-3d and rotates from rotateY(0deg) to rotateY(180deg) in 0.6s with cubic-bezier(.22,1,.36,1). Both faces hide their backface: the front is blue "Learn more", the back is rose "Enter now →". Clicking again flips it back.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .scene { width: 176px; height: 48px; perspective: 800px; }
  .flip { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform .6s cubic-bezier(.22, 1, .36, 1); cursor: pointer; }
  .flip.on { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; border-radius: 16px; color: #fff; font: 600 15px/1 system-ui; backface-visibility: hidden; }
  .front { background: #0284c7; }
  .back { background: #f43f5e; transform: rotateY(180deg); }
</style>
</head>
<body>
  <div class="scene"><div class="flip" id="flip"><div class="face front">了解更多</div><div class="face back">立即进入 →</div></div></div>
  <script>
    var flip = document.getElementById('flip');
    flip.addEventListener('click', function () { flip.classList.toggle('on'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'expanding-ring-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '扩散圆环按钮',
    titleEn: 'Expanding Ring Button',
    description: '点击后圆环 0.8s 从按钮边缘扩到 2.3 倍淡出，连续点击可叠加多圈。',
    demoComponent: ExpandingRingButton,
    promptZh:
      '点击按钮生成一个与按钮同形的 2px 天蓝色圆环，从 scale(1)、透明度 0.7 开始，在 0.8s 内用 easeOut 扩到 scale(2.3) 并淡出到透明，0.9s 后从 DOM 移除；连续点击时每圈间隔 0.15s 叠加扩散；点击时按钮 scale(0.93)。',
    promptEn:
      'On click, spawn a 2px sky-blue ring shaped like the button, starting at scale(1) and 0.7 opacity, expanding to scale(2.3) and fading to transparent over 0.8s with easeOut, then removed from the DOM after 0.9s. Rapid clicks stack rings 0.15s apart; on press the button scales to 0.93.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; border: 0; border-radius: 999px; padding: 14px 32px; background: #0284c7; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .ring { position: absolute; inset: 0; border-radius: 999px; border: 2px solid #0284c7; pointer-events: none; animation: exp .8s ease-out forwards; }
  @keyframes exp { from { transform: scale(1); opacity: .7; } to { transform: scale(2.3); opacity: 0; } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">点击发圆环</button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      var r = document.createElement('span');
      r.className = 'ring';
      btn.appendChild(r);
      setTimeout(function () { r.remove(); }, 900);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'scramble-text-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '乱码解码按钮',
    titleEn: 'Scramble Text Button',
    description: '悬停时按钮文字逐字从乱码解码回原文，0.6s 完成，每 50ms 刷新一帧。',
    demoComponent: ScrambleTextButton,
    promptZh:
      '悬停时按钮文字进入解码态：每 50ms 刷新一帧，未解码的字符从 A-Z0-9#$%&@ 随机池里取，解码进度按 0.6s 线性推进逐字锁定原文；0.6s 后全部锁定为“立即开始”；鼠标再次悬停可重新播放。',
    promptEn:
      'On hover, the button label enters a decoding state: every 50ms a new frame renders, with undecoded characters drawn randomly from an A-Z0-9#$%&@ pool while decoded characters lock in left to right on a linear 0.6s schedule. After 0.6s the full text reads "Start now"; hovering again replays it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { width: 176px; height: 48px; border: 0; border-radius: 16px; background: #171717; color: #34d399; font: 600 15px/1 monospace; letter-spacing: .15em; cursor: pointer; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn">立即开始</button>
  <script>
    var btn = document.getElementById('btn');
    var CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@';
    var TARGET = '立即开始';
    var timer = null;
    btn.addEventListener('mouseenter', function () {
      clearInterval(timer);
      var start = performance.now();
      timer = setInterval(function () {
        var p = Math.min(1, (performance.now() - start) / 600);
        var reveal = Math.floor(p * TARGET.length);
        var out = '';
        for (var i = 0; i < TARGET.length; i++) {
          out += i < reveal ? TARGET[i] : CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        btn.textContent = out;
        if (p >= 1) { clearInterval(timer); btn.textContent = TARGET; }
      }, 50);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'fold-corner-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '折角翻起按钮',
    titleEn: 'Fold Corner Button',
    description: '悬停时右上角 0.3s 折起 28px 深色三角，像翻起书页一角，文字轻移 4px。',
    demoComponent: FoldCornerButton,
    promptZh:
      '悬停时按钮右上角出现一个 clip-path 三角形折角，从 0×0px 在 0.3s 内用 ease-out 长到 28×28px，颜色为深琥珀 #b45309，文字同步向左平移 4px；鼠标离开后折角 0.3s 缩回消失。',
    promptEn:
      'On hover, a clip-path triangular fold appears at the button top-right corner, growing from 0×0px to 28×28px in 0.3s with ease-out in deep amber #b45309, while the label shifts 4px left. On leave the fold shrinks away in 0.3s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 176px; height: 48px; overflow: hidden; border: 0; border-radius: 16px; background: #fbbf24; color: #78350f; font: 600 15px/1 system-ui; cursor: pointer; }
  .fold { position: absolute; right: 0; top: 0; width: 0; height: 0; background: #b45309; clip-path: polygon(100% 0, 100% 100%, 0 0); transition: width .3s ease-out, height .3s ease-out; }
  .btn:hover .fold { width: 28px; height: 28px; }
  .btn .lbl { position: relative; z-index: 1; display: inline-block; transition: transform .3s ease-out; }
  .btn:hover .lbl { transform: translateX(-4px); }
</style>
</head>
<body>
  <button class="btn" type="button"><span class="fold"></span><span class="lbl">悬停折起边角</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rotating-halo-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '旋转光环按钮',
    titleEn: 'Rotating Halo Button',
    description: '青紫粉三色光环绕 2px 边框 2.5s 转一圈，linear 无限循环，无需交互。',
    demoComponent: RotatingHaloButton,
    promptZh:
      '按钮 2px 边框下藏一层 conic-gradient 光环（青 #22d3ee → 紫 #a78bfa → 粉 #f472b6 → 青），光环层每 2.5s 以 linear 匀速旋转 360° 无限循环，中间被按钮本体遮住只露边框一圈；点击时按钮 scale(0.96)。',
    promptEn:
      'Under the button 2px border sits a conic-gradient halo (cyan #22d3ee to violet #a78bfa to pink #f472b6 to cyan) rotating 360° every 2.5s with linear easing, looping forever; the button body masks the center so only the border ring shows. On press the button scales to 0.96.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; overflow: hidden; border-radius: 999px; padding: 2px; }
  .halo { position: absolute; left: 50%; top: 50%; width: 300px; height: 300px; margin: -150px 0 0 -150px; background: conic-gradient(from 0deg, #22d3ee, #a78bfa, #f472b6, #22d3ee); animation: spin 2.5s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .btn { position: relative; border: 0; border-radius: 999px; padding: 12px 32px; background: #09090b; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap"><span class="halo"></span><button class="btn" type="button">旋转光环按钮</button></div>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'heartbeat-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '心跳双跳按钮',
    titleEn: 'Heartbeat Button',
    description: '点击爱心 0.6s 内双跳：1 → 1.35 → 1 → 1.28 → 1，计数同步 +1。',
    demoComponent: HeartbeatButton,
    promptZh:
      '点击爱心触发心跳：0.6s 内 scale 按关键帧 [1, 1.35, 1, 1.28, 1] 变化，时间点 [0, 0.25, 0.45, 0.7, 1]，模拟真实心跳的“咚-咚”双跳；右侧计数同步 +1；每次点击都重新播放完整双跳。',
    promptEn:
      'On tap, the heart beats twice: over 0.6s its scale follows keyframes [1, 1.35, 1, 1.28, 1] at times [0, 0.25, 0.45, 0.7, 1], mimicking a real "lub-dub" double beat. The counter beside it increments by 1; every tap replays the full double beat.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; align-items: center; gap: 12px; font: 600 15px/1 system-ui; color: #404040; }
  .btn { width: 48px; height: 48px; border: 1px solid #fecdd3; border-radius: 50%; background: #fff1f2; color: #f43f5e; font-size: 24px; cursor: pointer; }
  .btn.beat span { display: inline-block; animation: beat .6s ease-out; }
  @keyframes beat { 0% { transform: scale(1); } 25% { transform: scale(1.35); } 45% { transform: scale(1); } 70% { transform: scale(1.28); } 100% { transform: scale(1); } }
</style>
</head>
<body>
  <div class="row"><button class="btn" type="button" id="btn"><span>♥</span></button><span id="count">0 次心跳</span></div>
  <script>
    var btn = document.getElementById('btn');
    var count = document.getElementById('count');
    var n = 0;
    btn.addEventListener('click', function () {
      n += 1;
      count.textContent = n + ' 次心跳';
      btn.classList.remove('beat');
      void btn.offsetWidth;
      btn.classList.add('beat');
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'snake-border-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '蛇形环绕按钮',
    titleEn: 'Snake Border Button',
    description: '悬停时 60px 天蓝光段沿 440px 周长 1.2s 追一圈，linear 无限循环。',
    demoComponent: SnakeBorderButton,
    promptZh:
      '按钮边框为 SVG 矩形描边（176×48px，周长 440px），常态透明；悬停时 60px 天蓝光段以 stroke-dasharray 60 380 出现，stroke-dashoffset 在 1.2s 内用 linear 从 0 扫到 -440，沿周长追一圈无限循环；鼠标离开后光段 0.3s 淡出。',
    promptEn:
      'The button border is an SVG rectangle stroke (176×48px, 440px perimeter), transparent by default. On hover, a 60px sky-blue segment appears with stroke-dasharray 60 380, and stroke-dashoffset sweeps from 0 to -440 in 1.2s with linear easing, chasing around the perimeter in an endless loop. On leave the segment fades out in 0.3s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 176px; height: 48px; border: 0; border-radius: 16px; background: #fff; color: #262626; font: 600 15px/1 system-ui; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,.1); }
  .btn svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .btn rect { fill: none; stroke: #0ea5e9; stroke-width: 2; stroke-dasharray: 60 380; opacity: 0; transition: opacity .3s ease; animation: snake 1.2s linear infinite; }
  .btn:hover rect { opacity: 1; }
  @keyframes snake { to { stroke-dashoffset: -440; } }
  .btn .lbl { position: relative; z-index: 1; }
</style>
</head>
<body>
  <button class="btn" type="button"><svg aria-hidden="true"><rect x="1" y="1" width="174" height="46" rx="12"/></svg><span class="lbl">悬停看蛇形描边</span></button>
  <script>

  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'power-glow-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '电源辉光按钮',
    titleEn: 'Power Glow Button',
    description: '点击电源开关：关机态灰底内阴影，开机态变绿并亮起 28px 辉光，绿环每 1.2s 扩散。',
    demoComponent: PowerGlowButton,
    promptZh:
      '点击切换开关态：关机时按钮为灰底 #e5e5e5、灰色电源图标、内阴影；开机时 0.3s 内背景变 #10b981、图标变白、亮起 28px 绿色辉光（rgba(16,185,129,0.7)），同时一圈 2px 绿环每 1.2s 用 easeOut 从 scale(1) 扩到 1.7 并淡出，无限循环；再点关机复位。',
    promptEn:
      'On tap, toggle the power state. Off: gray #e5e5e5 background, gray power icon, inner shadow. On: within 0.3s the background turns #10b981, the icon turns white, and a 28px green glow (rgba(16,185,129,0.7)) lights up, while a 2px green ring expands from scale(1) to 1.7 and fades out every 1.2s with easeOut, looping forever. Tapping again powers off.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 56px; height: 56px; border: 0; border-radius: 50%; background: #e5e5e5; color: #737373; font-size: 24px; cursor: pointer; box-shadow: inset 0 2px 6px rgba(0,0,0,.15); transition: background .3s ease, color .3s ease, box-shadow .3s ease; }
  .btn.on { background: #10b981; color: #fff; box-shadow: 0 0 28px rgba(16,185,129,.7); }
  .btn .ring { position: absolute; inset: 0; border-radius: 50%; border: 2px solid #10b981; opacity: 0; pointer-events: none; }
  .btn.on .ring { animation: ping 1.2s ease-out infinite; }
  @keyframes ping { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.7); opacity: 0; } }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="ring"></span><span>⏻</span></button>
  <script>
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () { btn.classList.toggle('on'); });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'shutter-flash-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '快门闪光按钮',
    titleEn: 'Shutter Flash Button',
    description: '点击圆形快门：白圈 0.35s 收拢到 0.15 再张开，白光闪 0.4s，拍照计数 +1。',
    demoComponent: ShutterFlashButton,
    promptZh:
      '点击圆形快门按钮：内圈白环在 0.7s 内按 scale [1, 0.15, 1]（时间点 [0, 0.5, 1]）收拢再张开，模拟快门开合；同时一层白光从透明度 0.9 在 0.4s 内用 easeOut 闪过；下方计数 +1；点击时按钮 scale(0.92)。',
    promptEn:
      'On tap, the round shutter button fires: the inner white ring closes and reopens with scale keyframes [1, 0.15, 1] over 0.7s at times [0, 0.5, 1], mimicking a shutter; at the same time a white flash fades from 0.9 opacity over 0.4s with easeOut. The photo counter increments by 1; on press the button scales to 0.92.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .col { display: flex; flex-direction: column; align-items: center; gap: 12px; font: 600 13px/1 system-ui; color: #737373; }
  .btn { position: relative; width: 64px; height: 64px; border: 0; border-radius: 50%; background: #171717; color: #fff; font-size: 22px; cursor: pointer; overflow: hidden; }
  .btn .ap { position: absolute; inset: 8px; border-radius: 50%; border: 4px solid rgba(255,255,255,.8); }
  .btn.shot .ap { animation: ap .7s ease-out; }
  @keyframes ap { 0% { transform: scale(1); } 50% { transform: scale(.15); } 100% { transform: scale(1); } }
  .flash { position: fixed; inset: 0; background: #fff; opacity: 0; pointer-events: none; }
  .flash.go { animation: fl .4s ease-out; }
  @keyframes fl { 0% { opacity: .9; } 100% { opacity: 0; } }
</style>
</head>
<body>
  <div class="col"><button class="btn" type="button" id="btn"><span class="ap"></span><span>◉</span></button><span id="n">已拍 0 张</span></div>
  <div class="flash" id="flash"></div>
  <script>
    var btn = document.getElementById('btn');
    var flash = document.getElementById('flash');
    var n = document.getElementById('n');
    var c = 0;
    btn.addEventListener('click', function () {
      c += 1;
      n.textContent = '已拍 ' + c + ' 张';
      btn.classList.remove('shot');
      void btn.offsetWidth;
      btn.classList.add('shot');
      flash.classList.remove('go');
      void flash.offsetWidth;
      flash.classList.add('go');
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bell-shake-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '铃铛摇晃按钮',
    titleEn: 'Bell Shake Button',
    description: '点击铃铛 0.6s 左右摇摆 6 次（-14° 到 +12° 衰减），角标弹簧弹出并 +1。',
    demoComponent: BellShakeButton,
    promptZh:
      '点击铃铛：铃铛图标在 0.6s 内按 rotate 关键帧 [0, -14, 12, -9, 6, -3, 0] 左右摇摆 6 次、幅度逐次衰减；右上角角标用 spring(stiffness:500, damping:12) 从 scale(0) 弹出并计数 +1；点击时按钮 scale(0.9)。',
    promptEn:
      'On tap, the bell swings with rotate keyframes [0, -14, 12, -9, 6, -3, 0] over 0.6s — six swings with decaying amplitude — while the badge at the top-right pops in from scale(0) with spring(stiffness:500, damping:12) and increments by 1. On press the button scales to 0.9.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { position: relative; width: 48px; height: 48px; border: 0; border-radius: 50%; background: #fbbf24; color: #fff; font-size: 24px; cursor: pointer; }
  .btn.ring span:first-child { display: inline-block; animation: shake .6s ease-out; }
  @keyframes shake { 0% { transform: rotate(0); } 15% { transform: rotate(-14deg); } 30% { transform: rotate(12deg); } 45% { transform: rotate(-9deg); } 60% { transform: rotate(6deg); } 80% { transform: rotate(-3deg); } 100% { transform: rotate(0); } }
  .badge { position: absolute; right: -4px; top: -4px; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 999px; background: #f43f5e; color: #fff; font: 700 10px/20px system-ui; text-align: center; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span>🔔</span><span class="badge" id="badge">3</span></button>
  <script>
    var btn = document.getElementById('btn');
    var badge = document.getElementById('badge');
    var n = 3;
    btn.addEventListener('click', function () {
      n += 1;
      badge.textContent = n;
      btn.classList.remove('ring');
      void btn.offsetWidth;
      btn.classList.add('ring');
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'upload-fly-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '上传飞入按钮',
    titleEn: 'Upload Fly Button',
    description: '点击后 ↑ 箭头 0.5s 向上飞出 32px 淡出，✓ 弹簧弹出，1.45s 后复位。',
    demoComponent: UploadFlyButton,
    promptZh:
      '点击上传按钮：↑ 箭头在 0.5s 内用 easeIn 向上平移 32px 并淡出到透明；0.55s 后文案变为“上传完成”，✓ 从 scale(0) 用 spring(stiffness:400, damping:15) 弹出；1.45s 后自动复位为初始态。',
    promptEn:
      'On click, the ↑ arrow flies 32px upward and fades out over 0.5s with easeIn. After 0.55s the label becomes "Upload complete" and a ✓ pops in from scale(0) with spring(stiffness:400, damping:15). The button resets to idle automatically after 1.45s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 176px; height: 48px; overflow: hidden; border: 0; border-radius: 16px; background: #4f46e5; color: #fff; font: 600 15px/1 system-ui; cursor: pointer; }
  .btn .ar { display: inline-block; font-size: 18px; transition: transform .5s ease-in, opacity .5s ease-in; }
  .btn.fly .ar { transform: translateY(-32px); opacity: 0; }
</style>
</head>
<body>
  <button class="btn" type="button" id="btn"><span class="ar">↑</span><span id="label">上传文件</span></button>
  <script>
    var btn = document.getElementById('btn');
    var label = document.getElementById('label');
    btn.addEventListener('click', function () {
      if (btn.classList.contains('fly')) return;
      btn.classList.add('fly');
      setTimeout(function () { label.textContent = '✓ 上传完成'; }, 550);
      setTimeout(function () { btn.classList.remove('fly'); label.textContent = '上传文件'; }, 2000);
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'chat-pop-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '聊天弹出按钮',
    titleEn: 'Chat Pop Button',
    description: '点击圆形按钮，聊天气泡 0.45s 弹簧弹出（stiffness 260 / damping 20），图标变 × 再点收起。',
    demoComponent: ChatPopButton,
    promptZh:
      '点击圆形聊天按钮：上方 224px 宽的聊天气泡从 scale(0.8)、透明度 0、y 12px 起，在 0.45s 内用 spring(stiffness:260, damping:20) 弹出到原位，按钮图标同步由 💬 变为 ✕；再次点击气泡反向收起；点击时按钮 scale(0.9)。',
    promptEn:
      'On tap, a 224px-wide chat bubble above the round button pops from scale(0.8), opacity 0 and y 12px into place in 0.45s with spring(stiffness:260, damping:20), while the button icon changes from 💬 to ✕. Tapping again collapses the bubble; on press the button scales to 0.9.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; display: flex; flex-direction: column; align-items: center; }
  .panel { position: absolute; bottom: calc(100% + 12px); width: 224px; padding: 12px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); opacity: 0; transform: scale(.8) translateY(12px); transform-origin: bottom center; transition: opacity .45s cubic-bezier(.34, 1.56, .64, 1), transform .45s cubic-bezier(.34, 1.56, .64, 1); pointer-events: none; }
  .open .panel { opacity: 1; transform: none; pointer-events: auto; }
  .panel b { font: 600 14px/1.4 system-ui; color: #262626; }
  .panel p { margin: 4px 0 8px; font: 400 12px/1.6 system-ui; color: #737373; }
  .panel .in { border-radius: 999px; background: #f5f5f4; padding: 6px 12px; font-size: 12px; color: #a3a3a3; }
  .btn { width: 48px; height: 48px; border: 0; border-radius: 50%; background: #0284c7; color: #fff; font-size: 20px; cursor: pointer; }
  .btn:active { transform: scale(.9); }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="panel"><b>你好呀 👋</b><p>有什么可以帮你的吗？点击右下角按钮可以收起我。</p><div class="in">输入消息…</div></div>
    <button class="btn" type="button" id="btn">💬</button>
  </div>
  <script>
    var wrap = document.getElementById('wrap');
    var btn = document.getElementById('btn');
    btn.addEventListener('click', function () {
      var open = wrap.classList.toggle('open');
      btn.textContent = open ? '✕' : '💬';
    });
  </script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
