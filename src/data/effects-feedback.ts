import ProgressSqueeze from '../demos/feedback/ProgressSqueeze';
import SkeletonShimmer from '../demos/feedback/SkeletonShimmer';
import ToastSlideIn from '../demos/feedback/ToastSlideIn';
import SpinnerMorph from '../demos/feedback/SpinnerMorph';
import ProgressRing from '../demos/feedback/ProgressRing';
import PullRefresh from '../demos/feedback/PullRefresh';
import SuccessCheck from '../demos/feedback/SuccessCheck';
import LoadingDots from '../demos/feedback/LoadingDots';
import BarLoading from '../demos/feedback/BarLoading';
import ConfettiBurst from '../demos/feedback/ConfettiBurst';
import ErrorShake from '../demos/feedback/ErrorShake';
import TypingIndicator from '../demos/feedback/TypingIndicator';
import ProgressSteps from '../demos/feedback/ProgressSteps';
import SuccessBanner from '../demos/feedback/SuccessBanner';
import ErrorBanner from '../demos/feedback/ErrorBanner';
import WarningBanner from '../demos/feedback/WarningBanner';
import LoadingWave from '../demos/feedback/LoadingWave';
import EmptyState from '../demos/feedback/EmptyState';
import CountdownRing from '../demos/feedback/CountdownRing';
import SaveToast from '../demos/feedback/SaveToast';
import RetryError from '../demos/feedback/RetryError';
import SkeletonCard from '../demos/feedback/SkeletonCard';
import RatingSubmitFeedback from '../demos/feedback/RatingSubmitFeedback';
import StepsComplete from '../demos/feedback/StepsComplete';
import LoadingFadeMask from '../demos/feedback/LoadingFadeMask';
import UploadProgress from '../demos/feedback/UploadProgress';
import PulseDot from '../demos/feedback/PulseDot';
import HeartbeatLoader from '../demos/feedback/HeartbeatLoader';
import ProgressPie from '../demos/feedback/ProgressPie';
import BarberPoleLoader from '../demos/feedback/BarberPoleLoader';
import IndeterminateProgress from '../demos/feedback/IndeterminateProgress';
import BounceLoader from '../demos/feedback/BounceLoader';
import RippleLoader from '../demos/feedback/RippleLoader';
import NotificationBadge from '../demos/feedback/NotificationBadge';
import CopyFeedback from '../demos/feedback/CopyFeedback';
import DeleteUndo from '../demos/feedback/DeleteUndo';
import SubmitLoading from '../demos/feedback/SubmitLoading';
import SaveIndicator from '../demos/feedback/SaveIndicator';
import OfflineBanner from '../demos/feedback/OfflineBanner';
import LoadingGrid from '../demos/feedback/LoadingGrid';
import OrbitDots from '../demos/feedback/OrbitDots';
import ElasticProgress from '../demos/feedback/ElasticProgress';
import ImageLoading from '../demos/feedback/ImageLoading';
import RetryCountdown from '../demos/feedback/RetryCountdown';
import LoadingCurtain from '../demos/feedback/LoadingCurtain';
import SuccessRipple from '../demos/feedback/SuccessRipple';
import ToastStack from '../demos/feedback/ToastStack';
import SegmentedProgress from '../demos/feedback/SegmentedProgress';
import EllipsisLoader from '../demos/feedback/EllipsisLoader';
import FlipLoader from '../demos/feedback/FlipLoader';
import Cube3DLoader from '../demos/feedback/Cube3DLoader';
import IosSpinnerLoader from '../demos/feedback/IosSpinnerLoader';
import DotPulseRingLoader from '../demos/feedback/DotPulseRingLoader';
import MaterialArcLoader from '../demos/feedback/MaterialArcLoader';
import GoogleDotsLoader from '../demos/feedback/GoogleDotsLoader';
import TopProgressBar from '../demos/feedback/TopProgressBar';
import SpringToast from '../demos/feedback/SpringToast';
import GooeyToast from '../demos/feedback/GooeyToast';
import PromiseToast from '../demos/feedback/PromiseToast';
import HourglassLoader from '../demos/feedback/HourglassLoader';
import LiquidFillLoader from '../demos/feedback/LiquidFillLoader';
import EqualizerLoader from '../demos/feedback/EqualizerLoader';
import BatteryLoader from '../demos/feedback/BatteryLoader';
import ScanlineLoader from '../demos/feedback/ScanlineLoader';
import CircularTextLoader from '../demos/feedback/CircularTextLoader';
import CountUpLoader from '../demos/feedback/CountUpLoader';
import SwipeToast from '../demos/feedback/SwipeToast';
import ElasticBallLoader from '../demos/feedback/ElasticBallLoader';
import ShimmerTextLoader from '../demos/feedback/ShimmerTextLoader';
import GearLoader from '../demos/feedback/GearLoader';
import type { Effect } from '../types';

/** 加载与反馈（13 条） */
export const effectsFeedback: Effect[] = [
  {
    id: 'progress-squeeze',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '进度挤压',
    titleEn: 'Progress Squeeze',
    description: '点击开始后进度条从 0% 填充到 100%，填充头的小圆点被挤压成扁圆再回弹。',
    demoComponent: ProgressSqueeze,
    promptZh:
      '点击“开始加载”后，进度条在 2 秒内从 0% 填充到 100%，宽度变化用 ease-out、每步 150ms；填充头的小圆点在填充期间以 500ms 为周期横向压缩到 scaleX(0.55) 再回弹；填充完成后小圆点恢复正圆。',
    promptEn:
      'On clicking "Start", the bar fills from 0% to 100% within 2s, width easing ease-out in 150ms steps; while filling, the dot at the fill head squashes horizontally to scaleX(0.55) and springs back on a 500ms cycle; once complete, the dot returns to a perfect circle.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; }
  .row { display: flex; justify-content: space-between; font-size: 12px; color: #737373; }
  .track { height: 16px; margin-top: 8px; overflow: hidden; border-radius: 999px; background: #e5e5e5; }
  .fill { display: flex; height: 100%; width: 0%; align-items: center; justify-content: flex-end; border-radius: 999px; background: #0ea5e9; transition: width 150ms ease-out; }
  .head { width: 10px; height: 10px; margin-right: 2px; border-radius: 50%; background: rgba(255,255,255,.9); }
  .fill.running .head { animation: squeeze .5s ease-in-out infinite; }
  @keyframes squeeze { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(.55); } }
  .btn { margin-top: 16px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row"><span>上传文件中</span><span id="pct">0%</span></div>
    <div class="track"><div class="fill" id="fill"><span class="head"></span></div></div>
    <button class="btn" id="btn" type="button">开始加载</button>
  </div>
<script>
  var fill = document.getElementById('fill');
  var pct = document.getElementById('pct');
  var btn = document.getElementById('btn');
  var p = 0, timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    p = 0;
    fill.classList.add('running');
    btn.textContent = '加载中…';
    timer = setInterval(function () {
      p = Math.min(100, p + 2);
      fill.style.width = p + '%';
      pct.textContent = p + '%';
      if (p >= 100) {
        clearInterval(timer);
        fill.classList.remove('running');
        btn.textContent = '重新播放';
      }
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
    id: 'skeleton-shimmer',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '骨架闪烁',
    titleEn: 'Skeleton Shimmer',
    description: '内容加载时显示灰色骨架块，一道流光从左向右循环扫过，点击按钮切换为真实内容。',
    demoComponent: SkeletonShimmer,
    promptZh:
      '内容加载时显示灰色骨架块（头像圆 + 三行文本条），一道白色半透明流光以 1.4 秒为周期、ease-in-out 从左向右扫过骨架块并无限循环；点击“模拟加载完成”后骨架淡出，真实内容出现。',
    promptEn:
      'While loading, show grey skeleton blocks (avatar circle + three text lines); a white translucent shimmer sweeps left to right across them every 1.4s with ease-in-out, looping infinitely; clicking "Simulate load complete" fades the skeleton out and reveals the real content.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 320px; padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  .row { display: flex; gap: 12px; }
  .avatar { position: relative; width: 40px; height: 40px; overflow: hidden; border-radius: 50%; background: #e5e5e5; }
  .lines { flex: 1; padding-top: 4px; }
  .line { position: relative; height: 12px; overflow: hidden; border-radius: 6px; background: #e5e5e5; margin-bottom: 8px; }
  .line.short { width: 66%; }
  .line.mid { width: 80%; }
  .shine { position: absolute; top: 0; bottom: 0; width: 50%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.8), transparent); animation: sweep 1.4s ease-in-out infinite; }
  @keyframes sweep { from { left: -60%; } to { left: 120%; } }
  .btn { margin-top: 16px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .content { display: none; gap: 12px; }
  .content.show { display: flex; }
  .content .avatar { display: flex; align-items: center; justify-content: center; background: #0ea5e9; color: #fff; font-weight: 700; }
  .content p { margin: 0; font-size: 13px; line-height: 1.6; color: #525252; }
  .content b { color: #171717; font-size: 14px; }
</style>
</head>
<body>
  <div>
    <div class="card">
      <div class="row" id="skeleton">
        <div class="avatar"><span class="shine"></span></div>
        <div class="lines">
          <div class="line short"><span class="shine"></span></div>
          <div class="line"><span class="shine"></span></div>
          <div class="line mid"><span class="shine"></span></div>
        </div>
      </div>
      <div class="content" id="content">
        <div class="avatar">木</div>
        <div><b>木子李的文章</b><p>骨架屏消失，真实内容已经加载完成，可以正常阅读了。</p></div>
      </div>
    </div>
    <button class="btn" id="btn" type="button">模拟加载完成</button>
  </div>
<script>
  var btn = document.getElementById('btn');
  var skeleton = document.getElementById('skeleton');
  var content = document.getElementById('content');
  var loaded = false;
  btn.addEventListener('click', function () {
    loaded = !loaded;
    skeleton.style.display = loaded ? 'none' : 'flex';
    content.classList.toggle('show', loaded);
    btn.textContent = loaded ? '重新播放骨架屏' : '模拟加载完成';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toast-slide-in',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: 'Toast 滑入',
    titleEn: 'Toast Slide In',
    description: '点击按钮，提示从容器右下角以弹簧曲线滑入，3 秒后自动滑出消失。',
    demoComponent: ToastSlideIn,
    promptZh:
      '点击“弹出提示”后，Toast 从容器右下角外侧 120px 处以 spring(stiffness:400, damping:30) 滑入并淡入；停留 3 秒后以同样曲线滑出消失；再次点击重新计时。',
    promptEn:
      'On clicking "Show toast", the toast slides in from 120px outside the container\'s bottom-right corner with spring(stiffness:400, damping:30) and fades in; after 3s it slides out with the same curve; clicking again restarts the timer.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 360px; height: 220px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .toast { position: absolute; right: 16px; bottom: 16px; display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-radius: 12px; background: #171717; color: #fff; font-size: 14px; box-shadow: 0 10px 24px rgba(0,0,0,.3); transform: translateX(120px); opacity: 0; transition: transform 320ms cubic-bezier(.34, 1.3, .64, 1), opacity 240ms ease; }
  .toast.show { transform: translateX(0); opacity: 1; }
  .dot { display: inline-flex; width: 20px; height: 20px; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; font-size: 12px; }
</style>
</head>
<body>
  <div class="stage">
    <button class="btn" id="btn" type="button">弹出提示</button>
    <div class="toast" id="toast"><span class="dot">✓</span>保存成功</div>
  </div>
<script>
  var toast = document.getElementById('toast');
  var timer = null;
  document.getElementById('btn').addEventListener('click', function () {
    if (timer) clearTimeout(timer);
    toast.classList.add('show');
    timer = setTimeout(function () { toast.classList.remove('show'); }, 3000);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spinner-morph',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '加载旋转形变',
    titleEn: 'Spinner Morph',
    description: '圆环以每秒 360° 持续旋转，同时在圆形与圆角方形之间往复形变并呼吸缩放。',
    demoComponent: SpinnerMorph,
    promptZh:
      '圆环以 1 秒/圈匀速旋转；同时在 1.6 秒内、ease-in-out 往复形变：border-radius 从 50% 变到 28% 再回 50%，scale 从 1 缩到 0.85 再回 1；点击“重新播放”从头开始。',
    promptEn:
      'The ring rotates at a constant 360° per second; at the same time, over 1.6s with ease-in-out it morphs back and forth: border-radius from 50% to 28% and back, scale from 1 down to 0.85 and back; clicking "Replay" restarts it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .spinner { width: 64px; height: 64px; border: 4px solid #e5e5e5; border-top-color: #0ea5e9; border-radius: 50%; animation: spin 1s linear infinite, morph 1.6s ease-in-out infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes morph { 0%, 100% { border-radius: 50%; } 50% { border-radius: 28%; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="spinner" id="spinner"></div>
    <button class="btn" id="btn" type="button">重新播放</button>
  </div>
<script>
  var spinner = document.getElementById('spinner');
  document.getElementById('btn').addEventListener('click', function () {
    spinner.style.animation = 'none';
    void spinner.offsetWidth;
    spinner.style.animation = '';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'progress-ring',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '进度环',
    titleEn: 'Progress Ring',
    description: '点击开始，环形描边从 0% 扫到 100%，中间百分比数字同步递增。',
    demoComponent: ProgressRing,
    promptZh:
      '点击“开始进度”后，半径 34px（周长约 214px）的环形描边在 3 秒内从 0% 扫到 100%，stroke-dashoffset 按 ease-out 每 30ms 更新一次，中间数字同步递增；描边端点为圆角。',
    promptEn:
      'On clicking "Start", a ring of radius 34px (circumference ~214px) sweeps from 0% to 100% in 3s, stroke-dashoffset updating every 30ms with ease-out, the center number counting up in sync; stroke ends are rounded.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .ring { position: relative; width: 96px; height: 96px; }
  .ring svg { width: 96px; height: 96px; transform: rotate(-90deg); }
  .ring circle { fill: none; stroke-width: 8; }
  .track { stroke: #e5e5e5; }
  .fill { stroke: #0ea5e9; stroke-linecap: round; transition: stroke-dashoffset 100ms ease-out; }
  .num { position: absolute; inset: 0; display: grid; place-items: center; font-size: 18px; font-weight: 700; color: #171717; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="ring">
      <svg viewBox="0 0 96 96">
        <circle class="track" cx="48" cy="48" r="34"></circle>
        <circle class="fill" id="fill" cx="48" cy="48" r="34" stroke-dasharray="213.6" stroke-dashoffset="213.6"></circle>
      </svg>
      <span class="num" id="num">0%</span>
    </div>
    <button class="btn" id="btn" type="button">开始进度</button>
  </div>
<script>
  var fill = document.getElementById('fill');
  var num = document.getElementById('num');
  var btn = document.getElementById('btn');
  var p = 0, timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    p = 0;
    btn.textContent = '进行中…';
    timer = setInterval(function () {
      p = Math.min(100, p + 1);
      fill.style.strokeDashoffset = (213.6 * (1 - p / 100)).toFixed(1);
      num.textContent = p + '%';
      if (p >= 100) { clearInterval(timer); btn.textContent = '重新播放'; }
    }, 30);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pull-refresh',
    componentCategory: '加载与反馈',
    interactionType: '拖拽/滑动',
    titleZh: '下拉刷新',
    titleEn: 'Pull to Refresh',
    description: '在列表顶部向下拖动，下拉超过 70px 松手触发刷新，1.2 秒后顶部插入一条新内容。',
    demoComponent: PullRefresh,
    promptZh:
      '在列表顶部按住向下拖，列表跟随手指以 0.6 倍阻尼下移，最大 120px，顶部出现“下拉刷新”提示；下拉超过 70px 时提示变为“松开立即刷新”，松手后列表回弹到 48px 并进入刷新状态，1.2 秒后顶部插入一条新内容、列表回到原位；不足 70px 松手则直接回弹。',
    promptEn:
      'Drag down from the top of the list: it follows the finger with 0.6x damping up to 120px and shows a "Pull to refresh" hint; past 70px the hint becomes "Release to refresh"; on release it springs back to 48px, refreshes for 1.2s, then inserts a new item at the top and returns to rest; releasing below 70px just springs back.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .list { width: 320px; height: 240px; overflow: hidden; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; touch-action: none; user-select: none; }
  .inner { transition: transform 300ms cubic-bezier(.22,1,.36,1); }
  .inner.dragging { transition: none; }
  .hint { display: flex; height: 48px; align-items: center; justify-content: center; gap: 8px; font-size: 12px; color: #737373; }
  .spin { width: 16px; height: 16px; border: 2px solid #d4d4d4; border-top-color: #0ea5e9; border-radius: 50%; animation: rot .8s linear infinite; }
  @keyframes rot { to { transform: rotate(360deg); } }
  .item { padding: 12px 16px; border-top: 1px solid #f5f5f5; font-size: 14px; color: #404040; }
</style>
</head>
<body>
  <div class="list" id="list">
    <div class="inner" id="inner">
      <div class="hint" id="hint">在列表顶部向下拉</div>
      <div id="items">
        <div class="item">消息 3</div>
        <div class="item">消息 2</div>
        <div class="item">消息 1</div>
      </div>
    </div>
  </div>
<script>
  var list = document.getElementById('list');
  var inner = document.getElementById('inner');
  var hint = document.getElementById('hint');
  var items = document.getElementById('items');
  var dragging = false, startY = 0, pull = 0, refreshing = false, count = 4;
  list.addEventListener('pointerdown', function (e) {
    if (refreshing) return;
    dragging = true; startY = e.clientY;
    inner.classList.add('dragging');
  });
  list.addEventListener('pointermove', function (e) {
    if (!dragging || refreshing) return;
    pull = Math.max(0, Math.min(120, (e.clientY - startY) * 0.6));
    inner.style.transform = 'translateY(' + pull + 'px)';
    hint.textContent = pull > 70 ? '松开立即刷新' : pull > 0 ? '继续下拉…' : '在列表顶部向下拉';
  });
  function end() {
    if (!dragging) return;
    dragging = false;
    inner.classList.remove('dragging');
    if (pull > 70) {
      refreshing = true;
      pull = 48;
      inner.style.transform = 'translateY(48px)';
      hint.innerHTML = '<span class="spin"></span>刷新中…';
      setTimeout(function () {
        var div = document.createElement('div');
        div.className = 'item';
        div.textContent = '新消息 ' + count;
        count++;
        items.insertBefore(div, items.firstChild);
        refreshing = false;
        pull = 0;
        inner.style.transform = 'translateY(0)';
        hint.textContent = '在列表顶部向下拉';
      }, 1200);
    } else {
      pull = 0;
      inner.style.transform = 'translateY(0)';
      hint.textContent = '在列表顶部向下拉';
    }
  }
  list.addEventListener('pointerup', end);
  list.addEventListener('pointerleave', end);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'success-check',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '成功勾选动画',
    titleEn: 'Success Check',
    description: '点击完成，圆环弹簧弹出、勾选沿路径画出，同时 8 颗粒子向四周飞散淡出。',
    demoComponent: SuccessCheck,
    promptZh:
      '点击“完成支付”后，绿色圆环以 spring(stiffness:300, damping:18) 从 0.6 缩放弹出；勾选路径在 450ms 内按 stroke-dashoffset 从 0 画到 1；同时 8 颗粒子以 45° 间隔向四周飞出 52px、0.7 秒内 ease-out 淡出。',
    promptEn:
      'On clicking "Complete payment", a green ring pops in from scale 0.6 with spring(stiffness:300, damping:18); the check path draws from 0 to 1 in 450ms via stroke-dashoffset; simultaneously 8 particles fly outward at 45° intervals to 52px and fade out over 0.7s with ease-out.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .stage { position: relative; width: 96px; height: 96px; display: grid; place-items: center; }
  .ring { width: 80px; height: 80px; display: grid; place-items: center; border: 4px solid #10b981; border-radius: 50%; background: #ecfdf5; opacity: .35; transform: scale(.6); transition: transform 400ms cubic-bezier(.34,1.56,.64,1), opacity 300ms ease; }
  .ring.on { opacity: 1; transform: scale(1); }
  .ring svg { width: 40px; height: 40px; }
  .ring path { stroke: #10b981; stroke-width: 3; fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 30; stroke-dashoffset: 30; transition: stroke-dashoffset 450ms ease-out .1s; }
  .ring.on path { stroke-dashoffset: 0; }
  .dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #10b981; opacity: 0; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage" id="stage">
      <div class="ring" id="ring">
        <svg viewBox="0 0 24 24"><path d="M4 12.5 L9.5 18 L20 6.5"></path></svg>
      </div>
    </div>
    <button class="btn" id="btn" type="button">完成支付</button>
  </div>
<script>
  var stage = document.getElementById('stage');
  var ring = document.getElementById('ring');
  document.getElementById('btn').addEventListener('click', function () {
    ring.classList.remove('on');
    void ring.offsetWidth;
    ring.classList.add('on');
    for (var i = 0; i < 8; i++) {
      var d = document.createElement('span');
      d.className = 'dot';
      stage.appendChild(d);
      var a = (i * 45 * Math.PI) / 180;
      var x = Math.cos(a) * 52, y = Math.sin(a) * 52;
      d.style.transition = 'transform .7s ease-out, opacity .7s ease-out';
      d.style.opacity = '1';
      requestAnimationFrame(function (el, dx, dy) {
        return function () { el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.4)'; el.style.opacity = '0'; };
      }(d, x, y));
      setTimeout(function (el) { return function () { el.remove(); }; }(d), 800);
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
    id: 'loading-dots',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '加载圆点跳动',
    titleEn: 'Loading Dots',
    description: '三个圆点依次向上弹跳 10px，间隔 150ms 循环，点击按钮可开始或停止。',
    demoComponent: LoadingDots,
    promptZh:
      '三个直径 16px 的圆点依次向上弹跳 12px 再落回，每个弹跳周期 600ms、ease-in-out，相邻圆点延迟 150ms，形成波浪；点击“停止”后圆点回到原位并静止。',
    promptEn:
      'Three 16px dots bounce up 12px in turn, each bounce lasting 600ms with ease-in-out and a 150ms stagger between dots, forming a wave; clicking "Stop" returns the dots to rest.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .dots { display: flex; align-items: flex-end; gap: 8px; height: 40px; }
  .dot { width: 16px; height: 16px; border-radius: 50%; background: #0ea5e9; }
  .dots.on .dot { animation: bounce .6s ease-in-out infinite; }
  .dots.on .dot:nth-child(2) { animation-delay: .15s; }
  .dots.on .dot:nth-child(3) { animation-delay: .3s; }
  @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="dots on" id="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var dots = document.getElementById('dots');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var on = dots.classList.toggle('on');
    btn.textContent = on ? '停止' : '开始跳动';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bar-loading',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '条形加载',
    titleEn: 'Bar Loading',
    description: '点击开始，斜条纹进度条从 0% 线性填充到 100%，条纹以 0.8 秒为周期流动。',
    demoComponent: BarLoading,
    promptZh:
      '点击“开始加载”后，斜 45° 条纹进度条在 2.5 秒内从 0% 线性填充到 100%，宽度每 25ms 更新 1%；条纹背景以 0.8 秒为周期、linear 无限向右流动；填满后条纹停止。',
    promptEn:
      'On clicking "Start", a 45° striped bar fills linearly from 0% to 100% in 2.5s, width updating 1% every 25ms; the stripe background flows rightward on a 0.8s linear loop; stripes stop once full.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; }
  .row { display: flex; justify-content: space-between; font-size: 12px; color: #737373; }
  .track { height: 12px; margin-top: 8px; overflow: hidden; border-radius: 999px; background: #e5e5e5; }
  .fill { height: 100%; width: 0%; border-radius: 999px; background: repeating-linear-gradient(-45deg, #0ea5e9 0 12px, #38bdf8 12px 24px); background-size: 34px 100%; transition: width 100ms linear; }
  .fill.running { animation: flow .8s linear infinite; }
  @keyframes flow { from { background-position-x: 0; } to { background-position-x: 34px; } }
  .btn { margin-top: 16px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row"><span>正在下载</span><span id="pct">0%</span></div>
    <div class="track"><div class="fill" id="fill"></div></div>
    <button class="btn" id="btn" type="button">开始加载</button>
  </div>
<script>
  var fill = document.getElementById('fill');
  var pct = document.getElementById('pct');
  var btn = document.getElementById('btn');
  var p = 0, timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    p = 0;
    fill.classList.add('running');
    btn.textContent = '加载中…';
    timer = setInterval(function () {
      p = Math.min(100, p + 1);
      fill.style.width = p + '%';
      pct.textContent = p + '%';
      if (p >= 100) {
        clearInterval(timer);
        fill.classList.remove('running');
        btn.textContent = '重新播放';
      }
    }, 25);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'confetti-burst',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '彩带爆发',
    titleEn: 'Confetti Burst',
    description: '点击按钮，24 片彩带从中心向四周喷出、旋转下落，0.9 秒内淡出。',
    demoComponent: ConfettiBurst,
    promptZh:
      '点击“喷彩带”后，24 片 6–12px 的彩带从按钮中心沿 360° 均匀喷出，飞出 60–130px，同时旋转 -270° 到 270°、下落 70px，0.9 秒内 ease-out 淡出；每次点击重新生成。',
    promptEn:
      'On clicking "Burst", 24 confetti pieces (6–12px) spray from the button center across 360°, flying 60–130px while rotating -270° to 270° and falling 70px, fading out over 0.9s with ease-out; each click generates a fresh burst.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 220px; height: 160px; display: grid; place-items: center; }
  .btn { position: relative; z-index: 1; border: 0; border-radius: 999px; background: #f43f5e; color: #fff; padding: 12px 24px; font: 600 14px/1 system-ui; cursor: pointer; box-shadow: 0 8px 20px rgba(244,63,94,.3); }
  .piece { position: absolute; left: 50%; top: 50%; border-radius: 2px; pointer-events: none; transition: transform .9s ease-out, opacity .9s ease-out; }
</style>
</head>
<body>
  <div class="stage" id="stage">
    <button class="btn" id="btn" type="button">喷彩带</button>
  </div>
<script>
  var stage = document.getElementById('stage');
  var colors = ['#f43f5e', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
  document.getElementById('btn').addEventListener('click', function () {
    for (var i = 0; i < 24; i++) {
      var el = document.createElement('span');
      el.className = 'piece';
      var size = 6 + Math.random() * 6;
      el.style.width = size + 'px';
      el.style.height = (size * 0.6) + 'px';
      el.style.background = colors[i % colors.length];
      stage.appendChild(el);
      var angle = (i / 24) * Math.PI * 2 + Math.random() * 0.5;
      var dist = 60 + Math.random() * 70;
      var x = Math.cos(angle) * dist;
      var y = Math.sin(angle) * dist - 30;
      var rot = Math.random() * 540 - 270;
      requestAnimationFrame(function (p, dx, dy, r) {
        return function () {
          p.style.transform = 'translate(' + dx + 'px,' + (dy + 70) + 'px) rotate(' + r + 'deg)';
          p.style.opacity = '0';
        };
      }(el, x, y, rot));
      setTimeout(function (p) { return function () { p.remove(); }; }(el), 1000);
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
    id: 'error-shake',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '错误抖动',
    titleEn: 'Error Shake',
    description: '提交少于 4 位的密码时，输入框在 400ms 内左右抖动 5 次并变红提示错误。',
    demoComponent: ErrorShake,
    promptZh:
      '点击“提交”时若密码少于 4 位，输入框在 400ms 内按 x 位移 [0, -12, 12, -8, 8, -4, 0] 左右抖动，边框在 200ms 内变为红色并显示错误文案；输入正确时不抖动、边框恢复。',
    promptEn:
      'On clicking "Submit" with a password shorter than 4 characters, the input shakes horizontally over 400ms with x offsets [0, -12, 12, -8, 8, -4, 0], its border turns red within 200ms and an error message appears; a valid input does not shake and the border recovers.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 8px; width: 320px; }
  input { width: 100%; box-sizing: border-box; padding: 12px 16px; border: 2px solid #e5e5e5; border-radius: 12px; font-size: 14px; outline: none; background: #fff; transition: border-color 200ms ease; }
  input.error { border-color: #ef4444; }
  input.shake { animation: shake .4s ease-in-out; }
  @keyframes shake { 0%, 100% { transform: translateX(0); } 16% { transform: translateX(-12px); } 33% { transform: translateX(12px); } 50% { transform: translateX(-8px); } 66% { transform: translateX(8px); } 83% { transform: translateX(-4px); } }
  .msg { height: 16px; font-size: 12px; color: #ef4444; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <input id="input" type="password" placeholder="请输入密码（至少 4 位）">
    <div class="msg" id="msg"></div>
    <button class="btn" id="btn" type="button">提交</button>
  </div>
<script>
  var input = document.getElementById('input');
  var msg = document.getElementById('msg');
  document.getElementById('btn').addEventListener('click', function () {
    if (input.value.trim().length < 4) {
      msg.textContent = '密码至少 4 位，请重新输入';
      input.classList.add('error');
      input.classList.remove('shake');
      void input.offsetWidth;
      input.classList.add('shake');
    } else {
      msg.textContent = '';
      input.classList.remove('error');
    }
  });
  input.addEventListener('input', function () {
    msg.textContent = '';
    input.classList.remove('error');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'typing-indicator',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '输入中指示器',
    titleEn: 'Typing Indicator',
    description: '对方正在输入时，聊天气泡内三点依次弹跳并明暗呼吸，点击按钮可开始或停止。',
    demoComponent: TypingIndicator,
    promptZh:
      '对方正在输入时，灰色聊天气泡内三个直径 10px 的圆点依次向上弹跳 5px、同时透明度在 0.4 到 1 之间呼吸，每个周期 900ms、ease-in-out，相邻圆点延迟 150ms；点击“停止输入”后圆点静止在 0.4 透明度。',
    promptEn:
      'While the other side is typing, three 10px dots inside a grey chat bubble bounce up 5px in turn while their opacity breathes between 0.4 and 1, each cycle 900ms with ease-in-out and a 150ms stagger; clicking "Stop typing" freezes the dots at 0.4 opacity.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; width: 320px; }
  .bubble { padding: 12px 16px; border-radius: 16px; border-bottom-left-radius: 4px; background: #f5f5f5; font-size: 14px; color: #404040; }
  .typing { display: flex; align-items: center; gap: 6px; height: 44px; padding: 0 16px; border-radius: 16px; border-bottom-left-radius: 4px; background: #f5f5f5; }
  .typing span { width: 10px; height: 10px; border-radius: 50%; background: #a3a3a3; opacity: .4; }
  .typing.on span { animation: typing .9s ease-in-out infinite; }
  .typing.on span:nth-child(2) { animation-delay: .15s; }
  .typing.on span:nth-child(3) { animation-delay: .3s; }
  @keyframes typing { 0%, 100% { transform: translateY(0); opacity: .4; } 50% { transform: translateY(-5px); opacity: 1; } }
  .btn { align-self: center; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="bubble">你好，在吗？</div>
    <div class="typing on" id="typing"><span></span><span></span><span></span></div>
    <button class="btn" id="btn" type="button">停止输入</button>
  </div>
<script>
  var typing = document.getElementById('typing');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var on = typing.classList.toggle('on');
    btn.textContent = on ? '停止输入' : '开始输入';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'progress-steps',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '步骤进度',
    titleEn: 'Progress Steps',
    description: '点击下一步，当前步骤打勾、连接线填充到下一站，到达终点后可重置。',
    demoComponent: ProgressSteps,
    promptZh:
      '共 4 步（下单、付款、发货、签收）；点击“下一步”时，已完成步骤的圆圈在 200ms 内变为蓝色并打勾，连接线在 400ms 内 ease-in-out 填充到下一站，当前步骤圆圈放大到 1.15 再回落；到达第 4 步后按钮置灰，点击“重置”回到第 1 步。',
    promptEn:
      'Four steps (Order, Pay, Ship, Sign); on clicking "Next", completed step circles turn blue with a check within 200ms, the connector line fills to the next stop in 400ms with ease-in-out, and the current circle pulses to 1.15 and back; at step 4 the button disables, and "Reset" returns to step 1.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; width: 360px; }
  .steps { position: relative; display: flex; justify-content: space-between; width: 100%; }
  .track { position: absolute; left: 0; right: 0; top: 16px; height: 2px; background: #e5e5e5; }
  .fill { position: absolute; left: 0; top: 16px; height: 2px; width: 0%; background: #0ea5e9; transition: width 400ms ease-in-out; }
  .step { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; width: 48px; }
  .dot { display: grid; place-items: center; width: 32px; height: 32px; border: 2px solid #d4d4d4; border-radius: 50%; background: #fff; color: #a3a3a3; font-size: 13px; font-weight: 700; transition: all 200ms ease; }
  .step.done .dot { border-color: #0ea5e9; background: #0ea5e9; color: #fff; }
  .step.active .dot { border-color: #0ea5e9; color: #0ea5e9; animation: pulse .4s ease; }
  @keyframes pulse { 50% { transform: scale(1.15); } }
  .step span { font-size: 12px; color: #737373; }
  .step.active span { font-weight: 600; color: #171717; }
  .row { display: flex; gap: 8px; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
  .btn.ghost { background: #fff; color: #404040; border: 1px solid #d4d4d4; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="steps" id="steps">
      <div class="track"></div>
      <div class="fill" id="fill"></div>
      <div class="step active"><div class="dot">1</div><span>下单</span></div>
      <div class="step"><div class="dot">2</div><span>付款</span></div>
      <div class="step"><div class="dot">3</div><span>发货</span></div>
      <div class="step"><div class="dot">4</div><span>签收</span></div>
    </div>
    <div class="row">
      <button class="btn" id="next" type="button">下一步</button>
      <button class="btn ghost" id="reset" type="button">重置</button>
    </div>
  </div>
<script>
  var steps = document.querySelectorAll('#steps .step');
  var fill = document.getElementById('fill');
  var nextBtn = document.getElementById('next');
  var current = 0;
  function render() {
    steps.forEach(function (s, i) {
      s.classList.toggle('done', i < current);
      s.classList.toggle('active', i === current);
      s.querySelector('.dot').textContent = i < current ? '✓' : String(i + 1);
    });
    fill.style.width = (current / (steps.length - 1)) * 100 + '%';
    nextBtn.disabled = current === steps.length - 1;
  }
  nextBtn.addEventListener('click', function () {
    current = Math.min(steps.length - 1, current + 1);
    render();
  });
  document.getElementById('reset').addEventListener('click', function () {
    current = 0;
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
    id: 'success-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '成功提示条',
    titleEn: 'Success Banner',
    description: '点击触发，绿色提示条从容器顶部以弹簧曲线滑下，3 秒后自动收起，也可手动关闭。',
    demoComponent: SuccessBanner,
    promptZh:
      '点击“触发成功提示”后，绿色提示条从容器顶部外侧 64px 处以 spring(stiffness:380, damping:30) 滑入并淡入，左侧打勾圆标先出现；停留 3 秒后以同样曲线滑出收起；点击右侧关闭按钮立即收起。',
    promptEn:
      'On clicking "Trigger success", a green banner slides in from 64px above the container with spring(stiffness:380, damping:30) and fades in, the check badge appearing first; it slides away after 3s with the same curve; the close button dismisses it immediately.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 360px; height: 220px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .banner { position: absolute; left: 16px; right: 16px; top: 16px; display: flex; align-items: center; gap: 10px; padding: 12px 14px; border: 1px solid #a7f3d0; border-radius: 12px; background: #ecfdf5; color: #065f46; font-size: 14px; box-shadow: 0 8px 20px rgba(0,0,0,.12); transform: translateY(-70px); opacity: 0; transition: transform 380ms cubic-bezier(.34, 1.3, .64, 1), opacity 240ms ease; }
  .banner.show { transform: translateY(0); opacity: 1; }
  .badge { display: flex; width: 24px; height: 24px; flex: none; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; color: #fff; font-size: 12px; }
  .banner span.txt { flex: 1; }
  .close { border: 0; background: none; color: #059669; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="stage">
    <button class="btn" id="btn" type="button">触发成功提示</button>
    <div class="banner" id="banner"><span class="badge">✓</span><span class="txt">操作成功，内容已同步到云端。</span><button class="close" id="close" type="button">✕</button></div>
  </div>
<script>
  var banner = document.getElementById('banner');
  var timer = null;
  function show() {
    if (timer) clearTimeout(timer);
    banner.classList.add('show');
    timer = setTimeout(function () { banner.classList.remove('show'); }, 3000);
  }
  document.getElementById('btn').addEventListener('click', show);
  document.getElementById('close').addEventListener('click', function () {
    if (timer) clearTimeout(timer);
    banner.classList.remove('show');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'error-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '错误提示条',
    titleEn: 'Error Banner',
    description: '点击触发，红色提示条从容器顶部滑下，带“重试”按钮，点击后转圈 1.2 秒变为成功态。',
    demoComponent: ErrorBanner,
    promptZh:
      '点击“触发错误提示”后，红色提示条从容器顶部外侧 64px 处以 spring(stiffness:380, damping:30) 滑入；点击“重试”后文案变为“正在重新提交…”，1.2 秒后提示条在 300ms 内由红变绿并显示“重试成功，内容已保存”。',
    promptEn:
      'On clicking "Trigger error", a red banner slides in from 64px above the container with spring(stiffness:380, damping:30); clicking "Retry" changes the text to "Retrying…", and after 1.2s the banner turns green within 300ms and shows "Retry succeeded, content saved".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 360px; height: 220px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .banner { position: absolute; left: 16px; right: 16px; top: 16px; display: flex; align-items: center; gap: 10px; padding: 12px 14px; border: 1px solid #fecaca; border-radius: 12px; background: #fef2f2; color: #991b1b; font-size: 14px; box-shadow: 0 8px 20px rgba(0,0,0,.12); transform: translateY(-70px); opacity: 0; transition: transform 380ms cubic-bezier(.34, 1.3, .64, 1), opacity 240ms ease, background 300ms ease; }
  .banner.show { transform: translateY(0); opacity: 1; }
  .banner.ok { border-color: #a7f3d0; background: #ecfdf5; color: #065f46; }
  .badge { display: flex; width: 24px; height: 24px; flex: none; align-items: center; justify-content: center; border-radius: 50%; background: #ef4444; color: #fff; font-size: 12px; }
  .banner.ok .badge { background: #10b981; }
  .txt { flex: 1; }
  .retry { border: 0; border-radius: 999px; background: #ef4444; color: #fff; padding: 5px 12px; font: 600 12px/1 system-ui; cursor: pointer; }
  .close { border: 0; background: none; color: inherit; font-size: 14px; cursor: pointer; }
</style>
</head>
<body>
  <div class="stage">
    <button class="btn" id="btn" type="button">触发错误提示</button>
    <div class="banner" id="banner"><span class="badge" id="badge">!</span><span class="txt" id="txt">保存失败，服务器返回了错误。</span><button class="retry" id="retry" type="button">重试</button><button class="close" id="close" type="button">✕</button></div>
  </div>
<script>
  var banner = document.getElementById('banner');
  var txt = document.getElementById('txt');
  var badge = document.getElementById('badge');
  var retry = document.getElementById('retry');
  document.getElementById('btn').addEventListener('click', function () {
    banner.classList.remove('ok');
    txt.textContent = '保存失败，服务器返回了错误。';
    badge.textContent = '!';
    retry.style.display = '';
    banner.classList.add('show');
  });
  retry.addEventListener('click', function () {
    txt.textContent = '正在重新提交…';
    retry.style.display = 'none';
    setTimeout(function () {
      banner.classList.add('ok');
      txt.textContent = '重试成功，内容已保存。';
      badge.textContent = '✓';
    }, 1200);
  });
  document.getElementById('close').addEventListener('click', function () { banner.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'warning-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '警告提示条',
    titleEn: 'Warning Banner',
    description: '点击触发，琥珀色提示条从顶部滑下并轻微左右摆动一次，点击“我知道了”收起。',
    demoComponent: WarningBanner,
    promptZh:
      '点击“触发警告提示”后，琥珀色提示条从容器顶部外侧 64px 处以 spring(stiffness:380, damping:30) 滑入，落位后在 300ms 内按 x 位移 [0, -6, 6, -3, 0] 左右摆动一次；点击“我知道了”后以同样曲线滑出收起。',
    promptEn:
      'On clicking "Trigger warning", an amber banner slides in from 64px above the container with spring(stiffness:380, damping:30), then wobbles once within 300ms with x offsets [0, -6, 6, -3, 0]; clicking "Got it" slides it away with the same curve.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 360px; height: 220px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .banner { position: absolute; left: 16px; right: 16px; top: 16px; display: flex; align-items: center; gap: 10px; padding: 12px 14px; border: 1px solid #fde68a; border-radius: 12px; background: #fffbeb; color: #92400e; font-size: 14px; box-shadow: 0 8px 20px rgba(0,0,0,.12); transform: translateY(-70px); opacity: 0; transition: transform 380ms cubic-bezier(.34, 1.3, .64, 1), opacity 240ms ease; }
  .banner.show { transform: translateY(0); opacity: 1; animation: wobble .3s ease .35s; }
  @keyframes wobble { 0% { transform: translateX(0); } 25% { transform: translateX(-6px); } 50% { transform: translateX(6px); } 75% { transform: translateX(-3px); } 100% { transform: translateX(0); } }
  .badge { display: flex; width: 24px; height: 24px; flex: none; align-items: center; justify-content: center; border-radius: 50%; background: #f59e0b; color: #fff; font-size: 12px; font-weight: 700; }
  .txt { flex: 1; }
  .ok { border: 0; border-radius: 999px; background: #f59e0b; color: #fff; padding: 5px 12px; font: 600 12px/1 system-ui; cursor: pointer; white-space: nowrap; }
</style>
</head>
<body>
  <div class="stage">
    <button class="btn" id="btn" type="button">触发警告提示</button>
    <div class="banner" id="banner"><span class="badge">!</span><span class="txt">存储空间仅剩 8%，请及时清理不常用的文件。</span><button class="ok" id="ok" type="button">我知道了</button></div>
  </div>
<script>
  var banner = document.getElementById('banner');
  document.getElementById('btn').addEventListener('click', function () {
    banner.classList.remove('show');
    void banner.offsetWidth;
    banner.classList.add('show');
  });
  document.getElementById('ok').addEventListener('click', function () { banner.classList.remove('show'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'loading-wave',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '加载波浪条',
    titleEn: 'Loading Wave',
    description: '加载时 12 根竖条依次起伏成波浪，点击按钮可开始或停止。',
    demoComponent: LoadingWave,
    promptZh:
      '12 根宽 8px 的竖条排成一排，加载时每根在 1.2 秒内 ease-in-out 从 12px 起伏到 52px 再落回，相邻竖条延迟 90ms，形成从左向右的波浪并无限循环；点击“停止波浪”后所有竖条在 300ms 内回到 12px 并静止。',
    promptEn:
      'Twelve 8px-wide vertical bars in a row: while loading, each bar rises from 12px to 52px and back within 1.2s with ease-in-out, staggered 90ms apart to form a left-to-right wave looping infinitely; clicking "Stop wave" returns all bars to 12px within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .wave { display: flex; align-items: flex-end; gap: 6px; height: 64px; }
  .bar { width: 8px; height: 12px; border-radius: 999px; background: #0ea5e9; transition: height .3s ease; }
  .wave.on .bar { animation: wave 1.2s ease-in-out infinite; }
  .wave.on .bar:nth-child(2) { animation-delay: .09s; }
  .wave.on .bar:nth-child(3) { animation-delay: .18s; }
  .wave.on .bar:nth-child(4) { animation-delay: .27s; }
  .wave.on .bar:nth-child(5) { animation-delay: .36s; }
  .wave.on .bar:nth-child(6) { animation-delay: .45s; }
  .wave.on .bar:nth-child(7) { animation-delay: .54s; }
  .wave.on .bar:nth-child(8) { animation-delay: .63s; }
  .wave.on .bar:nth-child(9) { animation-delay: .72s; }
  .wave.on .bar:nth-child(10) { animation-delay: .81s; }
  .wave.on .bar:nth-child(11) { animation-delay: .9s; }
  .wave.on .bar:nth-child(12) { animation-delay: .99s; }
  @keyframes wave { 0%, 100% { height: 12px; } 50% { height: 52px; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="wave on" id="wave"><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span></div>
    <p id="label">正在加载数据…</p>
    <button class="btn" id="btn" type="button">停止波浪</button>
  </div>
<script>
  var wave = document.getElementById('wave');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = wave.classList.toggle('on');
    btn.textContent = on ? '停止波浪' : '开始波浪';
    label.textContent = on ? '正在加载数据…' : '已停止';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'empty-state',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '空状态',
    titleEn: 'Empty State',
    description: '点击清空后列表淡出、空状态插画淡入；点击添加数据可恢复列表。',
    demoComponent: EmptyState,
    promptZh:
      '点击“清空列表”后，三条文件列表在 300ms 内 ease-out 淡出并下移 12px，随后空状态（虚线圆框插画 + “这里空空如也”文案）在 300ms 内从下方 12px 处淡入；点击“添加数据”后空状态淡出、列表重新淡入。',
    promptEn:
      'On clicking "Clear list", the three file rows fade out and drop 12px within 300ms with ease-out, then the empty state (dashed-circle illustration + "Nothing here yet") fades in from 12px below within 300ms; clicking "Add data" fades the empty state out and the list back in.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; text-align: center; }
  .panel { transition: opacity .3s ease-out, transform .3s ease-out; }
  .panel.hide { opacity: 0; transform: translateY(12px); pointer-events: none; position: absolute; }
  .item { display: flex; align-items: center; gap: 8px; padding: 12px 16px; margin-bottom: 8px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 14px; color: #404040; text-align: left; }
  .empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px 0; }
  .art { display: grid; place-items: center; width: 64px; height: 64px; border: 2px dashed #d4d4d4; border-radius: 50%; font-size: 24px; color: #a3a3a3; }
  .empty b { font-size: 14px; color: #171717; }
  .empty p { margin: 0; font-size: 12px; color: #737373; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; margin-top: 8px; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="panel" id="list">
      <div class="item">▣ 设计稿 v3.sketch</div>
      <div class="item">▣ 项目计划书.pdf</div>
      <div class="item">▣ 会议纪要.docx</div>
      <button class="btn" id="clear" type="button">清空列表</button>
    </div>
    <div class="panel hide" id="empty">
      <div class="empty">
        <div class="art">□</div>
        <b>这里空空如也</b>
        <p>还没有任何文件，点击下方按钮添加第一个文件。</p>
        <button class="btn" id="add" type="button">添加数据</button>
      </div>
    </div>
  </div>
<script>
  var list = document.getElementById('list');
  var empty = document.getElementById('empty');
  document.getElementById('clear').addEventListener('click', function () {
    list.classList.add('hide');
    empty.classList.remove('hide');
  });
  document.getElementById('add').addEventListener('click', function () {
    empty.classList.add('hide');
    list.classList.remove('hide');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'countdown-ring',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '倒计时圆环',
    titleEn: 'Countdown Ring',
    description: '点击开始，圆环从 10 秒倒数到 0，描边随时间缩短，结束时圆环变绿并显示完成。',
    demoComponent: CountdownRing,
    promptZh:
      '点击“开始倒计时”后，半径 40px（周长约 251px）的圆环从 10 秒开始每秒减 1，stroke-dashoffset 在 1 秒内 linear 均匀缩短，中间数字同步递减；到 0 时圆环描边在 300ms 内变为绿色并显示打勾；点击“重置”回到 10 秒。',
    promptEn:
      'On clicking "Start countdown", a ring of radius 40px (circumference ~251px) counts down from 10s, one second at a time, stroke-dashoffset shrinking linearly each second and the center number decreasing in sync; at 0 the ring turns green within 300ms and shows a check; "Reset" returns to 10s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .ring { position: relative; width: 112px; height: 112px; }
  .ring svg { width: 112px; height: 112px; transform: rotate(-90deg); }
  .ring circle { fill: none; stroke-width: 8; }
  .track { stroke: #e5e5e5; }
  .fill { stroke: #f59e0b; stroke-linecap: round; transition: stroke-dashoffset 1s linear, stroke 300ms ease; }
  .fill.done { stroke: #10b981; }
  .num { position: absolute; inset: 0; display: grid; place-items: center; font-size: 20px; font-weight: 700; color: #171717; }
  .row { display: flex; gap: 8px; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn.ghost { background: #fff; color: #404040; border: 1px solid #d4d4d4; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="ring">
      <svg viewBox="0 0 96 96">
        <circle class="track" cx="48" cy="48" r="40"></circle>
        <circle class="fill" id="fill" cx="48" cy="48" r="40" stroke-dasharray="251.3" stroke-dashoffset="0"></circle>
      </svg>
      <span class="num" id="num">10s</span>
    </div>
    <p id="label">点击开始倒计时</p>
    <div class="row">
      <button class="btn" id="toggle" type="button">开始倒计时</button>
      <button class="btn ghost" id="reset" type="button">重置</button>
    </div>
  </div>
<script>
  var fill = document.getElementById('fill');
  var num = document.getElementById('num');
  var label = document.getElementById('label');
  var toggle = document.getElementById('toggle');
  var TOTAL = 10, left = TOTAL, running = false, timer = null;
  function render() {
    fill.style.strokeDashoffset = (251.3 * (1 - left / TOTAL)).toFixed(1);
    fill.classList.toggle('done', left === 0);
    num.textContent = left === 0 ? '✓' : left + 's';
    label.textContent = left === 0 ? '倒计时结束' : running ? '倒计时进行中…' : '点击开始倒计时';
    toggle.textContent = left === 0 ? '重新开始' : running ? '暂停' : '开始倒计时';
  }
  toggle.addEventListener('click', function () {
    if (left === 0) { left = TOTAL; }
    running = !running;
    if (running) {
      timer = setInterval(function () {
        left = Math.max(0, left - 1);
        if (left === 0) { running = false; clearInterval(timer); }
        render();
      }, 1000);
    } else if (timer) clearInterval(timer);
    render();
  });
  document.getElementById('reset').addEventListener('click', function () {
    if (timer) clearInterval(timer);
    running = false; left = TOTAL; render();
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
    id: 'save-toast',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '保存提示',
    titleEn: 'Save Toast',
    description: '点击保存，按钮先变加载态，成功后底部浮出“已保存”提示，2.5 秒后自动消失。',
    demoComponent: SaveToast,
    promptZh:
      '点击“保存文档”后，按钮先进入加载态（转圈 + “保存中…”）持续 900ms；成功后底部中央浮出黑色提示条，从下方 48px 处以 spring(stiffness:400, damping:28) 滑入，含绿色打勾圆标；停留 2.5 秒后滑出消失。',
    promptEn:
      'On clicking "Save", the button enters a loading state (spinner + "Saving…") for 900ms; then a dark toast floats up from 48px below at the bottom center with spring(stiffness:400, damping:28), showing a green check badge; it slides away after 2.5s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 360px; height: 220px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .btn { display: flex; align-items: center; gap: 8px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 10px 22px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .7; cursor: default; }
  .spin { width: 14px; height: 14px; border: 2px solid rgba(255,255,255,.4); border-top-color: #fff; border-radius: 50%; animation: rot .7s linear infinite; }
  @keyframes rot { to { transform: rotate(360deg); } }
  .toast { position: absolute; left: 50%; bottom: 16px; display: flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 999px; background: #171717; color: #fff; font-size: 14px; white-space: nowrap; box-shadow: 0 10px 24px rgba(0,0,0,.3); transform: translate(-50%, 48px); opacity: 0; transition: transform 320ms cubic-bezier(.34, 1.3, .64, 1), opacity 240ms ease; }
  .toast.show { transform: translate(-50%, 0); opacity: 1; }
  .dot { display: flex; width: 20px; height: 20px; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; font-size: 12px; }
</style>
</head>
<body>
  <div class="stage">
    <button class="btn" id="btn" type="button">保存文档</button>
    <div class="toast" id="toast"><span class="dot">✓</span>已保存到云端</div>
  </div>
<script>
  var btn = document.getElementById('btn');
  var toast = document.getElementById('toast');
  var timer = null;
  btn.addEventListener('click', function () {
    if (btn.disabled) return;
    btn.disabled = true;
    btn.innerHTML = '<span class="spin"></span>保存中…';
    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = '保存文档';
      toast.classList.add('show');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('show'); }, 2500);
    }, 900);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'retry-error',
    componentCategory: '加载与反馈',
    interactionType: '按压/点击反馈',
    titleZh: '网络错误重试',
    titleEn: 'Retry Error',
    description: '模拟加载失败，点击重试后按钮按压回缩并进入加载态，1.2 秒后成功加载出内容。',
    demoComponent: RetryError,
    promptZh:
      '加载失败时显示红色叉号与“重新加载”按钮；点击按钮时按钮在 120ms 内按压缩小到 0.94 再回弹，同时进入加载态（转圈 + “重试中…”）持续 1.2 秒；成功后错误卡片淡出，三条内容在 350ms 内从下方 12px 处 ease-out 依次淡入。',
    promptEn:
      'On load failure, show a red cross and a "Reload" button; pressing it scales the button down to 0.94 within 120ms and springs back, while it enters a loading state (spinner + "Retrying…") for 1.2s; on success the error card fades out and three content rows fade in from 12px below within 350ms with ease-out.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; text-align: center; }
  .err { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .cross { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: #fef2f2; color: #ef4444; font-size: 24px; }
  .err b { font-size: 14px; color: #171717; }
  .err p { margin: 0; font-size: 12px; color: #737373; }
  .btn { margin-top: 8px; border: 0; border-radius: 999px; background: #ef4444; color: #fff; padding: 9px 22px; font: 600 14px/1 system-ui; cursor: pointer; transition: transform .12s ease; }
  .btn:active { transform: scale(.94); }
  .btn:disabled { opacity: .8; cursor: default; }
  .spin { display: inline-block; width: 14px; height: 14px; margin-right: 6px; border: 2px solid rgba(255,255,255,.4); border-top-color: #fff; border-radius: 50%; animation: rot .7s linear infinite; vertical-align: -2px; }
  @keyframes rot { to { transform: rotate(360deg); } }
  .list { display: none; flex-direction: column; gap: 8px; text-align: left; }
  .list.show { display: flex; }
  .item { padding: 12px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 14px; color: #404040; animation: fadeUp .35s ease-out both; }
  .item:nth-child(2) { animation-delay: .08s; }
  .item:nth-child(3) { animation-delay: .16s; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  .ghost { margin-top: 8px; border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; color: #404040; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="err" id="err">
      <div class="cross">✕</div>
      <b>网络连接失败</b>
      <p>请检查网络后重试，或稍后再试。</p>
      <button class="btn" id="retry" type="button">重新加载</button>
    </div>
    <div class="list" id="list">
      <div class="item">今日头条：新功能上线</div>
      <div class="item">产品周报 #24</div>
      <div class="item">团队分享：设计走查</div>
      <button class="ghost" id="again" type="button">模拟再次断网</button>
    </div>
  </div>
<script>
  var err = document.getElementById('err');
  var list = document.getElementById('list');
  var retry = document.getElementById('retry');
  retry.addEventListener('click', function () {
    retry.disabled = true;
    retry.innerHTML = '<span class="spin"></span>重试中…';
    setTimeout(function () {
      err.style.display = 'none';
      list.classList.add('show');
    }, 1200);
  });
  document.getElementById('again').addEventListener('click', function () {
    list.classList.remove('show');
    err.style.display = 'flex';
    retry.disabled = false;
    retry.textContent = '重新加载';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'skeleton-card',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '骨架卡片',
    titleEn: 'Skeleton Card',
    description: '加载时显示带流光的骨架卡片，点击切换为真实商品卡片。',
    demoComponent: SkeletonCard,
    promptZh:
      '加载时显示骨架卡片：图片区与三行文本条均为灰色块，一道白色半透明流光以 1.4 秒为周期、ease-in-out 从左向右扫过图片区和标题条并无限循环；点击“加载完成”后骨架在 300ms 内淡出，真实商品卡片淡入。',
    promptEn:
      'While loading, show a skeleton card: the image area and three text lines are grey blocks, with a white translucent shimmer sweeping left to right across the image and title every 1.4s with ease-in-out, looping infinitely; clicking "Load complete" fades the skeleton out in 300ms and the real product card in.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .card { width: 300px; overflow: hidden; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  .img { position: relative; height: 140px; overflow: hidden; background: #e5e5e5; }
  .body { padding: 16px; }
  .line { position: relative; height: 14px; overflow: hidden; border-radius: 7px; background: #e5e5e5; margin-bottom: 10px; }
  .line.w75 { width: 75%; }
  .line.w50 { width: 50%; }
  .line.w25 { width: 25%; }
  .shine { position: absolute; top: 0; bottom: 0; width: 50%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.8), transparent); animation: sweep 1.4s ease-in-out infinite; }
  @keyframes sweep { from { left: -60%; } to { left: 120%; } }
  .real { display: none; }
  .real.show { display: block; animation: fade .3s ease; }
  .real .img { display: grid; place-items: center; background: linear-gradient(135deg, #38bdf8, #8b5cf6); font-size: 40px; color: #fff; }
  .real b { font-size: 14px; color: #171717; }
  .real p { margin: 4px 0 8px; font-size: 12px; color: #737373; }
  .real .price { font-size: 16px; font-weight: 700; color: #171717; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div id="skeleton">
        <div class="img"><span class="shine"></span></div>
        <div class="body">
          <div class="line w75"><span class="shine"></span></div>
          <div class="line w50"></div>
          <div class="line w25"></div>
        </div>
      </div>
      <div class="real" id="real">
        <div class="img">◐</div>
        <div class="body">
          <b>无线降噪耳机 Pro</b>
          <p>主动降噪 · 续航 30 小时</p>
          <span class="price">¥899</span>
        </div>
      </div>
    </div>
    <button class="btn" id="btn" type="button">加载完成</button>
  </div>
<script>
  var skeleton = document.getElementById('skeleton');
  var real = document.getElementById('real');
  var btn = document.getElementById('btn');
  var loaded = false;
  btn.addEventListener('click', function () {
    loaded = !loaded;
    skeleton.style.display = loaded ? 'none' : 'block';
    real.classList.toggle('show', loaded);
    btn.textContent = loaded ? '重新显示骨架' : '加载完成';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rating-submit-feedback',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '评分提交反馈',
    titleEn: 'Rating Submit Feedback',
    description: '点亮星星后提交，星星处爆出 8 颗金色粒子并弹出感谢提示。',
    demoComponent: RatingSubmitFeedback,
    promptZh:
      '悬停星星时，悬停到的星星及之前的星星在 150ms 内变为金色；点击锁定评分；点击“提交评分”后，8 颗金色粒子从星星中心沿 45° 间隔向四周飞出 72px、0.8 秒内 ease-out 淡出，同时“感谢你的 N 星好评！”在 300ms 内从下方 8px 处淡入。',
    promptEn:
      'Hovering stars turns the hovered star and all before it gold within 150ms; clicking locks the rating; on clicking "Submit", 8 gold particles burst from the star row center at 45° intervals, flying 72px and fading out over 0.8s with ease-out, while "Thanks for your N-star rating!" fades in from 8px below within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .stage { position: relative; }
  .stars { display: flex; gap: 4px; }
  .star { border: 0; background: none; font-size: 40px; line-height: 1; color: #d4d4d4; cursor: pointer; padding: 0; transition: color .15s ease, transform .15s ease; }
  .star.lit { color: #fbbf24; }
  .star:active { transform: scale(1.25); }
  .pt { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #fbbf24; opacity: 0; pointer-events: none; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
  .thanks { height: 20px; font-size: 14px; font-weight: 600; color: #d97706; opacity: 0; transform: translateY(8px); transition: opacity .3s ease, transform .3s ease; }
  .thanks.show { opacity: 1; transform: translateY(0); }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <p>为本次体验打个分吧</p>
    <div class="stage" id="stage">
      <div class="stars" id="stars">
        <button class="star" type="button">★</button><button class="star" type="button">★</button><button class="star" type="button">★</button><button class="star" type="button">★</button><button class="star" type="button">★</button>
      </div>
    </div>
    <button class="btn" id="submit" type="button" disabled>提交评分</button>
    <div class="thanks" id="thanks"></div>
  </div>
<script>
  var stage = document.getElementById('stage');
  var stars = Array.prototype.slice.call(document.querySelectorAll('.star'));
  var submit = document.getElementById('submit');
  var thanks = document.getElementById('thanks');
  var rating = 0, hover = 0;
  function paint() {
    var n = hover || rating;
    stars.forEach(function (s, i) { s.classList.toggle('lit', i < n); });
    submit.disabled = rating === 0;
  }
  stars.forEach(function (s, i) {
    s.addEventListener('mouseenter', function () { hover = i + 1; paint(); });
    s.addEventListener('mouseleave', function () { hover = 0; paint(); });
    s.addEventListener('click', function () { rating = i + 1; paint(); });
  });
  submit.addEventListener('click', function () {
    thanks.textContent = '感谢你的 ' + rating + ' 星好评！';
    thanks.classList.add('show');
    for (var i = 0; i < 8; i++) {
      var d = document.createElement('span');
      d.className = 'pt';
      stage.appendChild(d);
      var a = (i * 45 * Math.PI) / 180;
      var x = Math.cos(a) * 72, y = Math.sin(a) * 72 - 12;
      d.style.transition = 'transform .8s ease-out, opacity .8s ease-out';
      d.style.opacity = '1';
      requestAnimationFrame(function (el, dx, dy) {
        return function () { el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.4)'; el.style.opacity = '0'; };
      }(d, x, y));
      setTimeout(function (el) { return function () { el.remove(); }; }(d), 900);
    }
    setTimeout(function () { thanks.classList.remove('show'); }, 2200);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'steps-complete',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '步骤完成',
    titleEn: 'Steps Complete',
    description: '三步依次完成，到达终点后弹出绿色完成横幅，全部步骤可重置。',
    demoComponent: StepsComplete,
    promptZh:
      '共 3 步（填写信息、核对订单、完成支付）；点击“完成下一步”时，该步骤行在 300ms 内由白变绿、圆标打勾并以 350ms 弹簧 scale [1, 1.3, 1] 弹一下；三步全部完成后，绿色完成横幅以 spring(stiffness:350, damping:20) 从 0.8 缩放弹出；点击“重置”回到第 1 步。',
    promptEn:
      'Three steps (Fill info, Review order, Pay); on clicking "Complete next step", that row turns green within 300ms, its badge checks and pops with spring scale [1, 1.3, 1] over 350ms; when all three finish, a green completion banner pops in from scale 0.8 with spring(stiffness:350, damping:20); "Reset" returns to step 1.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 320px; }
  .row { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 14px; color: #404040; box-sizing: border-box; transition: background 300ms ease, border-color 300ms ease; }
  .row.done { border-color: #a7f3d0; background: #ecfdf5; color: #065f46; }
  .badge { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: #e5e5e5; color: #737373; font-size: 12px; font-weight: 700; }
  .row.done .badge { background: #10b981; color: #fff; animation: pop .35s ease; }
  @keyframes pop { 50% { transform: scale(1.3); } }
  .row .tag { margin-left: auto; font-size: 12px; }
  .banner { display: none; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 999px; background: #10b981; color: #fff; font-size: 14px; font-weight: 600; box-shadow: 0 8px 20px rgba(16,185,129,.35); }
  .banner.show { display: flex; animation: bannerIn .4s cubic-bezier(.34, 1.56, .64, 1); }
  @keyframes bannerIn { from { opacity: 0; transform: scale(.8) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
  .btn.ghost { background: #fff; color: #404040; border: 1px solid #d4d4d4; }
  .btns { display: flex; gap: 8px; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row" id="r0"><span class="badge">1</span>填写信息<span class="tag"></span></div>
    <div class="row" id="r1"><span class="badge">2</span>核对订单<span class="tag"></span></div>
    <div class="row" id="r2"><span class="badge">3</span>完成支付<span class="tag"></span></div>
    <div class="banner" id="banner"><span>✓</span>全部步骤已完成！</div>
    <div class="btns">
      <button class="btn" id="next" type="button">完成下一步</button>
      <button class="btn ghost" id="reset" type="button">重置</button>
    </div>
  </div>
<script>
  var rows = [document.getElementById('r0'), document.getElementById('r1'), document.getElementById('r2')];
  var banner = document.getElementById('banner');
  var nextBtn = document.getElementById('next');
  var current = 0;
  function render() {
    rows.forEach(function (r, i) {
      var done = i < current;
      r.classList.toggle('done', done);
      r.querySelector('.badge').textContent = done ? '✓' : String(i + 1);
      r.querySelector('.tag').textContent = done ? '已完成' : '';
    });
    banner.classList.toggle('show', current === rows.length);
    nextBtn.disabled = current === rows.length;
    nextBtn.textContent = current === rows.length ? '已完成' : '完成下一步';
  }
  nextBtn.addEventListener('click', function () { current = Math.min(rows.length, current + 1); render(); });
  document.getElementById('reset').addEventListener('click', function () { current = 0; render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'loading-fade-mask',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '加载渐变遮罩',
    titleEn: 'Loading Fade Mask',
    description: '点击加载，半透明渐变遮罩从顶部淡入盖住内容并显示转圈，完成后遮罩淡出。',
    demoComponent: LoadingFadeMask,
    promptZh:
      '点击“开始加载”后，一层从上白下透明的渐变遮罩在 450ms 内 ease-in-out 淡入盖住内容区，遮罩中央的转圈与“内容加载中…”文案同时淡入；点击“完成加载”后遮罩在 450ms 内淡出，内容恢复清晰。',
    promptEn:
      'On clicking "Start loading", a gradient mask (white at top fading to transparent) fades in over the content within 450ms with ease-in-out, its centered spinner and "Loading content…" text fading in together; clicking "Finish loading" fades the mask out within 450ms and the content returns to full clarity.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .card { position: relative; width: 320px; overflow: hidden; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  .body { padding: 16px; }
  .bar { height: 14px; border-radius: 7px; background: #e5e5e5; margin-bottom: 10px; }
  .bar.w66 { width: 66%; }
  .bar.lite { height: 12px; background: #f5f5f5; }
  .body p { margin: 8px 0 0; font-size: 14px; color: #404040; line-height: 1.6; }
  .mask { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; background: linear-gradient(to bottom, rgba(255,255,255,.7), rgba(255,255,255,.85) 55%, #fff); font-size: 14px; color: #525252; opacity: 0; pointer-events: none; transition: opacity .45s ease-in-out; }
  .mask.show { opacity: 1; pointer-events: auto; }
  .spin { width: 32px; height: 32px; border: 3px solid #d4d4d4; border-top-color: #0ea5e9; border-radius: 50%; animation: rot .8s linear infinite; }
  @keyframes rot { to { transform: rotate(360deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div class="body">
        <div class="bar w66"></div>
        <div class="bar lite"></div>
        <div class="bar lite" style="width:83%"></div>
        <div class="bar lite" style="width:66%"></div>
        <p>这是一段正在加载的正文内容，加载时会盖上一层渐变遮罩。</p>
      </div>
      <div class="mask" id="mask"><span class="spin"></span>内容加载中…</div>
    </div>
    <button class="btn" id="btn" type="button">开始加载</button>
  </div>
<script>
  var mask = document.getElementById('mask');
  var btn = document.getElementById('btn');
  var on = false;
  btn.addEventListener('click', function () {
    on = !on;
    mask.classList.toggle('show', on);
    btn.textContent = on ? '完成加载' : '开始加载';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'upload-progress',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '上传进度',
    titleEn: 'Upload Progress',
    description: '点击上传，进度条从 0% 递增到 100%，同时显示实时速度，完成后打勾变绿。',
    demoComponent: UploadProgress,
    promptZh:
      '点击“开始上传”后，进度条每 90ms 前进 1–4%（模拟波动速度），宽度用 150ms ease-out 过渡，右侧百分比与“约 X MB/s”速度文案同步更新；到 100% 时进度条在 200ms 内变为绿色，右侧出现打勾圆标。',
    promptEn:
      'On clicking "Start upload", the bar advances 1–4% every 90ms (simulating fluctuating speed), width transitioning 150ms ease-out, with the percentage and "about X MB/s" speed text updating in sync; at 100% the bar turns green within 200ms and a check badge appears on the right.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 320px; }
  .card { width: 100%; padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.06); box-sizing: border-box; }
  .head { display: flex; align-items: center; gap: 12px; }
  .icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: #f0f9ff; color: #0ea5e9; font-size: 18px; }
  .head b { display: block; font-size: 14px; color: #171717; }
  .head span { font-size: 12px; color: #737373; }
  .check { display: none; width: 24px; height: 24px; margin-left: auto; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; color: #fff; font-size: 12px; }
  .check.show { display: flex; }
  .track { height: 8px; margin-top: 12px; overflow: hidden; border-radius: 999px; background: #f5f5f5; }
  .fill { height: 100%; width: 0%; border-radius: 999px; background: #0ea5e9; transition: width 150ms ease-out, background 200ms ease; }
  .fill.done { background: #10b981; }
  .pct { margin-top: 8px; text-align: right; font-size: 12px; color: #737373; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div class="head">
        <span class="icon">⇪</span>
        <div><b>演示视频.mp4</b><span id="status">等待上传 · 24 MB</span></div>
        <span class="check" id="check">✓</span>
      </div>
      <div class="track"><div class="fill" id="fill"></div></div>
      <div class="pct" id="pct">0%</div>
    </div>
    <button class="btn" id="btn" type="button">开始上传</button>
  </div>
<script>
  var fill = document.getElementById('fill');
  var pct = document.getElementById('pct');
  var status = document.getElementById('status');
  var check = document.getElementById('check');
  var btn = document.getElementById('btn');
  var p = 0, timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    p = 0;
    fill.classList.remove('done');
    check.classList.remove('show');
    btn.disabled = true;
    timer = setInterval(function () {
      p = Math.min(100, p + Math.floor(Math.random() * 4) + 1);
      fill.style.width = p + '%';
      pct.textContent = p + '%';
      status.textContent = p >= 100 ? '上传完成' : '上传中 · 约 ' + (2.4 - p * 0.02).toFixed(1) + ' MB/s';
      if (p >= 100) {
        clearInterval(timer);
        fill.classList.add('done');
        check.classList.add('show');
        btn.disabled = false;
        btn.textContent = '重新上传';
      }
    }, 90);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pulse-dot',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '脉冲圆点',
    titleEn: 'Pulse Dot',
    description: '绿色圆点带向外扩散的脉冲环表示在线，点击切换为灰色离线态。',
    demoComponent: PulseDot,
    promptZh:
      '在线时，绿色圆点外有一圈同色脉冲环在 1.6 秒内 ease-out 从 scale 1 扩散到 2.4、透明度从 0.7 降到 0，并无限循环；点击“模拟断线”后脉冲环立即消失、圆点在 200ms 内变为灰色；点击“恢复在线”重新开始脉冲。',
    promptEn:
      'When online, a same-colour pulse ring around the green dot expands from scale 1 to 2.4 within 1.6s with ease-out while fading from 0.7 to 0 opacity, looping infinitely; clicking "Simulate disconnect" removes the ring at once and the dot turns grey within 200ms; "Restore online" restarts the pulse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .pill { display: flex; align-items: center; gap: 12px; padding: 12px 20px; border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; font-size: 14px; font-weight: 500; color: #262626; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
  .dotwrap { position: relative; display: flex; width: 12px; height: 12px; }
  .ring { position: absolute; inset: 0; border-radius: 50%; background: #34d399; animation: pulse 1.6s ease-out infinite; }
  .dot { position: relative; width: 12px; height: 12px; border-radius: 50%; background: #10b981; transition: background 200ms ease; }
  @keyframes pulse { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(2.4); opacity: 0; } }
  .pill.off .ring { display: none; }
  .pill.off .dot { background: #a3a3a3; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="pill" id="pill">
      <span class="dotwrap"><span class="ring"></span><span class="dot"></span></span>
      <span id="label">在线 · 实时同步中</span>
    </div>
    <p>脉冲环每 1.6 秒扩散一次，表示服务正常</p>
    <button class="btn" id="btn" type="button">模拟断线</button>
  </div>
<script>
  var pill = document.getElementById('pill');
  var label = document.getElementById('label');
  var btn = document.getElementById('btn');
  var online = true;
  btn.addEventListener('click', function () {
    online = !online;
    pill.classList.toggle('off', !online);
    label.textContent = online ? '在线 · 实时同步中' : '离线 · 已断开连接';
    btn.textContent = online ? '模拟断线' : '恢复在线';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'heartbeat-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '心跳加载',
    titleEn: 'Heartbeat Loader',
    description: '红色爱心按“怦—怦”双跳节律缩放，点击按钮可开始或停止。',
    demoComponent: HeartbeatLoader,
    promptZh:
      '爱心以 1 秒为一个心跳周期、ease-in-out 做双跳缩放：0ms 时 scale 1，150ms 时跳到 1.25，300ms 回 1，450ms 再跳到 1.18，700ms 回到 1，无限循环；点击“停止心跳”后爱心在 300ms 内回到 scale 1 并静止。',
    promptEn:
      'The heart double-beats on a 1s cycle with ease-in-out: scale 1 at 0ms, 1.25 at 150ms, back to 1 at 300ms, 1.18 at 450ms, and 1 at 700ms, looping infinitely; clicking "Stop heartbeat" returns it to scale 1 within 300ms and holds it still.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .heart { font-size: 64px; line-height: 1; color: #f43f5e; transition: transform .3s ease; }
  .heart.on { animation: beat 1s ease-in-out infinite; }
  @keyframes beat { 0%, 70%, 100% { transform: scale(1); } 15% { transform: scale(1.25); } 30% { transform: scale(1); } 45% { transform: scale(1.18); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="heart on" id="heart">♥</div>
    <p id="label">心跳加载中…</p>
    <button class="btn" id="btn" type="button">停止心跳</button>
  </div>
<script>
  var heart = document.getElementById('heart');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = heart.classList.toggle('on');
    btn.textContent = on ? '停止心跳' : '开始心跳';
    label.textContent = on ? '心跳加载中…' : '心跳已停止';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'progress-pie',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '饼形进度',
    titleEn: 'Progress Pie',
    description: '点击开始，扇形以锥形渐变从 0° 扫到 360°，中间百分比同步递增。',
    demoComponent: ProgressPie,
    promptZh:
      '点击“开始填充”后，锥形渐变扇形在 3 秒内从 0° 均匀扫到 360°（每 30ms 前进 1%），中间白色圆盘内的百分比数字同步递增；填满后扇形完整成环，按钮变为“重新播放”。',
    promptEn:
      'On clicking "Start filling", a conic-gradient sector sweeps evenly from 0° to 360° in 3s (1% every 30ms), the percentage inside the white center disc counting up in sync; once full the sector completes the ring and the button becomes "Replay".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .pie { position: relative; width: 112px; height: 112px; border-radius: 50%; background: conic-gradient(#8b5cf6 0deg, #e5e5e5 0deg); }
  .hole { position: absolute; inset: 16px; display: grid; place-items: center; border-radius: 50%; background: #fff; font-size: 18px; font-weight: 700; color: #171717; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="pie" id="pie"><div class="hole" id="num">0%</div></div>
    <p id="label">点击开始填充</p>
    <button class="btn" id="btn" type="button">开始填充</button>
  </div>
<script>
  var pie = document.getElementById('pie');
  var num = document.getElementById('num');
  var label = document.getElementById('label');
  var btn = document.getElementById('btn');
  var p = 0, timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    p = 0;
    btn.disabled = true;
    label.textContent = '扇形填充中…';
    timer = setInterval(function () {
      p = Math.min(100, p + 1);
      pie.style.background = 'conic-gradient(#8b5cf6 ' + (p * 3.6) + 'deg, #e5e5e5 ' + (p * 3.6) + 'deg)';
      num.textContent = p + '%';
      if (p >= 100) {
        clearInterval(timer);
        btn.disabled = false;
        btn.textContent = '重新播放';
        label.textContent = '已完成';
      }
    }, 30);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'barber-pole-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '旋转条纹加载',
    titleEn: 'Barber Pole Loader',
    description: '斜条纹在进度条内持续流动表示进行中，点击按钮可开始或停止。',
    demoComponent: BarberPoleLoader,
    promptZh:
      '进度条内是 45° 斜条纹（深蓝 #0ea5e9 与浅蓝 #7dd3fc 交替，每段 12px），加载时条纹背景以 0.8 秒为周期、linear 向右流动 34px 并无限循环；点击“停止流动”后条纹立即静止，文案变为“已暂停”。',
    promptEn:
      'The bar holds 45° diagonal stripes (deep blue #0ea5e9 alternating with light blue #7dd3fc, 12px each); while loading, the stripe background flows rightward 34px on a 0.8s linear loop, infinitely; clicking "Stop flow" freezes the stripes at once and the label becomes "Paused".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; }
  .row { display: flex; justify-content: space-between; font-size: 12px; color: #737373; }
  .track { height: 12px; margin-top: 8px; overflow: hidden; border-radius: 999px; background: #f5f5f5; }
  .fill { height: 100%; background: repeating-linear-gradient(-45deg, #0ea5e9 0 12px, #7dd3fc 12px 24px); background-size: 34px 100%; }
  .fill.on { animation: flow .8s linear infinite; }
  @keyframes flow { from { background-position-x: 0; } to { background-position-x: 34px; } }
  .btn { margin-top: 16px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row"><span>正在同步数据</span><span id="label">进行中</span></div>
    <div class="track"><div class="fill on" id="fill"></div></div>
    <button class="btn" id="btn" type="button">停止流动</button>
  </div>
<script>
  var fill = document.getElementById('fill');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = fill.classList.toggle('on');
    btn.textContent = on ? '停止流动' : '开始流动';
    label.textContent = on ? '进行中' : '已暂停';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'indeterminate-progress',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '不确定进度',
    titleEn: 'Indeterminate Progress',
    description: '进度未知时，一段亮色块在轨道内来回滑动，点击按钮可开始或停止。',
    demoComponent: IndeterminateProgress,
    promptZh:
      '进度未知时，轨道内一段占轨道 1/3 的亮色块在 1.4 秒内 ease-in-out 从左端滑到右端，再原路滑回，来回循环；点击“停止”后亮色块立即消失，轨道恢复空白。',
    promptEn:
      'When progress is unknown, a bright segment one third of the track slides from the left end to the right within 1.4s with ease-in-out, then back again, looping back and forth; clicking "Stop" removes the segment at once and leaves the track empty.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; }
  .row { display: flex; justify-content: space-between; font-size: 12px; color: #737373; }
  .track { position: relative; height: 8px; margin-top: 8px; overflow: hidden; border-radius: 999px; background: #f5f5f5; }
  .seg { position: absolute; top: 0; left: -33%; width: 33%; height: 100%; border-radius: 999px; background: #0ea5e9; animation: slide 1.4s ease-in-out infinite alternate; }
  @keyframes slide { from { left: -33%; } to { left: 100%; } }
  .btn { margin-top: 16px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row"><span>正在连接服务器</span><span id="label">等待响应…</span></div>
    <div class="track"><div class="seg" id="seg"></div></div>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var seg = document.getElementById('seg');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = seg.style.display !== 'none';
    seg.style.display = on ? 'none' : 'block';
    btn.textContent = on ? '开始' : '停止';
    label.textContent = on ? '已停止' : '等待响应…';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bounce-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹跳加载',
    titleEn: 'Bounce Loader',
    description: '小球在地面上持续弹跳，落地时阴影压扁，点击按钮可开始或停止。',
    demoComponent: BounceLoader,
    promptZh:
      '小球每 700ms 完成一次弹跳：以 ease-in 从地面弹起 56px 再落回，落地瞬间地面阴影横向压扁到 scaleX(0.6)、透明度升到 0.9，弹起时阴影放大到 1.1、透明度降到 0.4；点击“停止弹跳”后小球在 300ms 内落回地面静止。',
    promptEn:
      'The ball completes one bounce every 700ms: it rises 56px with ease-in and falls back, and on landing the ground shadow squashes to scaleX(0.6) at 0.9 opacity, widening to 1.1 at 0.4 opacity while airborne; clicking "Stop bouncing" drops the ball back to the ground within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .stage { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 96px; }
  .ball { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(#38bdf8, #0284c7); }
  .shadow { width: 40px; height: 8px; margin-top: 4px; border-radius: 50%; background: #d4d4d4; }
  .stage.on .ball { animation: jump .7s ease-in infinite; }
  .stage.on .shadow { animation: squash .7s ease-in infinite; }
  @keyframes jump { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-56px); } }
  @keyframes squash { 0%, 100% { transform: scaleX(.6); opacity: .9; } 50% { transform: scaleX(1.1); opacity: .4; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage on" id="stage"><div class="ball"></div><div class="shadow"></div></div>
    <p id="label">小球弹跳中…</p>
    <button class="btn" id="btn" type="button">停止弹跳</button>
  </div>
<script>
  var stage = document.getElementById('stage');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = stage.classList.toggle('on');
    btn.textContent = on ? '停止弹跳' : '开始弹跳';
    label.textContent = on ? '小球弹跳中…' : '小球已停下';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'ripple-loader',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '涟漪加载',
    titleEn: 'Ripple Loader',
    description: '三个圆环从中心依次向外扩散淡出，点击按钮可开始或停止。',
    demoComponent: RippleLoader,
    promptZh:
      '三个圆环从中心点依次向外扩散：每个圆环在 1.8 秒内 ease-out 从 scale 0.4 放大到 1.8、透明度从 0.9 降到 0，相邻圆环延迟 600ms，形成连续涟漪并无限循环；点击“停止涟漪”后圆环立即消失，只剩中心圆点。',
    promptEn:
      'Three rings expand outward from the center in turn: each ring grows from scale 0.4 to 1.8 within 1.8s with ease-out while fading from 0.9 to 0 opacity, staggered 600ms apart to form continuous ripples looping infinitely; clicking "Stop ripples" removes the rings at once, leaving only the center dot.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .stage { position: relative; display: grid; place-items: center; width: 112px; height: 112px; }
  .ring { position: absolute; width: 64px; height: 64px; border: 2px solid #0ea5e9; border-radius: 50%; opacity: 0; }
  .stage.on .ring { animation: ripple 1.8s ease-out infinite; }
  .stage.on .ring:nth-child(2) { animation-delay: .6s; }
  .stage.on .ring:nth-child(3) { animation-delay: 1.2s; }
  @keyframes ripple { 0% { transform: scale(.4); opacity: .9; } 100% { transform: scale(1.8); opacity: 0; } }
  .core { position: relative; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 18px; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage on" id="stage"><span class="ring"></span><span class="ring"></span><span class="ring"></span><span class="core">◉</span></div>
    <p id="label">正在搜索附近设备…</p>
    <button class="btn" id="btn" type="button">停止涟漪</button>
  </div>
<script>
  var stage = document.getElementById('stage');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = stage.classList.toggle('on');
    btn.textContent = on ? '停止涟漪' : '开始涟漪';
    label.textContent = on ? '正在搜索附近设备…' : '已停止搜索';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'notification-badge',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '通知徽标',
    titleEn: 'Notification Badge',
    description: '点击“模拟新消息”，徽标数字弹簧弹出 +1；点击铃铛或全部已读清空未读。',
    demoComponent: NotificationBadge,
    promptZh:
      '点击“模拟新消息”时，右上角红色徽标数字 +1 并以 spring(stiffness:500, damping:15) 从 scale 0 弹到 1；点击铃铛或“全部已读”后，徽标在 200ms 内缩小到 0 并消失，文案变为“没有未读消息”。',
    promptEn:
      'On clicking "Simulate new message", the red badge at the top-right increments by 1 and pops from scale 0 to 1 with spring(stiffness:500, damping:15); clicking the bell or "Mark all read" shrinks the badge to 0 within 200ms and removes it, and the label becomes "No unread messages".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .row { display: flex; align-items: center; gap: 24px; }
  .bell { position: relative; padding: 16px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; font-size: 24px; color: #404040; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
  .badge { position: absolute; right: -4px; top: -4px; display: flex; min-width: 24px; height: 24px; align-items: center; justify-content: center; padding: 0 6px; border-radius: 999px; background: #ef4444; color: #fff; font-size: 12px; font-weight: 700; transition: transform .2s cubic-bezier(.34, 1.56, .64, 1); }
  .badge.pop { animation: pop .3s cubic-bezier(.34, 1.56, .64, 1); }
  @keyframes pop { from { transform: scale(0); } to { transform: scale(1); } }
  .badge.hide { transform: scale(0); }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn.ghost { background: #fff; color: #404040; border: 1px solid #d4d4d4; }
  .btns { display: flex; gap: 8px; }
  p { margin: 0; font-size: 14px; color: #525252; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row">
      <button class="bell" id="bell" type="button">✉<span class="badge" id="badge">3</span></button>
      <p id="label">你有 3 条未读消息</p>
    </div>
    <div class="btns">
      <button class="btn" id="add" type="button">模拟新消息</button>
      <button class="btn ghost" id="read" type="button">全部已读</button>
    </div>
  </div>
<script>
  var badge = document.getElementById('badge');
  var label = document.getElementById('label');
  var count = 3;
  function render(pop) {
    badge.textContent = count;
    badge.classList.toggle('hide', count === 0);
    label.textContent = count > 0 ? '你有 ' + count + ' 条未读消息' : '没有未读消息';
    if (pop) {
      badge.classList.remove('pop');
      void badge.offsetWidth;
      badge.classList.add('pop');
    }
  }
  document.getElementById('add').addEventListener('click', function () { count++; render(true); });
  function clearAll() { count = 0; render(false); }
  document.getElementById('read').addEventListener('click', clearAll);
  document.getElementById('bell').addEventListener('click', clearAll);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'copy-feedback',
    componentCategory: '加载与反馈',
    interactionType: '按压/点击反馈',
    titleZh: '复制反馈',
    titleEn: 'Copy Feedback',
    description: '点击复制，按钮在 200ms 内变为绿色打勾态并显示“已复制”，2 秒后恢复。',
    demoComponent: CopyFeedback,
    promptZh:
      '点击“复制链接”时，按钮在 120ms 内按压缩小到 0.92 再回弹，同时在 200ms 内由黑变绿、文案变为“✓ 已复制”；2 秒后按钮在 200ms 内变回黑色、文案恢复为“复制链接”。',
    promptEn:
      'On clicking "Copy link", the button presses down to 0.92 within 120ms and springs back, while turning from black to green within 200ms with the label changing to "✓ Copied"; after 2s it returns to black and the original label within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 320px; }
  .box { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 6px 6px 12px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.06); box-sizing: border-box; }
  code { flex: 1; overflow: hidden; font-size: 13px; color: #404040; text-overflow: ellipsis; white-space: nowrap; }
  .copy { flex: none; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 7px 12px; font: 600 12px/1 system-ui; cursor: pointer; transition: background 200ms ease, transform 120ms ease; }
  .copy:active { transform: scale(.92); }
  .copy.ok { background: #10b981; }
  p { margin: 0; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="box">
      <code>https://example.com/share/8f3k2</code>
      <button class="copy" id="copy" type="button">⧉ 复制链接</button>
    </div>
    <p id="hint">点击按钮复制分享链接</p>
  </div>
<script>
  var copy = document.getElementById('copy');
  var hint = document.getElementById('hint');
  var timer = null;
  copy.addEventListener('click', function () {
    if (timer) clearTimeout(timer);
    copy.classList.add('ok');
    copy.textContent = '✓ 已复制';
    hint.textContent = '链接已复制到剪贴板';
    timer = setTimeout(function () {
      copy.classList.remove('ok');
      copy.textContent = '⧉ 复制链接';
      hint.textContent = '点击按钮复制分享链接';
    }, 2000);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'delete-undo',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '删除撤销',
    titleEn: 'Delete Undo',
    description: '点击删除，条目左滑消失并弹出带 5 秒倒计时条的撤销提示，超时后彻底删除。',
    demoComponent: DeleteUndo,
    promptZh:
      '点击“删除”后，文件条目在 350ms 内 ease-in-out 向左滑出 320px 并淡出；底部同时弹出黑色撤销提示（spring(stiffness:380, damping:30) 从下方 24px 处滑入），底部蓝色倒计时条在 5 秒内 linear 从 100% 缩到 0%；点击“撤销”恢复条目，超时则显示“文件已彻底删除”。',
    promptEn:
      'On clicking "Delete", the file row slides 320px left and fades out within 350ms with ease-in-out; a dark undo toast slides in from 24px below with spring(stiffness:380, damping:30), its blue countdown bar shrinking from 100% to 0% linearly over 5s; clicking "Undo" restores the row, and after timeout it shows "File permanently deleted".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; text-align: center; }
  .item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 14px; color: #404040; transition: transform .35s ease-in-out, opacity .35s ease-in-out; }
  .item.out { transform: translateX(-320px); opacity: 0; }
  .item span { flex: 1; text-align: left; }
  .del { border: 0; border-radius: 999px; background: #fef2f2; color: #dc2626; padding: 5px 12px; font: 600 12px/1 system-ui; cursor: pointer; }
  .gone { display: none; padding: 12px 16px; border: 2px dashed #d4d4d4; border-radius: 12px; font-size: 14px; color: #737373; }
  .gone.show { display: block; }
  .gone button { border: 0; background: none; color: #0284c7; font: 600 14px/1 system-ui; cursor: pointer; }
  .undo { display: none; margin-top: 12px; overflow: hidden; border-radius: 12px; background: #171717; color: #fff; font-size: 14px; box-shadow: 0 10px 24px rgba(0,0,0,.3); }
  .undo.show { display: block; animation: up .35s cubic-bezier(.34, 1.3, .64, 1); }
  @keyframes up { from { transform: translateY(24px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .undo .row { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; }
  .undo button { border: 0; background: none; color: #38bdf8; font: 600 14px/1 system-ui; cursor: pointer; }
  .bar { height: 4px; background: #38bdf8; width: 100%; transition: width 5s linear; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="item" id="item"><span>▣ 旅行照片合集.zip</span><button class="del" id="del" type="button">删除</button></div>
    <div class="gone" id="gone">文件已彻底删除 <button id="restore" type="button">恢复</button></div>
    <div class="undo" id="undo">
      <div class="row"><span>已删除该文件</span><button id="undoBtn" type="button">撤销</button></div>
      <div class="bar" id="bar"></div>
    </div>
  </div>
<script>
  var item = document.getElementById('item');
  var undo = document.getElementById('undo');
  var bar = document.getElementById('bar');
  var gone = document.getElementById('gone');
  var timer = null;
  document.getElementById('del').addEventListener('click', function () {
    item.classList.add('out');
    undo.classList.add('show');
    bar.style.transition = 'none';
    bar.style.width = '100%';
    void bar.offsetWidth;
    bar.style.transition = 'width 5s linear';
    bar.style.width = '0%';
    timer = setTimeout(function () {
      undo.classList.remove('show');
      gone.classList.add('show');
    }, 5000);
  });
  document.getElementById('undoBtn').addEventListener('click', function () {
    clearTimeout(timer);
    undo.classList.remove('show');
    item.classList.remove('out');
  });
  document.getElementById('restore').addEventListener('click', function () {
    gone.classList.remove('show');
    item.classList.remove('out');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'submit-loading',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '提交加载',
    titleEn: 'Submit Loading',
    description: '点击提交，按钮依次经历加载转圈、成功变绿两个状态，2 秒后恢复。',
    demoComponent: SubmitLoading,
    promptZh:
      '点击“提交表单”后，按钮进入加载态：显示转圈 + “提交中…”持续 1.5 秒；成功后按钮在 300ms 内 ease-in-out 由黑变绿、宽度从 148px 伸到 168px，文案变为“✓ 提交成功”；停留 2 秒后恢复为初始黑按钮。',
    promptEn:
      'On clicking "Submit form", the button enters a loading state (spinner + "Submitting…") for 1.5s; on success it turns from black to green within 300ms with ease-in-out, widening from 148px to 168px, with the label "✓ Submitted"; after 2s it returns to the initial black button.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 148px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 10px 0; font: 600 14px/1 system-ui; cursor: pointer; transition: background 300ms ease-in-out, width 300ms ease-in-out; }
  .btn.ok { background: #10b981; width: 168px; }
  .btn:disabled { cursor: default; }
  .spin { width: 14px; height: 14px; border: 2px solid rgba(255,255,255,.4); border-top-color: #fff; border-radius: 50%; animation: rot .7s linear infinite; }
  @keyframes rot { to { transform: rotate(360deg); } }
  p { margin: 0; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="btn" id="btn" type="button">提交表单</button>
    <p id="hint">点击按钮开始提交</p>
  </div>
<script>
  var btn = document.getElementById('btn');
  var hint = document.getElementById('hint');
  btn.addEventListener('click', function () {
    btn.disabled = true;
    btn.innerHTML = '<span class="spin"></span>提交中…';
    hint.textContent = '正在上传表单数据…';
    setTimeout(function () {
      btn.classList.add('ok');
      btn.innerHTML = '✓ 提交成功';
      hint.textContent = '服务器已收到你的表单';
      setTimeout(function () {
        btn.classList.remove('ok');
        btn.disabled = false;
        btn.textContent = '提交表单';
        hint.textContent = '点击按钮开始提交';
      }, 2000);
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
    id: 'save-indicator',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '保存指示器',
    titleEn: 'Save Indicator',
    description: '输入时显示“正在保存…”脉冲点，停止输入 800ms 后变为“已保存 ✓”。',
    demoComponent: SaveIndicator,
    promptZh:
      '在输入框打字时，右下角立即显示“正在保存…”并带一个每 800ms 明暗呼吸的琥珀色圆点；停止输入 800ms 后（防抖），文案在 200ms 内淡入变为绿色“✓ 已保存”；再次输入则重新回到保存中。',
    promptEn:
      'While typing in the field, the bottom-right immediately shows "Saving…" with an amber dot breathing every 800ms; 800ms after typing stops (debounced), the label cross-fades within 200ms to green "✓ Saved"; typing again returns it to the saving state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 320px; padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.06); box-sizing: border-box; }
  textarea { width: 100%; box-sizing: border-box; resize: none; padding: 12px; border: 1px solid #e5e5e5; border-radius: 8px; font: 14px/1.5 system-ui; color: #262626; outline: none; }
  textarea:focus { border-color: #38bdf8; }
  .status { display: flex; align-items: center; gap: 8px; height: 20px; margin-top: 8px; font-size: 12px; }
  .status .saving { display: flex; align-items: center; gap: 6px; color: #737373; }
  .status .saved { display: none; align-items: center; gap: 6px; font-weight: 500; color: #059669; }
  .status.done .saving { display: none; }
  .status.done .saved { display: flex; animation: fadeIn .2s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
  .pulse { width: 8px; height: 8px; border-radius: 50%; background: #f59e0b; animation: breathe .8s ease-in-out infinite; }
  @keyframes breathe { 0%, 100% { opacity: .4; } 50% { opacity: 1; } }
  .tick { display: flex; width: 16px; height: 16px; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; color: #fff; font-size: 10px; }
  p { margin: 12px 0 0; font-size: 12px; color: #737373; text-align: center; }
</style>
</head>
<body>
  <div>
    <div class="card">
      <textarea id="ta" rows="3">给周报写个开头…</textarea>
      <div class="status done" id="status">
        <span class="saving"><span class="pulse"></span>正在保存…</span>
        <span class="saved"><span class="tick">✓</span>已保存</span>
      </div>
    </div>
    <p>在输入框里打字，观察保存状态的变化</p>
  </div>
<script>
  var ta = document.getElementById('ta');
  var status = document.getElementById('status');
  var timer = null;
  ta.addEventListener('input', function () {
    status.classList.remove('done');
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () { status.classList.add('done'); }, 800);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'offline-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '离线提示',
    titleEn: 'Offline Banner',
    description: '切换到离线，琥珀色横条从容器顶部滑下并提示“已离线”，恢复在线后滑走。',
    demoComponent: OfflineBanner,
    promptZh:
      '点击“模拟断网”后，琥珀色横条从容器顶部外侧 48px 处以 spring(stiffness:380, damping:32) 滑下并淡入，文案为“当前处于离线状态，内容将在联网后同步”；点击“恢复网络”后横条以同样曲线滑出，内容区恢复正常。',
    promptEn:
      'On clicking "Simulate disconnect", an amber bar slides down from 48px above the container with spring(stiffness:380, damping:32) and fades in, reading "You are offline; content will sync when reconnected"; clicking "Restore network" slides it away with the same curve and the content returns to normal.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 340px; height: 260px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .bar { position: absolute; left: 0; right: 0; top: 0; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 16px; background: #fbbf24; color: #78350f; font-size: 13px; font-weight: 500; transform: translateY(-48px); opacity: 0; transition: transform 380ms cubic-bezier(.34, 1.3, .64, 1), opacity 240ms ease; }
  .bar.show { transform: translateY(0); opacity: 1; }
  .body { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 56px 16px 16px; }
  .item { width: 100%; padding: 12px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 14px; color: #404040; box-sizing: border-box; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="stage">
    <div class="bar" id="bar">⚠ 当前处于离线状态，内容将在联网后同步</div>
    <div class="body">
      <p id="state">当前状态：在线</p>
      <div class="item">收件箱（3）</div>
      <div class="item">草稿箱（1）</div>
      <div class="item">已发送</div>
      <button class="btn" id="btn" type="button">模拟断网</button>
    </div>
  </div>
<script>
  var bar = document.getElementById('bar');
  var btn = document.getElementById('btn');
  var state = document.getElementById('state');
  var online = true;
  btn.addEventListener('click', function () {
    online = !online;
    bar.classList.toggle('show', !online);
    state.textContent = online ? '当前状态：在线' : '当前状态：离线';
    btn.textContent = online ? '模拟断网' : '恢复网络';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'loading-grid',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '加载网格',
    titleEn: 'Loading Grid',
    description: '加载时 3×3 方格按顺序依次点亮，点击按钮切换为真实应用图标。',
    demoComponent: LoadingGrid,
    promptZh:
      '加载时 3×3 方格按从左到右、从上到下的顺序依次点亮：每个方格在 1.2 秒内 ease-in-out 透明度从 0.25 升到 1 再回落、scale 从 0.92 到 1，相邻方格延迟 120ms，形成流动波纹并无限循环；点击“完成加载”后网格在 350ms 内淡出，9 个应用图标淡入。',
    promptEn:
      'While loading, a 3×3 grid lights up in reading order: each cell breathes over 1.2s with ease-in-out, opacity from 0.25 to 1 and back, scale from 0.92 to 1, staggered 120ms apart to form a flowing ripple looping infinitely; clicking "Finish loading" fades the grid out within 350ms and nine app icons fade in.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .grid { display: grid; grid-template-columns: repeat(3, 48px); gap: 8px; }
  .cell { height: 48px; border-radius: 8px; background: #0ea5e9; opacity: .25; }
  .grid.on .cell { animation: glow 1.2s ease-in-out infinite; }
  .grid.on .cell:nth-child(2) { animation-delay: .12s; }
  .grid.on .cell:nth-child(3) { animation-delay: .24s; }
  .grid.on .cell:nth-child(4) { animation-delay: .36s; }
  .grid.on .cell:nth-child(5) { animation-delay: .48s; }
  .grid.on .cell:nth-child(6) { animation-delay: .6s; }
  .grid.on .cell:nth-child(7) { animation-delay: .72s; }
  .grid.on .cell:nth-child(8) { animation-delay: .84s; }
  .grid.on .cell:nth-child(9) { animation-delay: .96s; }
  @keyframes glow { 0%, 100% { opacity: .25; transform: scale(.92); } 50% { opacity: 1; transform: scale(1); } }
  .grid.done .cell { opacity: 1; background: #f5f5f5; color: #404040; display: grid; place-items: center; font-size: 12px; font-weight: 500; animation: fade .35s ease-out; }
  @keyframes fade { from { opacity: 0; transform: scale(.95); } to { opacity: 1; transform: scale(1); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="grid on" id="grid">
      <div class="cell"></div><div class="cell"></div><div class="cell"></div>
      <div class="cell"></div><div class="cell"></div><div class="cell"></div>
      <div class="cell"></div><div class="cell"></div><div class="cell"></div>
    </div>
    <p id="label">正在加载应用…</p>
    <button class="btn" id="btn" type="button">完成加载</button>
  </div>
<script>
  var grid = document.getElementById('grid');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  var names = ['相册', '音乐', '视频', '文档', '笔记', '日历', '邮件', '地图', '天气'];
  var loading = true;
  btn.addEventListener('click', function () {
    loading = !loading;
    grid.classList.toggle('on', loading);
    grid.classList.toggle('done', !loading);
    if (!loading) {
      Array.prototype.forEach.call(grid.children, function (c, i) { c.textContent = names[i]; });
    } else {
      Array.prototype.forEach.call(grid.children, function (c) { c.textContent = ''; });
    }
    btn.textContent = loading ? '完成加载' : '重新加载';
    label.textContent = loading ? '正在加载应用…' : '应用已加载完成';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'orbit-dots',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '轨道圆点',
    titleEn: 'Orbit Dots',
    description: '三个彩色圆点沿同一轨道匀速环绕中心，点击按钮可开始或停止。',
    demoComponent: OrbitDots,
    promptZh:
      '三个彩色圆点沿半径 56px 的虚线轨道匀速环绕中心核，每圈 1.5 秒 linear，相邻圆点相位差 0.5 秒；点击“停止环绕”后圆点在 300ms 内减速停在当前位置，轨道保留。',
    promptEn:
      'Three coloured dots orbit a center core along a dashed track of radius 56px at a constant speed, one revolution per 1.5s linear, each dot offset by 0.5s; clicking "Stop orbiting" decelerates the dots to a halt within 300ms at their current positions, keeping the track visible.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .orbit { position: relative; width: 112px; height: 112px; }
  .track { position: absolute; inset: 0; border: 1px dashed #d4d4d4; border-radius: 50%; }
  .core { position: absolute; left: 50%; top: 50%; width: 40px; height: 40px; margin: -20px 0 0 -20px; display: grid; place-items: center; border-radius: 50%; background: #171717; color: #fff; font-size: 13px; font-weight: 700; }
  .arm { position: absolute; left: 50%; top: 50%; width: 0; height: 0; }
  .arm .dot { position: absolute; left: -8px; top: -64px; width: 16px; height: 16px; border-radius: 50%; }
  .orbit.on .arm { animation: spin 1.5s linear infinite; }
  .orbit.on .arm:nth-child(3) { animation-delay: .5s; }
  .orbit.on .arm:nth-child(4) { animation-delay: 1s; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="orbit on" id="orbit">
      <span class="track"></span>
      <span class="core">核</span>
      <span class="arm"><span class="dot" style="background:#0ea5e9"></span></span>
      <span class="arm"><span class="dot" style="background:#8b5cf6"></span></span>
      <span class="arm"><span class="dot" style="background:#f59e0b"></span></span>
    </div>
    <p id="label">圆点环绕中，每圈 1.5 秒</p>
    <button class="btn" id="btn" type="button">停止环绕</button>
  </div>
<script>
  var orbit = document.getElementById('orbit');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = orbit.classList.toggle('on');
    btn.textContent = on ? '停止环绕' : '开始环绕';
    label.textContent = on ? '圆点环绕中，每圈 1.5 秒' : '轨道已停止';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-progress',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性进度',
    titleEn: 'Elastic Progress',
    description: '点击随机目标，进度条以弹簧曲线冲过目标再回落到准确值。',
    demoComponent: ElasticProgress,
    promptZh:
      '点击“随机目标进度”后，进度条宽度以 spring(stiffness:120, damping:12) 向新目标值运动：先冲过目标约 8% 再回落 2 次，最终停在准确值；百分比数字同步显示目标值。',
    promptEn:
      'On clicking "Random target", the bar width moves toward the new target with spring(stiffness:120, damping:12): it overshoots the target by about 8%, settles back with two oscillations, and stops exactly on the value; the percentage label shows the target in sync.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; }
  .row { display: flex; justify-content: space-between; font-size: 12px; color: #737373; }
  .row b { color: #171717; }
  .track { height: 12px; margin-top: 8px; overflow: hidden; border-radius: 999px; background: #f5f5f5; }
  .fill { height: 100%; width: 20%; border-radius: 999px; background: #8b5cf6; transition: width 900ms cubic-bezier(.34, 1.4, .64, 1); }
  .btn { margin-top: 16px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 12px 0 0; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row"><span>弹性进度</span><b id="pct">20%</b></div>
    <div class="track"><div class="fill" id="fill"></div></div>
    <button class="btn" id="btn" type="button">随机目标进度</button>
    <p>弹簧 stiffness 120 / damping 12，填充会冲过目标再回落</p>
  </div>
<script>
  var fill = document.getElementById('fill');
  var pct = document.getElementById('pct');
  var cur = 20;
  document.getElementById('btn').addEventListener('click', function () {
    var next = Math.floor(Math.random() * 80) + 15;
    if (Math.abs(next - cur) < 15) next = Math.min(95, cur + 30);
    cur = next;
    fill.style.width = next + '%';
    pct.textContent = next + '%';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'image-loading',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '图片加载',
    titleEn: 'Image Loading',
    description: '点击加载，灰色占位先模糊闪烁，1 秒后图片从模糊到清晰淡入。',
    demoComponent: ImageLoading,
    promptZh:
      '点击“加载图片”后，灰色占位以 1.2 秒为周期、透明度在 0.6 到 1 之间呼吸闪烁；1 秒后图片在 600ms 内 ease-out 从 blur(12px)、scale 1.06、透明度 0 过渡到清晰、scale 1、透明度 1。',
    promptEn:
      'On clicking "Load image", the grey placeholder breathes with opacity between 0.6 and 1 on a 1.2s cycle; after 1s the image transitions within 600ms with ease-out from blur(12px), scale 1.06 and 0 opacity to sharp, scale 1 and full opacity.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 320px; }
  .frame { position: relative; width: 100%; height: 176px; overflow: hidden; border-radius: 16px; background: #e5e5e5; }
  .ph { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #a3a3a3; font-size: 12px; }
  .ph .glyph { font-size: 32px; }
  .ph.loading { animation: breathe 1.2s ease-in-out infinite; }
  @keyframes breathe { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }
  .img { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #fcd34d, #fb7185, #8b5cf6); color: #fff; opacity: 0; filter: blur(12px); transform: scale(1.06); transition: opacity .6s ease-out, filter .6s ease-out, transform .6s ease-out; }
  .img.show { opacity: 1; filter: blur(0); transform: scale(1); }
  .img .glyph { font-size: 40px; }
  .img b { margin-top: 8px; font-size: 14px; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="frame">
      <div class="ph" id="ph"><span class="glyph">▣</span><span id="phText">图片尚未加载</span></div>
      <div class="img" id="img"><span class="glyph">◐</span><b>黄昏海滩.jpg</b></div>
    </div>
    <button class="btn" id="btn" type="button">加载图片</button>
  </div>
<script>
  var ph = document.getElementById('ph');
  var phText = document.getElementById('phText');
  var img = document.getElementById('img');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    img.classList.remove('show');
    ph.classList.add('loading');
    phText.textContent = '图片加载中…';
    btn.disabled = true;
    btn.textContent = '加载中…';
    setTimeout(function () {
      ph.classList.remove('loading');
      img.classList.add('show');
      btn.disabled = false;
      btn.textContent = '重新加载';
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
    id: 'retry-countdown',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '重试倒计时',
    titleEn: 'Retry Countdown',
    description: '加载失败后 5 秒倒计时自动重试，可点“立即重试”或“取消”。',
    demoComponent: RetryCountdown,
    promptZh:
      '加载失败后点击“开启自动重试”，进入 5 秒倒计时：数字每秒减 1，下方蓝色进度条在 5 秒内 linear 从 100% 缩到 0%；到 0 时自动进入加载态 1 秒再显示成功；倒计时期间点击“立即重试”直接重试，点击“取消”回到失败态。',
    promptEn:
      'After a load failure, clicking "Enable auto retry" starts a 5s countdown: the number drops by 1 each second while a blue bar shrinks from 100% to 0% linearly over 5s; at 0 it loads for 1s and then shows success; during the countdown, "Retry now" retries immediately and "Cancel" returns to the failed state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 320px; text-align: center; }
  .cross { display: grid; place-items: center; width: 56px; height: 56px; margin: 0 auto; border-radius: 50%; background: #fef2f2; color: #ef4444; font-size: 24px; }
  .ok { display: grid; place-items: center; width: 56px; height: 56px; margin: 0 auto; border-radius: 50%; background: #ecfdf5; color: #10b981; font-size: 24px; }
  b { display: block; margin-top: 12px; font-size: 14px; color: #171717; }
  p { margin: 6px 0 0; font-size: 12px; color: #737373; }
  .track { width: 192px; height: 8px; margin: 12px auto 0; overflow: hidden; border-radius: 999px; background: #f5f5f5; }
  .bar { height: 100%; width: 100%; border-radius: 999px; background: #0ea5e9; transition: width 1s linear; }
  .btns { display: flex; justify-content: center; gap: 8px; margin-top: 16px; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn.ghost { background: #fff; color: #404040; border: 1px solid #d4d4d4; }
  .spin { display: block; width: 32px; height: 32px; margin: 12px auto 0; border: 3px solid #d4d4d4; border-top-color: #0ea5e9; border-radius: 50%; animation: rot .8s linear infinite; }
  @keyframes rot { to { transform: rotate(360deg); } }
</style>
</head>
<body>
  <div class="wrap" id="wrap"></div>
<script>
  var wrap = document.getElementById('wrap');
  var left = 5, timer = null;
  function failView() {
    wrap.innerHTML = '<div class="cross">✕</div><b>加载失败</b><p>请检查网络连接</p><div class="btns"><button class="btn" id="auto" type="button">开启自动重试</button></div>';
    document.getElementById('auto').addEventListener('click', startCountdown);
  }
  function startCountdown() {
    left = 5;
    renderCount();
    timer = setInterval(function () {
      left--;
      if (left <= 0) {
        clearInterval(timer);
        loadingView();
        setTimeout(okView, 1000);
        return;
      }
      renderCount();
    }, 1000);
  }
  function renderCount() {
    wrap.innerHTML = '<div class="cross">✕</div><b>加载失败</b><p>' + left + ' 秒后自动重试</p><div class="track"><div class="bar" id="bar"></div></div><div class="btns"><button class="btn" id="now" type="button">立即重试</button><button class="btn ghost" id="cancel" type="button">取消</button></div>';
    var bar = document.getElementById('bar');
    bar.style.width = (left / 5 * 100) + '%';
    document.getElementById('now').addEventListener('click', function () {
      clearInterval(timer);
      loadingView();
      setTimeout(okView, 1000);
    });
    document.getElementById('cancel').addEventListener('click', function () { clearInterval(timer); failView(); });
  }
  function loadingView() {
    wrap.innerHTML = '<div class="cross">✕</div><b>加载失败</b><p>正在重新加载…</p><span class="spin"></span>';
  }
  function okView() {
    wrap.innerHTML = '<div class="ok">✓</div><b>内容加载成功</b><p>数据已更新到最新</p><div class="btns"><button class="btn ghost" id="again" type="button">模拟再次失败</button></div>';
    document.getElementById('again').addEventListener('click', failView);
  }
  failView();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'loading-curtain',
    componentCategory: '加载与反馈',
    interactionType: '展开/折叠',
    titleZh: '加载幕布',
    titleEn: 'Loading Curtain',
    description: '点击开始，两块幕布向左右滑开露出内容，点击复位可重新合上。',
    demoComponent: LoadingCurtain,
    promptZh:
      '初始两块黑色幕布合拢盖住内容，中央有一个转圈；点击“拉开幕布”后，左右两块幕布在 600ms 内以 cubic-bezier(0.22, 1, 0.36, 1) 分别向左、向右滑出 100% 露出内容；点击“合上幕布”后以同样曲线滑回合拢。',
    promptEn:
      'Initially two dark curtains cover the content with a spinner in the center; clicking "Open curtain" slides the left and right curtains out 100% to each side within 600ms with cubic-bezier(0.22, 1, 0.36, 1), revealing the content; "Close curtain" slides them back together with the same curve.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .stage { position: relative; width: 320px; height: 176px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.06); }
  .content { display: flex; height: 100%; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
  .content .glyph { font-size: 32px; color: #0ea5e9; }
  .content b { font-size: 14px; color: #171717; }
  .content p { margin: 0; font-size: 12px; color: #737373; }
  .curtain { position: absolute; top: 0; bottom: 0; width: 50%; background: #171717; transition: transform .6s cubic-bezier(.22, 1, .36, 1); }
  .curtain.l { left: 0; }
  .curtain.r { right: 0; }
  .stage.open .curtain.l { transform: translateX(-100%); }
  .stage.open .curtain.r { transform: translateX(100%); }
  .spin { position: absolute; left: 50%; top: 50%; z-index: 2; width: 32px; height: 32px; margin: -16px 0 0 -16px; border: 3px solid rgba(255,255,255,.3); border-top-color: #fff; border-radius: 50%; animation: rot .8s linear infinite; transition: opacity .3s ease; }
  .stage.open .spin { opacity: 0; }
  @keyframes rot { to { transform: rotate(360deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage" id="stage">
      <div class="content"><span class="glyph">✦</span><b>欢迎回来</b><p>幕布拉开后，这里就是你的工作台首页。</p></div>
      <div class="curtain l"></div>
      <div class="curtain r"></div>
      <span class="spin"></span>
    </div>
    <button class="btn" id="btn" type="button">拉开幕布</button>
  </div>
<script>
  var stage = document.getElementById('stage');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var open = stage.classList.toggle('open');
    btn.textContent = open ? '合上幕布' : '拉开幕布';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'success-ripple',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '成功涟漪',
    titleEn: 'Success Ripple',
    description: '点击确认，三圈涟漪从中心扩散，勾选随之弹出。',
    demoComponent: SuccessRipple,
    promptZh:
      '点击“确认完成”后，三圈绿色涟漪从中心依次扩散：每圈在 900ms 内 ease-out 从 scale 0.5 放大到 2、透明度从 0.9 降到 0，相邻圈延迟 150ms；同时中央勾选圆标以 spring(stiffness:350, damping:16) 从 scale 0.6 弹到 1。',
    promptEn:
      'On clicking "Confirm", three green ripples expand from the center in turn: each ring grows from scale 0.5 to 2 within 900ms with ease-out while fading from 0.9 to 0 opacity, staggered 150ms apart; at the same time the central check badge pops from scale 0.6 to 1 with spring(stiffness:350, damping:16).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 24px; }
  .stage { position: relative; display: grid; place-items: center; width: 112px; height: 112px; }
  .ring { position: absolute; width: 64px; height: 64px; border: 2px solid #10b981; border-radius: 50%; opacity: 0; pointer-events: none; }
  .ring.go { animation: ripple .9s ease-out forwards; }
  .ring.go:nth-child(2) { animation-delay: .15s; }
  .ring.go:nth-child(3) { animation-delay: .3s; }
  @keyframes ripple { 0% { transform: scale(.5); opacity: .9; } 100% { transform: scale(2); opacity: 0; } }
  .check { position: relative; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: #10b981; color: #fff; font-size: 26px; box-shadow: 0 8px 20px rgba(16,185,129,.35); }
  .check.pop { animation: pop .45s cubic-bezier(.34, 1.56, .64, 1); }
  @keyframes pop { from { transform: scale(.6); } to { transform: scale(1); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage" id="stage">
      <span class="ring"></span><span class="ring"></span><span class="ring"></span>
      <span class="check" id="check">✓</span>
    </div>
    <button class="btn" id="btn" type="button">确认完成</button>
  </div>
<script>
  var stage = document.getElementById('stage');
  var check = document.getElementById('check');
  var rings = Array.prototype.slice.call(stage.querySelectorAll('.ring'));
  document.getElementById('btn').addEventListener('click', function () {
    rings.forEach(function (r) {
      r.classList.remove('go');
      void r.offsetWidth;
      r.classList.add('go');
    });
    check.classList.remove('pop');
    void check.offsetWidth;
    check.classList.add('pop');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toast-stack',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '提示堆叠',
    titleEn: 'Toast Stack',
    description: '每次点击新增一条提示堆在右下角，最多 3 条，每条 3 秒后自动滑出。',
    demoComponent: ToastStack,
    promptZh:
      '每次点击“推送一条提示”，一条新提示从右下角外侧 120px 处以 spring(stiffness:400, damping:30) 滑入并堆在已有提示上方，最多同时显示 3 条（超出时最旧一条先滑出）；每条停留 3 秒后以同样曲线滑出，下方提示上移补位。',
    promptEn:
      'Each click on "Push a toast" slides a new toast in from 120px outside the bottom-right corner with spring(stiffness:400, damping:30), stacking above existing ones, at most 3 at once (the oldest slides out first when exceeded); each toast slides away after 3s with the same curve and the ones below move up to fill the gap.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 360px; height: 240px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .stack { position: absolute; right: 16px; bottom: 16px; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
  .toast { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 12px; background: #171717; color: #fff; font-size: 14px; box-shadow: 0 10px 24px rgba(0,0,0,.3); animation: in .35s cubic-bezier(.34, 1.3, .64, 1); transition: transform .3s cubic-bezier(.34, 1.3, .64, 1), opacity .3s ease; }
  .toast.out { transform: translateX(120px); opacity: 0; }
  @keyframes in { from { transform: translateX(120px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .dot { display: flex; width: 20px; height: 20px; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; font-size: 12px; }
  p { position: absolute; top: 16px; left: 0; right: 0; margin: 0; text-align: center; font-size: 12px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="stage">
    <p>最多同时显示 3 条 · 每条 3 秒后消失</p>
    <button class="btn" id="btn" type="button">推送一条提示</button>
    <div class="stack" id="stack"></div>
  </div>
<script>
  var stack = document.getElementById('stack');
  var msgs = ['文件已保存', '图片已上传', '设置已更新', '链接已复制', '任务已创建'];
  var idx = 0;
  document.getElementById('btn').addEventListener('click', function () {
    while (stack.children.length >= 3) stack.removeChild(stack.firstChild);
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<span class="dot">✓</span>' + msgs[idx % msgs.length];
    idx++;
    stack.appendChild(t);
    setTimeout(function () {
      t.classList.add('out');
      setTimeout(function () { t.remove(); }, 300);
    }, 3000);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'segmented-progress',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '分段进度',
    titleEn: 'Segmented Progress',
    description: '点击下一步，下一段以弹簧曲线弹出填充，五段填满后显示完成。',
    demoComponent: SegmentedProgress,
    promptZh:
      '共 5 段；点击“填充下一段”时，下一段在 200ms 内由灰变蓝，并在 350ms 内沿 Y 轴 scale [1, 1.6, 1] 弹一下；五段全部填满后文案变为“五段全部完成”，按钮置灰，点击“重置”全部恢复灰色。',
    promptEn:
      'Five segments; on clicking "Fill next segment", the next segment turns from grey to blue within 200ms and pops along the Y axis with scale [1, 1.6, 1] over 350ms; when all five are filled the label becomes "All five segments complete" and the button disables; "Reset" returns all segments to grey.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; width: 320px; }
  .segs { display: flex; gap: 6px; width: 100%; }
  .seg { flex: 1; height: 12px; border-radius: 999px; background: #e5e5e5; transition: background 200ms ease; }
  .seg.on { background: #0ea5e9; animation: pop .35s ease; }
  @keyframes pop { 50% { transform: scaleY(1.6); } }
  .row { display: flex; gap: 8px; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
  .btn.ghost { background: #fff; color: #404040; border: 1px solid #d4d4d4; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="segs" id="segs"><span class="seg"></span><span class="seg"></span><span class="seg"></span><span class="seg"></span><span class="seg"></span></div>
    <p id="label">已完成 0 / 5 段</p>
    <div class="row">
      <button class="btn" id="next" type="button">填充下一段</button>
      <button class="btn ghost" id="reset" type="button">重置</button>
    </div>
  </div>
<script>
  var segs = Array.prototype.slice.call(document.querySelectorAll('.seg'));
  var label = document.getElementById('label');
  var nextBtn = document.getElementById('next');
  var filled = 0;
  function render() {
    segs.forEach(function (s, i) { s.classList.toggle('on', i < filled); });
    label.textContent = filled === segs.length ? '五段全部完成' : '已完成 ' + filled + ' / ' + segs.length + ' 段';
    nextBtn.disabled = filled === segs.length;
    nextBtn.textContent = filled === segs.length ? '已完成' : '填充下一段';
  }
  nextBtn.addEventListener('click', function () { filled = Math.min(segs.length, filled + 1); render(); });
  document.getElementById('reset').addEventListener('click', function () { filled = 0; render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'ellipsis-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '省略号加载',
    titleEn: 'Ellipsis Loader',
    description: '“加载中”后面的圆点按 1→2→3 循环出现，点击按钮可开始或停止。',
    demoComponent: EllipsisLoader,
    promptZh:
      '加载时，“加载中”后面的圆点每 450ms 增加一个，按 1→2→3 循环出现（“加载中.”、“加载中..”、“加载中...”），无淡入淡出、直接切换；点击“停止”后圆点固定消失，只显示“加载已停止”。',
    promptEn:
      'While loading, the dots after "Loading" grow by one every 450ms, cycling 1→2→3 ("Loading.", "Loading..", "Loading...") with instant switching and no fade; clicking "Stop" removes the dots at once and shows only "Loading stopped".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .text { font-size: 18px; font-weight: 500; color: #262626; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="text" id="text">加载中.</div>
    <p>圆点每 450ms 增加一个，1→2→3 循环</p>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var text = document.getElementById('text');
  var btn = document.getElementById('btn');
  var dots = 1, timer = null, loading = true;
  timer = setInterval(function () {
    dots = dots % 3 + 1;
    text.textContent = '加载中' + '.'.repeat(dots);
  }, 450);
  btn.addEventListener('click', function () {
    loading = !loading;
    if (loading) {
      dots = 1;
      text.textContent = '加载中.';
      timer = setInterval(function () {
        dots = dots % 3 + 1;
        text.textContent = '加载中' + '.'.repeat(dots);
      }, 450);
      btn.textContent = '停止';
    } else {
      clearInterval(timer);
      text.textContent = '加载已停止';
      btn.textContent = '开始';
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
    id: 'flip-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '翻转加载',
    titleEn: 'Flip Loader',
    description: '方块沿 X 轴持续翻转 180°，点击按钮可开始或停止。',
    demoComponent: FlipLoader,
    promptZh:
      '方块在 400px 透视下沿 X 轴持续翻转：每 1.4 秒 ease-in-out 完成 360° 翻转（0°→180°→360°），无限循环；点击“停止翻转”后方块在 300ms 内回到 0° 并静止。',
    promptEn:
      'The square flips continuously around the X axis under 400px perspective: one full 360° flip (0°→180°→360°) every 1.4s with ease-in-out, looping infinitely; clicking "Stop flipping" returns it to 0° within 300ms and holds it still.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; perspective: 400px; }
  .box { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 12px; background: linear-gradient(135deg, #8b5cf6, #0ea5e9); color: #fff; font-size: 20px; font-weight: 700; box-shadow: 0 8px 20px rgba(139,92,246,.3); transition: transform .3s ease; }
  .box.on { animation: flip 1.4s ease-in-out infinite; }
  @keyframes flip { 0% { transform: rotateX(0); } 50% { transform: rotateX(180deg); } 100% { transform: rotateX(360deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="box on" id="box">◈</div>
    <p id="label">方块翻转中，每圈 1.4 秒</p>
    <button class="btn" id="btn" type="button">停止翻转</button>
  </div>
<script>
  var box = document.getElementById('box');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = box.classList.toggle('on');
    btn.textContent = on ? '停止翻转' : '开始翻转';
    label.textContent = on ? '方块翻转中，每圈 1.4 秒' : '方块已停下';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'cube-3d-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '立体方块加载',
    titleEn: '3D Cube Loader',
    description: '半透明描边立方体沿三轴持续旋转，每 1.6 秒完成一圈，点击可暂停。',
    demoComponent: Cube3DLoader,
    promptZh:
      '立方体六个面为半透明描边、preserve-3d 结构，以 1.6 秒为周期、ease 缓动沿 X/Y/Z 三轴同时从 0° 旋转到 360° 并无限循环；点击“暂停旋转”后立方体在 300ms 内停在当前角度。',
    promptEn:
      'A translucent outlined cube with preserve-3d rotates around the X/Y/Z axes from 0° to 360° every 1.6s with ease, looping infinitely; clicking "Pause" stops it at the current angle within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; perspective: 400px; }
  .cube { position: relative; width: 72px; height: 72px; transform-style: preserve-3d; animation: rot 1.6s ease infinite; }
  .cube.paused { animation-play-state: paused; }
  .face { position: absolute; inset: 0; border: 3px solid #0ea5e9; border-radius: 8px; background: rgba(14,165,233,.08); }
  .face:nth-child(1) { transform: translateZ(36px); }
  .face:nth-child(2) { transform: rotateY(180deg) translateZ(36px); }
  .face:nth-child(3) { transform: rotateY(-90deg) translateZ(36px); }
  .face:nth-child(4) { transform: rotateY(90deg) translateZ(36px); }
  .face:nth-child(5) { transform: rotateX(90deg) translateZ(36px); }
  .face:nth-child(6) { transform: rotateX(-90deg) translateZ(36px); }
  @keyframes rot { 0% { transform: rotate(0) rotateX(0) rotateY(0); } 50% { transform: rotate(180deg) rotateX(180deg) rotateY(180deg); } 100% { transform: rotate(360deg) rotateX(360deg) rotateY(360deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="cube" id="cube"><div class="face"></div><div class="face"></div><div class="face"></div><div class="face"></div><div class="face"></div><div class="face"></div></div>
    <button class="btn" id="btn" type="button">暂停旋转</button>
  </div>
<script>
  var cube = document.getElementById('cube');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var paused = cube.classList.toggle('paused');
    btn.textContent = paused ? '开始旋转' : '暂停旋转';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://UIVERSE.IO/himanshu9682/nervous-ladybug-34',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'ios-spinner-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '辐条旋转加载',
    titleEn: 'iOS Spinner Loader',
    description: '12 根辐条围成一圈依次亮起熄灭，像 iOS 原生加载指示器，点击可开始或停止。',
    demoComponent: IosSpinnerLoader,
    promptZh:
      '12 根 5×16px 的辐条按 30° 间隔围成一圈，每根以 1.2 秒为周期、linear 做 opacity 从 1 到 0.15 的淡出，相邻辐条延迟 100ms，形成旋转亮起的视觉；点击“停止”后所有辐条回到 0.15 透明度静止。',
    promptEn:
      'Twelve 5×16px spokes spaced 30° apart fade from opacity 1 to 0.15 over a 1.2s linear cycle, each delayed 100ms from the last, creating a rotating glow; clicking "Stop" freezes all spokes at 0.15 opacity.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .spin { position: relative; width: 64px; height: 64px; }
  .spoke { position: absolute; left: 50%; top: 50%; width: 5px; height: 16px; margin: -8px 0 0 -2.5px; border-radius: 3px; background: #171717; transform-origin: 2.5px 32px; opacity: .15; }
  .spin.on .spoke { animation: fade 1.2s linear infinite; }
  @keyframes fade { 0% { opacity: 1; } 100% { opacity: .15; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="spin on" id="spin"></div>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var spin = document.getElementById('spin');
  var btn = document.getElementById('btn');
  for (var i = 0; i < 12; i++) {
    var s = document.createElement('span');
    s.className = 'spoke';
    s.style.transform = 'rotate(' + (i * 30) + 'deg) translateY(-24px)';
    s.style.animationDelay = (-1.2 + i * 0.1) + 's';
    spin.appendChild(s);
  }
  btn.addEventListener('click', function () {
    var on = spin.classList.toggle('on');
    btn.textContent = on ? '停止' : '开始旋转';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://uiverse.io/timlmit/average-fish-52',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dot-pulse-ring-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '圆点脉冲环加载',
    titleEn: 'Dot Pulse Ring Loader',
    description: '8 个圆点围成一圈依次缩放脉冲，像波浪一样扩散，点击可开始或停止。',
    demoComponent: DotPulseRingLoader,
    promptZh:
      '8 个直径 12px 的圆点按 45° 间隔围成一圈，每个以 1.0 秒为周期、ease-in-out 做 scale 从 0 到 1 再回 0 的脉冲、同时 opacity 从 0.5 到 1，相邻圆点延迟 125ms；点击“停止”后圆点回到 scale 0 静止。',
    promptEn:
      'Eight 12px dots spaced 45° apart pulse in turn: scale 0 to 1 and back over a 1.0s ease-in-out cycle, opacity 0.5 to 1, each delayed 125ms; clicking "Stop" returns all dots to scale 0.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .ring { position: relative; width: 72px; height: 72px; }
  .slot { position: absolute; left: 50%; top: 50%; width: 0; height: 0; }
  .dot { display: block; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: #0ea5e9; opacity: .5; transform: scale(0); }
  .ring.on .dot { animation: pulse 1s ease-in-out infinite; }
  @keyframes pulse { 0%, 100% { transform: scale(0); opacity: .5; } 50% { transform: scale(1); opacity: 1; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="ring on" id="ring"></div>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var ring = document.getElementById('ring');
  var btn = document.getElementById('btn');
  for (var i = 0; i < 8; i++) {
    var slot = document.createElement('span');
    slot.className = 'slot';
    slot.style.transform = 'rotate(' + (i * 45) + 'deg) translateY(-30px)';
    var d = document.createElement('span');
    d.className = 'dot';
    d.style.animationDelay = (-0.875 + i * 0.125) + 's';
    slot.appendChild(d);
    ring.appendChild(slot);
  }
  btn.addEventListener('click', function () {
    var on = ring.classList.toggle('on');
    btn.textContent = on ? '停止' : '开始脉冲';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://UIVERSE.IO/abrahamcalsin/serious-turkey-52',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'material-arc-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '弧线描边加载',
    titleEn: 'Material Arc Loader',
    description: 'Material 风格圆环：弧线一边旋转一边伸缩描边，点击可暂停。',
    demoComponent: MaterialArcLoader,
    promptZh:
      '半径 32px 的圆环以 2 秒/圈 linear 旋转，同时描边弧线以 4 秒为周期、ease-in-out 在 stroke-dasharray 伸缩中变化（从短弧拉长再缩回），两端圆角；点击“停止”后旋转与伸缩同时暂停。',
    promptEn:
      'A 32px-radius ring rotates at 2s per turn (linear) while its arc stretches and shrinks via stroke-dasharray over a 4s ease-in-out cycle, with rounded ends; clicking "Stop" pauses both motions.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .loader { animation: spin 2s linear infinite; }
  .loader.paused { animation-play-state: paused; }
  .loader circle { fill: none; stroke-width: 4; stroke-linecap: round; }
  .track { stroke: #e5e5e5; }
  .arc { stroke: #0ea5e9; stroke-dasharray: 0 20 180 20 180 20; animation: dash 4s ease-in-out infinite; }
  .loader.paused .arc { animation-play-state: paused; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes dash { 0% { stroke-dasharray: 0 20 180 20 180 20; } 25% { stroke-dasharray: 0 0 150 50 150 50; } 50% { stroke-dasharray: 0 100 100 100 100 100; } 75% { stroke-dasharray: 0 150 50 150 50 150; } 100% { stroke-dasharray: 0 20 180 20 180 20; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <svg class="loader" id="loader" width="80" height="80" viewBox="0 0 80 80">
      <circle class="track" cx="40" cy="40" r="32"></circle>
      <circle class="arc" cx="40" cy="40" r="32"></circle>
    </svg>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var loader = document.getElementById('loader');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var paused = loader.classList.toggle('paused');
    btn.textContent = paused ? '开始加载' : '停止';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://UIVERSE.IO/helloppp/soft-eagle-59',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'google-dots-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '四点循环加载',
    titleEn: 'Google Dots Loader',
    description: 'Google 风格四色圆点依次弹跳 14px，点击可开始或停止。',
    demoComponent: GoogleDotsLoader,
    promptZh:
      '蓝红黄绿四个直径 16px 的圆点依次向上弹跳 14px 并放大到 1.15 再落回，每个弹跳周期 900ms、ease-in-out，相邻圆点延迟 120ms；点击“停止”后圆点在 200ms 内回到原位静止。',
    promptEn:
      'Four 16px dots in Google colors bounce up 14px in turn, scaling to 1.15 and back, each bounce lasting 900ms with ease-in-out and a 120ms stagger; clicking "Stop" settles them back within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .dots { display: flex; align-items: center; gap: 12px; height: 48px; }
  .dot { width: 16px; height: 16px; border-radius: 50%; }
  .dots.on .dot { animation: bounce .9s ease-in-out infinite; }
  .dots.on .dot:nth-child(1) { background: #4285f4; }
  .dots.on .dot:nth-child(2) { background: #ea4335; animation-delay: .12s; }
  .dots.on .dot:nth-child(3) { background: #fbbc05; animation-delay: .24s; }
  .dots.on .dot:nth-child(4) { background: #34a853; animation-delay: .36s; }
  .dot:nth-child(1) { background: #4285f4; }
  .dot:nth-child(2) { background: #ea4335; }
  .dot:nth-child(3) { background: #fbbc05; }
  .dot:nth-child(4) { background: #34a853; }
  @keyframes bounce { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-14px) scale(1.15); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="dots on" id="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var dots = document.getElementById('dots');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var on = dots.classList.toggle('on');
    btn.textContent = on ? '停止' : '开始加载';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'top-progress-bar',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '顶部细条加载',
    titleEn: 'Top Progress Bar',
    description: 'NProgress 风格：点击模拟加载，页面顶部 3px 细条先快后慢推进，完成后淡出。',
    demoComponent: TopProgressBar,
    promptZh:
      '点击“模拟页面加载”后，页面顶部出现 3px 高的细条，从 0% 开始先快后慢推进（每 60ms 按剩余距离的 8% 加 1.2% 递增），到达 100% 后在 400ms 内淡出；加载期间按钮置灰。',
    promptEn:
      'On clicking "Simulate page load", a 3px bar appears at the top of the page and advances fast then slow (every 60ms it adds 8% of the remaining distance plus 1.2%), fading out within 400ms once it reaches 100%; the button is disabled while loading.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { margin: 0; background: #f5f5f4; font-family: system-ui; }
  .bar { position: fixed; left: 0; top: 0; height: 3px; width: 0%; background: #0ea5e9; opacity: 0; transition: width 120ms ease-out, opacity 400ms ease; }
  .bar.run { opacity: 1; }
  .wrap { display: grid; place-items: center; min-height: 100vh; }
  .card { width: 320px; padding: 32px 24px; text-align: center; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.1); }
  .card h1 { margin: 0 0 8px; font-size: 16px; }
  .card p { margin: 0 0 20px; font-size: 13px; color: #737373; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
</style>
</head>
<body>
  <div class="bar" id="bar"></div>
  <div class="wrap">
    <div class="card">
      <h1>模拟页面</h1>
      <p id="label">点击下方按钮，顶部细条开始推进</p>
      <button class="btn" id="btn" type="button">模拟页面加载</button>
    </div>
  </div>
<script>
  var bar = document.getElementById('bar');
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  var timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    var p = 0;
    btn.disabled = true;
    bar.classList.add('run');
    label.textContent = '正在加载…';
    timer = setInterval(function () {
      p = Math.min(100, p + (100 - p) * 0.08 + 1.2);
      bar.style.width = p + '%';
      label.textContent = '正在加载… ' + Math.round(p) + '%';
      if (p >= 100) {
        clearInterval(timer);
        bar.style.opacity = '0';
        label.textContent = '加载完成';
        btn.disabled = false;
        btn.textContent = '重新加载';
        setTimeout(function () { bar.style.width = '0%'; bar.classList.remove('run'); }, 400);
      }
    }, 60);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spring-toast',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹簧滑入提示',
    titleEn: 'Spring Toast',
    description: 'Toast 以弹簧曲线从右下角滑入，停留 3 秒后自动滑出，再次点击重新计时。',
    demoComponent: SpringToast,
    promptZh:
      '点击“弹出提示”后，Toast 从右下角外侧 140px 处以 spring(stiffness:220, damping:14) 滑入并淡入，落位时带轻微 overshoot；停留 3 秒后以同样弹簧曲线滑出消失；再次点击重新计时。',
    promptEn:
      'On clicking "Show toast", the toast slides in from 140px outside the bottom-right corner with spring(stiffness:220, damping:14), landing with a slight overshoot; after 3s it slides out with the same spring; clicking again restarts the timer.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 360px; height: 220px; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); display: grid; place-items: center; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .toast { position: absolute; right: 16px; bottom: 16px; display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-radius: 12px; background: #171717; color: #fff; font-size: 14px; box-shadow: 0 10px 24px rgba(0,0,0,.3); transform: translateX(140px); opacity: 0; transition: transform 420ms cubic-bezier(.34, 1.4, .64, 1), opacity 240ms ease; }
  .toast.show { transform: translateX(0); opacity: 1; }
  .dot { display: inline-flex; width: 20px; height: 20px; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; font-size: 12px; }
</style>
</head>
<body>
  <div class="stage">
    <button class="btn" id="btn" type="button">弹出提示</button>
    <div class="toast" id="toast"><span class="dot">✓</span>设置已保存</div>
  </div>
<script>
  var toast = document.getElementById('toast');
  var timer = null;
  document.getElementById('btn').addEventListener('click', function () {
    if (timer) clearTimeout(timer);
    toast.classList.add('show');
    timer = setTimeout(function () { toast.classList.remove('show'); }, 3000);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://www.cssscript.com/spring-toast-ding/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'gooey-toast',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '粘液变形提示',
    titleEn: 'Gooey Toast',
    description: '灵动岛风格：黑色小胶囊以弹簧形变展开成提示条，再缩回原形。',
    demoComponent: GooeyToast,
    promptZh:
      '点击“展开提示”后，96×32px 的黑色胶囊以 spring(stiffness:300, damping:22) 在 500ms 内形变为 248×52px 的圆角提示条，内部文案淡入；再点击则以同样弹簧曲线缩回胶囊。',
    promptEn:
      'On clicking "Expand", a 96×32px black pill morphs into a 248×52px rounded toast within 500ms with spring(stiffness:300, damping:22), its text fading in; clicking again shrinks it back with the same spring.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .stage { display: flex; align-items: flex-start; justify-content: center; width: 320px; height: 120px; padding-top: 20px; border-radius: 16px; background: #f5f5f5; }
  .pill { display: flex; align-items: center; gap: 8px; overflow: hidden; white-space: nowrap; width: 96px; height: 32px; padding: 0 12px; border-radius: 999px; background: #171717; color: #fff; font-size: 14px; transition: width 500ms cubic-bezier(.34, 1.3, .64, 1), height 500ms cubic-bezier(.34, 1.3, .64, 1), border-radius 500ms ease; }
  .pill.open { width: 248px; height: 52px; border-radius: 16px; }
  .badge { display: flex; width: 24px; height: 24px; flex: none; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; font-size: 12px; }
  .txt { opacity: 0; transition: opacity 300ms ease .15s; }
  .pill.open .txt { opacity: 1; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage">
      <div class="pill" id="pill"><span class="badge">✓</span><span class="txt">已连接到 Wi-Fi · 信号良好</span></div>
    </div>
    <button class="btn" id="btn" type="button">展开提示</button>
  </div>
<script>
  var pill = document.getElementById('pill');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var open = pill.classList.toggle('open');
    btn.textContent = open ? '收起提示' : '展开提示';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://www.cssscript.com/svg-gooey-toast-physics/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'promise-toast',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '异步状态提示',
    titleEn: 'Promise Toast',
    description: '点击保存：提示先显示旋转加载，1.2 秒后自动切换为成功勾选。',
    demoComponent: PromiseToast,
    promptZh:
      '点击“保存设置”后，提示以 250ms ease-out 淡入，先显示旋转圈与“正在保存…”；1.2 秒后图标在 200ms 内切换为绿色勾选、文案变为“保存成功”；再次点击重新走一遍流程。',
    promptEn:
      'On clicking "Save settings", the toast fades in over 250ms with ease-out, first showing a spinner and "Saving…"; after 1.2s the icon swaps to a green check within 200ms and the text becomes "Saved"; clicking again replays the flow.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .stage { position: relative; display: grid; place-items: center; width: 320px; height: 140px; border-radius: 16px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); }
  .hint { font-size: 12px; color: #a3a3a3; }
  .toast { position: absolute; display: none; align-items: center; gap: 10px; padding: 12px 16px; border-radius: 12px; background: #171717; color: #fff; font-size: 14px; box-shadow: 0 10px 24px rgba(0,0,0,.3); animation: pop 250ms ease-out; }
  .toast.show { display: flex; }
  @keyframes pop { from { transform: translateY(16px) scale(.95); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
  .spin { width: 16px; height: 16px; border: 2px solid #525252; border-top-color: #fff; border-radius: 50%; animation: rot .8s linear infinite; }
  @keyframes rot { to { transform: rotate(360deg); } }
  .check { display: none; width: 20px; height: 20px; align-items: center; justify-content: center; border-radius: 50%; background: #10b981; font-size: 12px; }
  .toast.ok .spin { display: none; }
  .toast.ok .check { display: inline-flex; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage">
      <span class="hint" id="hint">点击保存，观察提示的状态变化</span>
      <div class="toast" id="toast"><span class="spin"></span><span class="check">✓</span><span id="txt">正在保存…</span></div>
    </div>
    <button class="btn" id="btn" type="button">保存设置</button>
  </div>
<script>
  var toast = document.getElementById('toast');
  var txt = document.getElementById('txt');
  var hint = document.getElementById('hint');
  var timer = null;
  document.getElementById('btn').addEventListener('click', function () {
    if (timer) clearTimeout(timer);
    toast.classList.remove('ok');
    txt.textContent = '正在保存…';
    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');
    hint.style.visibility = 'hidden';
    timer = setTimeout(function () {
      toast.classList.add('ok');
      txt.textContent = '保存成功';
    }, 1200);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://www.cssscript.com/toast-notification-notifyx/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'hourglass-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '沙漏翻转加载',
    titleEn: 'Hourglass Loader',
    description: '沙漏每 2 秒翻转 180°，上下沙粒随翻转流动，点击可暂停。',
    demoComponent: HourglassLoader,
    promptZh:
      '沙漏以 2 秒为周期、ease-in-out 翻转：在 0–45% 保持 0°，55–100% 翻转到 180°，翻转瞬间上下沙粒在 200ms 内交换位置；点击“暂停”后沙漏停在当前角度。',
    promptEn:
      'The hourglass flips every 2s with ease-in-out: it holds 0° for the first 45% of the cycle, then rotates to 180° by 55%, the sand swapping chambers within 200ms at the flip; clicking "Pause" freezes it at the current angle.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .hg { animation: flip 2s ease-in-out infinite; transform-origin: center; }
  .hg.paused { animation-play-state: paused; }
  @keyframes flip { 0%, 45% { transform: rotate(0deg); } 55%, 100% { transform: rotate(180deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <svg class="hg" id="hg" width="56" height="80" viewBox="0 0 56 80">
      <path d="M8 4 H48 L30 38 L48 76 H8 L26 38 Z" fill="none" stroke="#0ea5e9" stroke-width="3" stroke-linejoin="round"></path>
      <path d="M14 10 H42 L32 34 H24 Z" fill="#bae6fd"></path>
      <path d="M24 46 H32 L42 70 H14 Z" fill="#38bdf8"></path>
      <circle cx="28" cy="40" r="2" fill="#0ea5e9"></circle>
    </svg>
    <button class="btn" id="btn" type="button">暂停</button>
  </div>
<script>
  var hg = document.getElementById('hg');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var paused = hg.classList.toggle('paused');
    btn.textContent = paused ? '开始翻转' : '暂停';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'liquid-fill-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '液体填充加载',
    titleEn: 'Liquid Fill Loader',
    description: '圆形容器内波浪液面从底部上涨到 72% 水位，波浪以 1.6 秒为周期横向流动。',
    demoComponent: LiquidFillLoader,
    promptZh:
      '点击“重新填充”后，液面从 0% 开始每 40ms 上涨 2%，约 1.5 秒到达 72% 水位，液面波浪以 1.6 秒为周期、linear 横向流动；上涨过程液面高度用 120ms linear 过渡。',
    promptEn:
      'On clicking "Refill", the liquid level rises from 0% by 2% every 40ms, reaching 72% in about 1.5s, while the wave on the surface flows horizontally on a 1.6s linear loop; the level height transitions over 120ms linear.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .cup { position: relative; width: 112px; height: 112px; overflow: hidden; border: 4px solid #bae6fd; border-radius: 50%; background: #f0f9ff; }
  .water { position: absolute; left: 0; right: 0; bottom: 0; height: 72%; background: rgba(56,189,248,.8); transition: height 120ms linear; }
  .wave { position: absolute; left: -80px; top: -8px; width: 272px; height: 16px; background: #38bdf8; border-radius: 50% 50% 0 0; animation: flow 1.6s linear infinite; }
  @keyframes flow { from { transform: translateX(0); } to { transform: translateX(80px); } }
  .num { position: absolute; inset: 0; display: grid; place-items: center; font-size: 18px; font-weight: 700; color: #171717; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="cup">
      <div class="water" id="water"><div class="wave"></div></div>
      <span class="num" id="num">72%</span>
    </div>
    <button class="btn" id="btn" type="button">重新填充</button>
  </div>
<script>
  var water = document.getElementById('water');
  var num = document.getElementById('num');
  var btn = document.getElementById('btn');
  var timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    var p = 0;
    btn.textContent = '填充中…';
    timer = setInterval(function () {
      p = Math.min(72, p + 2);
      water.style.height = p + '%';
      num.textContent = p + '%';
      if (p >= 72) { clearInterval(timer); btn.textContent = '重新填充'; }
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
    id: 'equalizer-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '音频均衡加载',
    titleEn: 'Equalizer Loader',
    description: '5 根均衡器柱条按 120ms 相位差起伏，像音乐播放时的波形，点击可播放或停止。',
    demoComponent: EqualizerLoader,
    promptZh:
      '5 根 8px 宽的柱条以 900ms 为周期、ease-in-out 在 12px 到 48px 高度之间起伏，相邻柱条延迟 120ms，形成波浪式均衡器；点击“停止”后柱条在 200ms 内回到 12px 静止。',
    promptEn:
      'Five 8px bars rise and fall between 12px and 48px on a 900ms ease-in-out cycle, each delayed 120ms from the last, forming a wave equalizer; clicking "Stop" returns the bars to 12px within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .eq { display: flex; align-items: center; gap: 6px; height: 56px; }
  .bar { width: 8px; height: 12px; border-radius: 4px; background: #0ea5e9; }
  .eq.on .bar { animation: bounce .9s ease-in-out infinite; }
  .eq.on .bar:nth-child(2) { animation-delay: .12s; }
  .eq.on .bar:nth-child(3) { animation-delay: .24s; }
  .eq.on .bar:nth-child(4) { animation-delay: .36s; }
  .eq.on .bar:nth-child(5) { animation-delay: .48s; }
  @keyframes bounce { 0%, 100% { height: 12px; } 50% { height: 48px; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="eq on" id="eq"><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span></div>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var eq = document.getElementById('eq');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var on = eq.classList.toggle('on');
    btn.textContent = on ? '停止' : '开始播放';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'battery-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '充电电池加载',
    titleEn: 'Battery Charge Loader',
    description: '点击充电，电池内电量在 3 秒内从 0% 充到 100%，充满后显示已充满。',
    demoComponent: BatteryLoader,
    promptZh:
      '点击“开始充电”后，电池内绿色电量条在 3 秒内从 0% 线性充到 100%，每 30ms 更新 1%，中间数字同步递增；充满后文案变为“已充满”，点击可重新充电。',
    promptEn:
      'On clicking "Start charging", the green fill inside the battery rises linearly from 0% to 100% in 3s, updating 1% every 30ms with the number counting up in sync; once full the label becomes "Fully charged", and clicking restarts the charge.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .row { display: flex; align-items: center; gap: 6px; }
  .battery { position: relative; width: 112px; height: 48px; overflow: hidden; border: 3px solid #171717; border-radius: 8px; background: #fff; }
  .fill { height: 100%; width: 0%; background: #10b981; transition: width 100ms linear; }
  .num { position: absolute; inset: 0; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: #171717; }
  .tip { width: 6px; height: 20px; border-radius: 0 4px 4px 0; background: #171717; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row">
      <div class="battery"><div class="fill" id="fill"></div><span class="num" id="num">0%</span></div>
      <div class="tip"></div>
    </div>
    <p id="label">点击下方按钮开始充电</p>
    <button class="btn" id="btn" type="button">开始充电</button>
  </div>
<script>
  var fill = document.getElementById('fill');
  var num = document.getElementById('num');
  var label = document.getElementById('label');
  var btn = document.getElementById('btn');
  var timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    var p = 0;
    btn.textContent = '充电中…';
    label.textContent = '充电中…';
    timer = setInterval(function () {
      p = Math.min(100, p + 1);
      fill.style.width = p + '%';
      num.textContent = p + '%';
      if (p >= 100) { clearInterval(timer); btn.textContent = '重新充电'; label.textContent = '已充满 ⚡'; }
    }, 30);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'scanline-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '扫描线加载',
    titleEn: 'Scanline Loader',
    description: '一道亮线在卡片内从上到下循环扫描，扫过的行依次点亮，点击可开始或停止。',
    demoComponent: ScanlineLoader,
    promptZh:
      '亮线在卡片内以 1.6 秒为周期、ease-in-out 从顶部扫到底部再回到顶部，带 12px 蓝色光晕；扫过时每行圆点在 200ms 内由灰变蓝；点击“停止扫描”后亮线在 300ms 内淡出。',
    promptEn:
      'A bright line sweeps the card top to bottom and back on a 1.6s ease-in-out loop with a 12px blue glow; as it passes, each row dot turns from grey to blue within 200ms; clicking "Stop" fades the line out within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .card { position: relative; width: 288px; overflow: hidden; padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; }
  .line { position: absolute; left: 0; right: 0; top: 0; height: 3px; background: #0ea5e9; box-shadow: 0 0 12px rgba(14,165,233,.8); animation: scan 1.6s ease-in-out infinite; }
  @keyframes scan { 0% { top: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: calc(100% - 3px); opacity: 0; } }
  .row { display: flex; align-items: center; gap: 8px; padding: 8px 0; font-size: 14px; color: #525252; }
  .row .dot { width: 8px; height: 8px; border-radius: 50%; background: #0ea5e9; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div class="line" id="line"></div>
      <div class="row"><span class="dot"></span>正在连接服务器…</div>
      <div class="row"><span class="dot"></span>正在校验账号…</div>
      <div class="row"><span class="dot"></span>正在同步数据…</div>
      <div class="row"><span class="dot"></span>正在渲染页面…</div>
    </div>
    <button class="btn" id="btn" type="button">停止扫描</button>
  </div>
<script>
  var line = document.getElementById('line');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var hidden = line.style.display === 'none';
    line.style.display = hidden ? '' : 'none';
    btn.textContent = hidden ? '停止扫描' : '开始扫描';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'circular-text-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '环形文字加载',
    titleEn: 'Circular Text Loader',
    description: '“LOADING • PLEASE WAIT •”环形文字绕圈旋转，中心圆点同步转动，点击可暂停。',
    demoComponent: CircularTextLoader,
    promptZh:
      '环形文字沿半径 36px 的圆周排列，以 4 秒/圈 linear 匀速旋转，中心 6px 圆点同步转动；点击“停止”后旋转在 300ms 内停下，文字停在当前角度。',
    promptEn:
      'The text "LOADING • PLEASE WAIT •" is laid out along a 36px-radius circle and rotates at a constant 4s per turn (linear), with a 6px center dot spinning along; clicking "Stop" halts the rotation within 300ms at the current angle.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .ring { animation: spin 4s linear infinite; transform-origin: center; }
  .ring.paused { animation-play-state: paused; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <svg width="112" height="112" viewBox="0 0 100 100">
      <defs><path id="cp" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" fill="none"></path></defs>
      <g class="ring" id="ring"><text font-size="10.5" letter-spacing="2" fill="#525252" font-weight="600"><textPath href="#cp">LOADING • PLEASE WAIT • </textPath></text></g>
      <circle cx="50" cy="50" r="6" fill="#0ea5e9"></circle>
    </svg>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var ring = document.getElementById('ring');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var paused = ring.classList.toggle('paused');
    btn.textContent = paused ? '开始旋转' : '停止';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'count-up-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '数字滚动加载',
    titleEn: 'Count Up Loader',
    description: '点击开始，数字从 0 滚动到 100，下方进度条同步填充，2.5 秒完成。',
    demoComponent: CountUpLoader,
    promptZh:
      '点击“开始计数”后，数字从 0 开始每 25ms 递增 1，2.5 秒到达 100，下方进度条宽度同步填充（100ms linear 过渡），数字用 tabular-nums 等宽显示；计数期间按钮置灰。',
    promptEn:
      'On clicking "Start counting", the number climbs from 0 by 1 every 25ms, reaching 100 in 2.5s, while the bar below fills in sync with a 100ms linear transition and the digits render in tabular-nums; the button is disabled while counting.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; width: 256px; text-align: center; }
  .num { font-size: 48px; font-weight: 700; font-variant-numeric: tabular-nums; color: #171717; }
  .track { height: 8px; margin-top: 16px; overflow: hidden; border-radius: 999px; background: #e5e5e5; }
  .fill { height: 100%; width: 0%; border-radius: 999px; background: #0ea5e9; transition: width 100ms linear; }
  p { margin: 12px 0 0; font-size: 14px; color: #737373; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  .btn:disabled { opacity: .4; cursor: default; }
</style>
</head>
<body>
  <div class="wrap">
    <div>
      <div class="num" id="num">0%</div>
      <div class="track"><div class="fill" id="fill"></div></div>
      <p id="label">点击下方按钮开始计数</p>
    </div>
    <button class="btn" id="btn" type="button">开始计数</button>
  </div>
<script>
  var num = document.getElementById('num');
  var fill = document.getElementById('fill');
  var label = document.getElementById('label');
  var btn = document.getElementById('btn');
  var timer = null;
  btn.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    var p = 0;
    btn.disabled = true;
    label.textContent = '数字滚动中…';
    timer = setInterval(function () {
      p = Math.min(100, p + 1);
      num.textContent = p + '%';
      fill.style.width = p + '%';
      if (p >= 100) { clearInterval(timer); btn.disabled = false; btn.textContent = '重新计数'; label.textContent = '加载完成'; }
    }, 25);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-toast',
    componentCategory: '加载与反馈',
    interactionType: '拖拽/滑动',
    titleZh: '滑动关闭提示',
    titleEn: 'Swipe to Dismiss Toast',
    description: '提示可左右拖动，拖出 80px 松手即滑出关闭，不足则弹簧回弹。',
    demoComponent: SwipeToast,
    promptZh:
      '按住提示左右拖动，提示跟随手指移动（dragElastic 0.6）；松手时若位移超过 80px，提示以 spring(stiffness:300, damping:25) 滑出关闭，不足 80px 则以同样弹簧曲线回弹到原位；点击“重新显示提示”恢复。',
    promptEn:
      'Drag the toast left or right and it follows the finger (dragElastic 0.6); on release past 80px it slides away with spring(stiffness:300, damping:25), otherwise it springs back to place with the same curve; "Show again" restores it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .stage { display: grid; place-items: center; width: 320px; height: 140px; overflow: hidden; border-radius: 16px; background: #f5f5f5; }
  .toast { display: flex; align-items: center; gap: 8px; width: 256px; padding: 12px 16px; border-radius: 12px; background: #171717; color: #fff; font-size: 14px; box-shadow: 0 10px 24px rgba(0,0,0,.3); touch-action: none; user-select: none; cursor: grab; transition: transform 300ms cubic-bezier(.34, 1.3, .64, 1), opacity 250ms ease; }
  .toast.dragging { transition: none; }
  .toast.off { transform: translateX(320px); opacity: 0; pointer-events: none; }
  .badge { display: flex; width: 20px; height: 20px; flex: none; align-items: center; justify-content: center; border-radius: 50%; background: #0ea5e9; font-size: 12px; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
  p { margin: 0; font-size: 14px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage">
      <div class="toast" id="toast"><span class="badge">i</span><span>新版本已发布，左右滑动可关闭</span></div>
    </div>
    <p>拖动超过 80px 松手关闭，不足则回弹</p>
    <button class="btn" id="btn" type="button">重新显示提示</button>
  </div>
<script>
  var toast = document.getElementById('toast');
  var startX = 0, dx = 0, dragging = false;
  toast.addEventListener('pointerdown', function (e) {
    dragging = true; startX = e.clientX; dx = 0;
    toast.classList.add('dragging');
    toast.setPointerCapture(e.pointerId);
  });
  toast.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = (e.clientX - startX) * 0.6;
    toast.style.transform = 'translateX(' + dx + 'px)';
  });
  function end() {
    if (!dragging) return;
    dragging = false;
    toast.classList.remove('dragging');
    toast.style.transform = '';
    if (Math.abs(dx) > 80) toast.classList.add('off');
    dx = 0;
  }
  toast.addEventListener('pointerup', end);
  toast.addEventListener('pointercancel', end);
  document.getElementById('btn').addEventListener('click', function () {
    toast.classList.remove('off');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-ball-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性小球加载',
    titleEn: 'Elastic Ball Loader',
    description: '小球下落触地时压扁、弹起时拉长，带弹性回弹，阴影同步缩放。',
    demoComponent: ElasticBallLoader,
    promptZh:
      '小球以 800ms 为周期、ease-in 下落 72px 后触地：触地瞬间 scaleY 压到 0.72、scaleX 拉到 1.28，弹起时 scaleY 拉到 1.12 再恢复，地面阴影同步在 0.7 到 1.2 之间缩放、透明度在 0.35 到 0.9 之间变化；点击可停止。',
    promptEn:
      'The ball drops 72px over an 800ms ease-in cycle: on landing it squashes to scaleY 0.72 and scaleX 1.28, stretches to scaleY 1.12 on the way up, while the ground shadow scales between 0.7 and 1.2 and its opacity breathes between 0.35 and 0.9; clicking stops it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .stage { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 112px; }
  .ball { width: 48px; height: 48px; border-radius: 50%; background: linear-gradient(#fb7185, #e11d48); }
  .stage.on .ball { animation: jump .8s ease-in infinite; }
  .stage.on .shadow { animation: shadow .8s ease-in infinite; }
  @keyframes jump { 0% { transform: translateY(0) scale(1, 1); } 45% { transform: translateY(-72px) scale(.92, 1.12); } 85% { transform: translateY(0) scale(1.28, .72); } 100% { transform: translateY(0) scale(1, 1); } }
  .shadow { width: 48px; height: 8px; margin-top: 4px; border-radius: 50%; background: #d4d4d4; opacity: .9; }
  @keyframes shadow { 0%, 100% { transform: scaleX(.7); opacity: .9; } 45% { transform: scaleX(1.2); opacity: .35; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="stage on" id="stage">
      <div class="ball"></div>
      <div class="shadow"></div>
    </div>
    <button class="btn" id="btn" type="button">停止弹跳</button>
  </div>
<script>
  var stage = document.getElementById('stage');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var on = stage.classList.toggle('on');
    btn.textContent = on ? '停止弹跳' : '开始弹跳';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'shimmer-text-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '流光文字加载',
    titleEn: 'Shimmer Text Loader',
    description: '“加载中…”文字带渐变流光从左向右循环扫过，点击可开始或停止。',
    demoComponent: ShimmerTextLoader,
    promptZh:
      '“加载中…”文字用 background-clip:text 的灰蓝渐变填充，流光带以 1.8 秒为周期、linear 从 background-position 200% 扫到 -200% 并无限循环；点击“停止”后流光停在当前位置。',
    promptEn:
      'The text "Loading…" is filled with a grey-blue gradient via background-clip:text; a highlight band sweeps from background-position 200% to -200% every 1.8s with linear timing, looping infinitely; clicking "Stop" freezes the band in place.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .text { font-size: 32px; font-weight: 700; background: linear-gradient(90deg, #a3a3a3 0%, #a3a3a3 40%, #0ea5e9 50%, #a3a3a3 60%, #a3a3a3 100%); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; }
  .text.on { animation: shimmer 1.8s linear infinite; }
  @keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="text on" id="text">加载中…</div>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var text = document.getElementById('text');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var on = text.classList.toggle('on');
    btn.textContent = on ? '停止' : '开始流光';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'gear-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '齿轮旋转加载',
    titleEn: 'Gear Loader',
    description: '大齿轮顺时针转、小齿轮逆时针转互相啮合，点击可开始或停止。',
    demoComponent: GearLoader,
    promptZh:
      '大齿轮（8 齿）以 2 秒/圈 linear 顺时针旋转，小齿轮（6 齿）以 1.33 秒/圈 linear 逆时针旋转，齿数比 8:6 对应转速比，视觉上互相啮合；点击“停止”后两个齿轮同时停下。',
    promptEn:
      'The large 8-tooth gear rotates clockwise at 2s per turn (linear) while the small 6-tooth gear rotates counter-clockwise at 1.33s per turn, the 8:6 tooth ratio matching the speed ratio so they appear meshed; clicking "Stop" halts both.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .cw { animation: spin 2s linear infinite; transform-origin: center; transform-box: fill-box; }
  .ccw { animation: spin-rev 1.33s linear infinite; transform-origin: center; transform-box: fill-box; }
  .cw.paused, .ccw.paused { animation-play-state: paused; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes spin-rev { to { transform: rotate(-360deg); } }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 8px 20px; font: 600 14px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <div class="wrap">
    <svg width="120" height="90" viewBox="0 0 120 90">
      <g class="cw" id="big" fill="#0ea5e9">
        <circle cx="38" cy="45" r="20"></circle>
        <rect x="33" y="18" width="10" height="12" rx="2"></rect>
        <rect x="33" y="18" width="10" height="12" rx="2" transform="rotate(45 38 45)"></rect>
        <rect x="33" y="18" width="10" height="12" rx="2" transform="rotate(90 38 45)"></rect>
        <rect x="33" y="18" width="10" height="12" rx="2" transform="rotate(135 38 45)"></rect>
        <rect x="33" y="18" width="10" height="12" rx="2" transform="rotate(180 38 45)"></rect>
        <rect x="33" y="18" width="10" height="12" rx="2" transform="rotate(225 38 45)"></rect>
        <rect x="33" y="18" width="10" height="12" rx="2" transform="rotate(270 38 45)"></rect>
        <rect x="33" y="18" width="10" height="12" rx="2" transform="rotate(315 38 45)"></rect>
        <circle cx="38" cy="45" r="8" fill="#fff"></circle>
      </g>
      <g class="ccw" id="small" fill="#f59e0b">
        <circle cx="82" cy="45" r="14"></circle>
        <rect x="78" y="26" width="8" height="9" rx="2"></rect>
        <rect x="78" y="26" width="8" height="9" rx="2" transform="rotate(60 82 45)"></rect>
        <rect x="78" y="26" width="8" height="9" rx="2" transform="rotate(120 82 45)"></rect>
        <rect x="78" y="26" width="8" height="9" rx="2" transform="rotate(180 82 45)"></rect>
        <rect x="78" y="26" width="8" height="9" rx="2" transform="rotate(240 82 45)"></rect>
        <rect x="78" y="26" width="8" height="9" rx="2" transform="rotate(300 82 45)"></rect>
        <circle cx="82" cy="45" r="5" fill="#fff"></circle>
      </g>
    </svg>
    <button class="btn" id="btn" type="button">停止</button>
  </div>
<script>
  var big = document.getElementById('big');
  var small = document.getElementById('small');
  var btn = document.getElementById('btn');
  btn.addEventListener('click', function () {
    var paused = big.classList.toggle('paused');
    small.classList.toggle('paused', paused);
    btn.textContent = paused ? '开始转动' : '停止';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
