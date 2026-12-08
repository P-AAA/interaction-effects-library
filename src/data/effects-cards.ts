import CardStack from '../demos/cards/CardStack';
import TiltCard from '../demos/cards/TiltCard';
import CardDetailDrawer from '../demos/cards/CardDetailDrawer';
import FlipCard from '../demos/cards/FlipCard';
import GlassCard from '../demos/cards/GlassCard';
import ExpandableCard from '../demos/cards/ExpandableCard';
import SpotlightCard from '../demos/cards/SpotlightCard';
import AccordionCard from '../demos/cards/AccordionCard';
import SwipeCard from '../demos/cards/SwipeCard';
import LiquidMagnifier from '../demos/cards/LiquidMagnifier';
import ShimmerCard from '../demos/cards/ShimmerCard';
import DragSortCards from '../demos/cards/DragSortCards';
import PressableCard from '../demos/cards/PressableCard';
import HoverLiftCard from '../demos/cards/HoverLiftCard';
import ImageZoomCard from '../demos/cards/ImageZoomCard';
import PricingToggleCard from '../demos/cards/PricingToggleCard';
import ProfileCard from '../demos/cards/ProfileCard';
import HorizontalScrollCards from '../demos/cards/HorizontalScrollCards';
import CardCarousel from '../demos/cards/CardCarousel';
import CardZoomPreview from '../demos/cards/CardZoomPreview';
import CardShadowDeep from '../demos/cards/CardShadowDeep';
import CardBorderGlow from '../demos/cards/CardBorderGlow';
import CardContentExpand from '../demos/cards/CardContentExpand';
import CardSkeleton from '../demos/cards/CardSkeleton';
import CardFavoriteToggle from '../demos/cards/CardFavoriteToggle';
import CardRipple from '../demos/cards/CardRipple';
import CardWobble from '../demos/cards/CardWobble';
import CardGradientShift from '../demos/cards/CardGradientShift';
import CardBorderDraw from '../demos/cards/CardBorderDraw';
import CardMagnetic from '../demos/cards/CardMagnetic';
import CardParallax from '../demos/cards/CardParallax';
import CardSwap from '../demos/cards/CardSwap';
import CardShake from '../demos/cards/CardShake';
import CardConfetti from '../demos/cards/CardConfetti';
import CardSparkle from '../demos/cards/CardSparkle';
import CardMorph from '../demos/cards/CardMorph';
import CardFold from '../demos/cards/CardFold';
import CardFan from '../demos/cards/CardFan';
import CardDismiss from '../demos/cards/CardDismiss';
import CardToss from '../demos/cards/CardToss';
import CardElastic from '../demos/cards/CardElastic';
import CardSqueeze from '../demos/cards/CardSqueeze';
import CardShuffle from '../demos/cards/CardShuffle';
import CardPopIn from '../demos/cards/CardPopIn';
import CardGridExpand from '../demos/cards/CardGridExpand';
import CardCornerFold from '../demos/cards/CardCornerFold';
import CardImageReveal from '../demos/cards/CardImageReveal';
import CardSpin from '../demos/cards/CardSpin';
import CardBounce from '../demos/cards/CardBounce';
import CardAvatarStack from '../demos/cards/CardAvatarStack';
import type { Effect } from '../types';

/**
 * 效果数据：卡片与容器（50 条）
 * 字段与 src/data/effects.ts 完全一致，每条含全部 11 个字段
 */
export const effectsCards: Effect[] = [
  {
    id: 'card-stack',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '卡片堆叠',
    titleEn: 'Card Stack',
    description: '多张卡片层叠成堆，左右拖走顶卡后它飞出并回到队尾，下方卡片依次上浮补位。',
    demoComponent: CardStack,
    promptZh:
      '卡片堆叠：顶卡可水平拖动，拖动距离超过 90px 时松手，顶卡在 220ms 内沿拖动方向飞出（x ±420px、旋转 ±18°、透明度降为 0），随后回到队尾；其余卡片每张上浮 10px、放大 0.03 补位，补位动画用 spring(stiffness:300, damping:25)。',
    promptEn:
      'Card stack: the top card can be dragged horizontally. On release past 90px, it flies out within 220ms in the drag direction (x ±420px, rotate ±18°, opacity to 0), then moves to the back of the deck; the remaining cards rise 10px and scale up 0.03 each to fill the gap, animated with spring(stiffness:300, damping:25).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stack { position: relative; width: 240px; height: 176px; }
  .card { position: absolute; inset: 0; border-radius: 16px; background: #fff; border: 1px solid #e5e5e5; box-shadow: 0 8px 20px rgba(0,0,0,.12); padding: 16px; transition: transform .3s ease, opacity .22s ease; }
  .card.top { cursor: grab; }
  .card.fly-left { transform: translateX(-420px) rotate(-18deg) !important; opacity: 0; }
  .card.fly-right { transform: translateX(420px) rotate(18deg) !important; opacity: 0; }
  .tag { display: inline-block; border-radius: 999px; background: #f59e0b; color: #fff; font-size: 11px; padding: 2px 8px; }
  .btns { margin-top: 16px; display: flex; gap: 8px; }
  button { border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 6px 14px; font-size: 12px; cursor: pointer; }
</style>
</head>
<body>
  <div>
    <div class="stack" id="stack">
      <div class="card" style="transform: translateY(-20px) scale(.89)"><span class="tag">运动</span><p>城市骑行</p></div>
      <div class="card" style="transform: translateY(-10px) scale(.92)"><span class="tag">旅行</span><p>山间民宿</p></div>
      <div class="card top" id="top"><span class="tag">饮品</span><p>晨光咖啡</p><p style="font-size:12px;color:#737373">点下方按钮划走我</p></div>
    </div>
    <div class="btns">
      <button type="button" onclick="fly(-1)">← 向左划走</button>
      <button type="button" onclick="fly(1)">向右划走 →</button>
    </div>
  </div>
<script>
  function fly(dir) {
    var stack = document.getElementById('stack');
    var top = document.getElementById('top');
    top.classList.add(dir > 0 ? 'fly-right' : 'fly-left');
    setTimeout(function () {
      top.style.transition = 'none';
      top.classList.remove('fly-left', 'fly-right');
      stack.insertBefore(top, stack.firstChild);
      var cards = stack.querySelectorAll('.card');
      cards.forEach(function (c, i) {
        var depth = cards.length - 1 - i;
        c.style.transform = depth === 0 ? '' : 'translateY(' + (-depth * 10) + 'px) scale(' + (0.95 - depth * 0.03) + ')';
      });
      top.id = '';
      cards[cards.length - 1].id = 'top';
      void top.offsetWidth;
      top.style.transition = '';
    }, 230);
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tilt-card',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '3D 倾斜卡片',
    titleEn: 'Tilt Card',
    description: '鼠标在卡片上移动时卡片跟随光标做 3D 倾斜，一道高光同步移到光标处，移出后弹簧回正。',
    demoComponent: TiltCard,
    promptZh:
      '鼠标在卡片上移动时，卡片绕 X 轴倾斜 ±10°、绕 Y 轴倾斜 ±12°，倾斜角度由光标在卡片内的相对位置线性映射；同时在光标处渲染一道 180px 半径的白色径向高光；鼠标移出后用 spring(stiffness:200, damping:20) 在约 400ms 内回正到 0°。',
    promptEn:
      'On mouse move over the card, tilt it around the X axis by ±10° and the Y axis by ±12°, with the angles linearly mapped from the cursor position inside the card; render a 180px-radius white radial highlight at the cursor; on mouse leave, spring back to 0° with spring(stiffness:200, damping:20) in about 400ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; perspective: 800px; }
  .card { position: relative; width: 256px; height: 176px; border-radius: 16px; overflow: hidden; padding: 20px; color: #fff; background: linear-gradient(135deg, #6366f1, #38bdf8); box-shadow: 0 20px 40px rgba(0,0,0,.25); transition: transform .18s ease-out; transform-style: preserve-3d; }
  .glow { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(180px circle at 50% 50%, rgba(255,255,255,.45), transparent 70%); }
</style>
</head>
<body>
  <div class="card" id="card">
    <div class="glow" id="glow"></div>
    <p style="font-size:12px;letter-spacing:2px;opacity:.8">PREMIUM CARD</p>
    <p style="margin-top:32px;font-size:20px;font-weight:700">5284 •••• •••• 0917</p>
    <p style="margin-top:24px;font-size:12px">持卡人 FENG　　12/28</p>
  </div>
<script>
  var card = document.getElementById('card');
  var glow = document.getElementById('glow');
  card.addEventListener('mousemove', function (e) {
    var r = card.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width;
    var py = (e.clientY - r.top) / r.height;
    var rx = (0.5 - py) * 20;
    var ry = (px - 0.5) * 24;
    card.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    glow.style.background = 'radial-gradient(180px circle at ' + (px * 100) + '% ' + (py * 100) + '%, rgba(255,255,255,.45), transparent 70%)';
  });
  card.addEventListener('mouseleave', function () {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    glow.style.background = 'radial-gradient(180px circle at 50% 50%, rgba(255,255,255,.45), transparent 70%)';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-detail-drawer',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '卡片详情抽屉',
    titleEn: 'Card Detail Drawer',
    description: '点击任意卡片，详情面板从右侧滑入展示完整信息，点遮罩或关闭按钮滑出收起。',
    demoComponent: CardDetailDrawer,
    promptZh:
      '点击卡片时，详情抽屉从容器右侧滑入：位移从 x 100% 到 0，时长 0.35s，缓动 cubic-bezier(.32,.72,0,1)，同时黑色遮罩在 0.25s 内淡入到 30% 不透明度；点击遮罩或 ✕ 按钮时抽屉反向滑出、遮罩淡出。',
    promptEn:
      'On card tap, a detail drawer slides in from the right of the container: translateX from 100% to 0 over 0.35s with cubic-bezier(.32,.72,0,1), while a black scrim fades in to 30% opacity over 0.25s; tapping the scrim or the ✕ button slides the drawer back out and fades the scrim away.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 420px; height: 220px; overflow: hidden; border-radius: 12px; background: #fafafa; padding: 16px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .mini { border: 1px solid #e5e5e5; background: #fff; border-radius: 16px; padding: 16px; text-align: left; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.06); transition: transform .2s ease, box-shadow .2s ease; }
  .mini:hover { transform: translateY(-4px); box-shadow: 0 8px 16px rgba(0,0,0,.1); }
  .mask { position: absolute; inset: 0; background: rgba(0,0,0,.3); opacity: 0; pointer-events: none; transition: opacity .25s ease; }
  .mask.open { opacity: 1; pointer-events: auto; }
  .drawer { position: absolute; top: 0; right: 0; width: 240px; height: 100%; background: #fff; padding: 20px; box-shadow: -8px 0 24px rgba(0,0,0,.2); transform: translateX(100%); transition: transform .35s cubic-bezier(.32,.72,0,1); }
  .drawer.open { transform: translateX(0); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="grid">
      <button class="mini" type="button" onclick="openDrawer('云端相册', '支持原图备份、智能分类与共享相册，空间 2TB，每月 ¥18。')">▣ 云端相册</button>
      <button class="mini" type="button" onclick="openDrawer('待办清单', '按日期、标签分组，支持重复提醒与团队协作，免费版已够日常使用。')">✓ 待办清单</button>
      <button class="mini" type="button" onclick="openDrawer('读书笔记', '支持 Markdown、划线摘录与全文搜索，导出 PDF 一键完成。')">✎ 读书笔记</button>
    </div>
    <div class="mask" id="mask" onclick="closeDrawer()"></div>
    <div class="drawer" id="drawer">
      <button type="button" onclick="closeDrawer()" style="float:right;border:0;background:none;font-size:18px;cursor:pointer">✕</button>
      <h3 id="dTitle" style="margin:8px 0">标题</h3>
      <p id="dBody" style="font-size:12px;line-height:1.7;color:#737373">内容</p>
    </div>
  </div>
<script>
  function openDrawer(t, b) {
    document.getElementById('dTitle').textContent = t;
    document.getElementById('dBody').textContent = b;
    document.getElementById('drawer').classList.add('open');
    document.getElementById('mask').classList.add('open');
  }
  function closeDrawer() {
    document.getElementById('drawer').classList.remove('open');
    document.getElementById('mask').classList.remove('open');
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flip-card',
    componentCategory: '卡片与容器',
    interactionType: '形变/变形',
    titleZh: '翻转卡片',
    titleEn: 'Flip Card',
    description: '点击卡片后整卡绕 Y 轴翻转 180°，正面与背面用 backface 隐藏切换，再点翻回。',
    demoComponent: FlipCard,
    promptZh:
      '点击卡片时，整卡绕 Y 轴从 0° 翻转到 180°，时长 0.6s，缓动 cubic-bezier(.4,0,.2,1)；正反两面设置 backface-visibility:hidden，背面预先 rotateY(180deg)，翻转过 90° 后背面自然显现；再次点击翻回 0°。',
    promptEn:
      'On tap, the whole card rotates around the Y axis from 0° to 180° over 0.6s with cubic-bezier(.4,0,.2,1); both faces use backface-visibility:hidden and the back face is pre-rotated 180°, so it appears naturally past 90°; tapping again flips it back to 0°.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; perspective: 900px; }
  .flip { width: 256px; height: 176px; position: relative; transform-style: preserve-3d; transition: transform .6s cubic-bezier(.4,0,.2,1); cursor: pointer; }
  .flip.flipped { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; border-radius: 16px; padding: 20px; backface-visibility: hidden; box-shadow: 0 12px 28px rgba(0,0,0,.15); }
  .front { background: #171717; color: #fff; }
  .back { background: #fff; border: 1px solid #e5e5e5; transform: rotateY(180deg); }
</style>
</head>
<body>
  <div class="flip" id="flip" onclick="this.classList.toggle('flipped')">
    <div class="face front"><p style="font-size:24px">✦</p><p style="font-size:18px;font-weight:700;margin-top:48px">今日推荐</p><p style="font-size:12px;opacity:.7">点击翻到背面看详情</p></div>
    <div class="face back"><p style="font-weight:600">背面详情</p><p style="font-size:12px;line-height:1.7;color:#737373">每天一篇精选内容，涵盖设计、效率与灵感，阅读约 3 分钟。</p><p style="font-size:12px;color:#0284c7">再次点击翻回 →</p></div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'glass-card',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '玻璃拟态卡片',
    titleEn: 'Glass Card',
    description: '半透明毛玻璃卡片悬于彩色光斑之上，悬停时上浮 6px 并放大 1.03，边框泛白光。',
    demoComponent: GlassCard,
    promptZh:
      '卡片使用 backdrop-filter: blur(16px)、背景 rgba(255,255,255,.2)、1px 半透明白色边框，置于紫到蓝的渐变光斑背景上；鼠标悬停时卡片上浮 6px、放大到 1.03，动画用 spring(stiffness:260, damping:20)，边框不透明度同步提升。',
    promptEn:
      'The card uses backdrop-filter: blur(16px), a rgba(255,255,255,.2) background and a 1px translucent white border, floating over a violet-to-blue gradient glow background; on hover it rises 6px and scales to 1.03 with spring(stiffness:260, damping:20), while the border opacity increases.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: linear-gradient(135deg, #8b5cf6, #d946ef, #38bdf8); font-family: system-ui; }
  .blob { position: absolute; border-radius: 50%; filter: blur(32px); }
  .card { position: relative; width: 256px; border-radius: 24px; border: 1px solid rgba(255,255,255,.5); background: rgba(255,255,255,.2); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); padding: 20px; color: #fff; box-shadow: 0 20px 40px rgba(0,0,0,.2); transition: transform .3s cubic-bezier(.34,1.56,.64,1), border-color .3s ease; }
  .card:hover { transform: translateY(-6px) scale(1.03); border-color: rgba(255,255,255,.9); }
  .chip { display: inline-block; background: rgba(255,255,255,.25); border-radius: 999px; padding: 4px 12px; font-size: 11px; }
</style>
</head>
<body>
  <div class="blob" style="left:20%;top:15%;width:120px;height:120px;background:rgba(255,255,255,.3)"></div>
  <div class="blob" style="right:18%;bottom:12%;width:140px;height:140px;background:rgba(125,211,252,.5)"></div>
  <div class="card">
    <p style="font-size:12px;letter-spacing:2px;opacity:.8">GLASSMORPHISM</p>
    <p style="font-size:18px;font-weight:700;margin-top:12px">玻璃拟态卡片</p>
    <p style="font-size:12px;line-height:1.7;opacity:.85">毛玻璃背景 + 半透明边框，悬停时上浮 6px 并放大 1.03。</p>
    <p style="margin-top:16px"><span class="chip">模糊 16px</span> <span class="chip">透明度 20%</span></p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'expandable-card',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '展开卡片',
    titleEn: 'Expandable Card',
    description: '点击卡片后隐藏内容区在 0.3s 内向下展开，箭头同步旋转 180°，再点收起。',
    demoComponent: ExpandableCard,
    promptZh:
      '点击卡片时，隐藏内容区从 height 0、透明度 0 展开到 height auto、透明度 1，时长 0.3s，缓动 easeInOut；顶部的 ⌄ 箭头在 0.25s 内旋转 180°；再次点击时反向收起，内容区高度与透明度同步回到 0。',
    promptEn:
      'On tap, the hidden content area expands from height 0 and opacity 0 to height auto and opacity 1 over 0.3s with easeInOut; the ⌄ arrow at the top rotates 180° within 0.25s; tapping again collapses it back, with height and opacity returning to 0.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 288px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.1); cursor: pointer; }
  .head { display: flex; justify-content: space-between; align-items: flex-start; }
  .arrow { font-size: 18px; color: #a3a3a3; transition: transform .25s ease; }
  .card.open .arrow { transform: rotate(180deg); }
  .more { max-height: 0; overflow: hidden; opacity: 0; transition: max-height .3s ease-in-out, opacity .3s ease-in-out; }
  .card.open .more { max-height: 220px; opacity: 1; }
  .more ul { margin: 16px 0 0; padding: 0; list-style: none; font-size: 12px; line-height: 2; color: #525252; }
  .cta { margin-top: 16px; background: #171717; color: #fff; border-radius: 12px; padding: 8px; text-align: center; font-size: 12px; font-weight: 600; }
</style>
</head>
<body>
  <div class="card" id="card" onclick="this.classList.toggle('open')">
    <div class="head">
      <div><p style="font-weight:600;margin:0">设计周刊 · 第 42 期</p><p style="font-size:12px;color:#737373;margin:4px 0 0">本周 12 篇精选 · 阅读约 8 分钟</p></div>
      <span class="arrow">⌄</span>
    </div>
    <div class="more">
      <ul>
        <li>⌘ 2026 界面趋势：柔和 3D 与大字排版</li>
        <li>♪ 字体排印：可变字体的实战用法</li>
        <li>✦ 微交互清单：让产品“活”起来的 20 招</li>
      </ul>
      <div class="cta">开始阅读</div>
    </div>
    <p style="text-align:center;font-size:11px;color:#a3a3a3;margin:12px 0 0">点击展开更多内容</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spotlight-card',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '聚光灯卡片',
    titleEn: 'Spotlight Card',
    description: '深色卡片上鼠标移到哪里，一束 220px 的聚光就跟到哪里照亮该区域，移出后淡出。',
    demoComponent: SpotlightCard,
    promptZh:
      '鼠标在卡片上移动时，在光标处渲染一道半径 220px 的径向聚光（中心 rgba(56,189,248,.25)，边缘透明），聚光位置实时跟随光标；鼠标移出卡片后，聚光在 200ms 内淡出到透明度 0。',
    promptEn:
      'On mouse move over the card, render a 220px-radius radial spotlight at the cursor (center rgba(56,189,248,.25), fading to transparent at the edge) that follows the cursor in real time; on mouse leave, the spotlight fades to opacity 0 within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 288px; border-radius: 16px; border: 1px solid #262626; background: #171717; color: #fff; padding: 20px; overflow: hidden; }
  .spot { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .2s ease; background: radial-gradient(220px circle at 50% 50%, rgba(56,189,248,.25), transparent 70%); }
  .card:hover .spot { opacity: 1; }
  .chip { display: inline-block; border: 1px solid #404040; border-radius: 999px; padding: 4px 12px; font-size: 11px; }
</style>
</head>
<body>
  <div class="card" id="card">
    <div class="spot" id="spot"></div>
    <p style="position:relative;font-size:14px;font-weight:600;margin:0">聚光灯卡片</p>
    <p style="position:relative;font-size:12px;line-height:1.7;color:#a3a3a3">鼠标移到卡片上，聚光跟随光标移动，照亮经过的区域；移出后 200ms 淡出。</p>
    <p style="position:relative;margin-top:16px"><span class="chip">悬停</span> <span class="chip">跟随</span> <span class="chip">半径 220px</span></p>
  </div>
<script>
  var card = document.getElementById('card');
  var spot = document.getElementById('spot');
  card.addEventListener('mousemove', function (e) {
    var r = card.getBoundingClientRect();
    var x = e.clientX - r.left;
    var y = e.clientY - r.top;
    spot.style.background = 'radial-gradient(220px circle at ' + x + 'px ' + y + 'px, rgba(56,189,248,.25), transparent 70%)';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'accordion-card',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '手风琴卡片',
    titleEn: 'Accordion Card',
    description: '三个分区的卡片组，点击标题展开该区内容、其余分区同步收起，同一时间只开一个。',
    demoComponent: AccordionCard,
    promptZh:
      '点击任一分区标题，该分区内容在 0.28s 内从 height 0、透明度 0 展开到 height auto、透明度 1（缓动 easeInOut），标题旁的 ⌄ 箭头在 0.25s 内旋转 180°；同时其他已展开的分区反向收起，全程同一时间只展开一个分区。',
    promptEn:
      'On tapping a section header, its content expands from height 0 and opacity 0 to height auto and opacity 1 over 0.28s with easeInOut, and the ⌄ arrow beside the title rotates 180° within 0.25s; any other open section collapses at the same time, so only one section is open at any moment.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .acc { width: 288px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 8px 20px rgba(0,0,0,.08); overflow: hidden; }
  .sec + .sec { border-top: 1px solid #e5e5e5; }
  .head { width: 100%; display: flex; justify-content: space-between; align-items: center; border: 0; background: none; padding: 16px 20px; font-size: 14px; font-weight: 600; cursor: pointer; text-align: left; }
  .arrow { color: #a3a3a3; transition: transform .25s ease; }
  .sec.open .arrow { transform: rotate(180deg); }
  .body { max-height: 0; overflow: hidden; opacity: 0; transition: max-height .28s ease-in-out, opacity .28s ease-in-out; }
  .sec.open .body { max-height: 120px; opacity: 1; }
  .body p { margin: 0; padding: 0 20px 16px; font-size: 12px; line-height: 1.7; color: #737373; }
</style>
</head>
<body>
  <div class="acc">
    <div class="sec open">
      <button class="head" type="button" onclick="toggle(this)">外观与材质 <span class="arrow">⌄</span></button>
      <div class="body"><p>铝合金边框 + 磨砂玻璃背板，重量 186g，支持 IP68 防尘防水。</p></div>
    </div>
    <div class="sec">
      <button class="head" type="button" onclick="toggle(this)">性能与续航 <span class="arrow">⌄</span></button>
      <div class="body"><p>新一代芯片，日常使用续航约 26 小时，快充 30 分钟可达 60%。</p></div>
    </div>
    <div class="sec">
      <button class="head" type="button" onclick="toggle(this)">价格与保修 <span class="arrow">⌄</span></button>
      <div class="body"><p>售价 ¥4,299 起，享一年保修与 7 天无理由退换。</p></div>
    </div>
  </div>
<script>
  function toggle(btn) {
    var sec = btn.parentElement;
    var wasOpen = sec.classList.contains('open');
    document.querySelectorAll('.sec').forEach(function (s) { s.classList.remove('open'); });
    if (!wasOpen) sec.classList.add('open');
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-card',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动卡片',
    titleEn: 'Swipe Card',
    description: '左右拖动超过 60px 或点按钮，当前卡片沿滑动方向滑出，新卡从另一侧滑入。',
    demoComponent: SwipeCard,
    promptZh:
      '左右拖动卡片：拖动距离超过 60px 松手即切换，否则弹簧弹回原位；切换时旧卡在 0.3s 内沿滑动方向滑出（x ±260px、透明度降到 0.6），新卡从反方向滑入到 x 0、透明度 1，缓动 easeOut；点“上一张/下一张”按钮同样触发，首尾循环。',
    promptEn:
      'Drag the card left or right: releasing past 60px switches cards, otherwise it springs back; on switch, the old card slides out over 0.3s in the swipe direction (x ±260px, opacity to 0.6) while the new card slides in from the opposite side to x 0 and opacity 1 with easeOut; the prev/next buttons trigger the same transition, wrapping around at both ends.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 256px; height: 176px; overflow: hidden; border-radius: 16px; }
  .page { position: absolute; inset: 0; padding: 20px; color: #fff; border-radius: 16px; transition: transform .3s ease-out, opacity .3s ease-out; }
  .page.out-left { transform: translateX(-260px); opacity: .6; }
  .page.out-right { transform: translateX(260px); opacity: .6; }
  .row { margin-top: 12px; display: flex; gap: 12px; align-items: center; justify-content: center; font-size: 12px; }
  .row button { border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
</style>
</head>
<body>
  <div>
    <div class="stage" id="stage">
      <div class="page" data-i="0" style="background:linear-gradient(135deg,#38bdf8,#2563eb)"><p style="font-size:18px;font-weight:700;margin:0">海岛度假</p><p style="font-size:12px;opacity:.8">白沙滩 · 浮潜 · 日落帆船</p></div>
      <div class="page" data-i="1" style="background:linear-gradient(135deg,#94a3b8,#334155);display:none"><p style="font-size:18px;font-weight:700;margin:0">雪山徒步</p><p style="font-size:12px;opacity:.8">海拔 4200m · 三日穿越</p></div>
      <div class="page" data-i="2" style="background:linear-gradient(135deg,#fbbf24,#f43f5e);display:none"><p style="font-size:18px;font-weight:700;margin:0">城市漫步</p><p style="font-size:12px;opacity:.8">老街区 · 咖啡馆 · 夜市</p></div>
    </div>
    <div class="row">
      <button type="button" onclick="go(-1)">‹ 上一张</button>
      <span id="idx">1 / 3</span>
      <button type="button" onclick="go(1)">下一张 ›</button>
    </div>
  </div>
<script>
  var pages = document.querySelectorAll('.page');
  var cur = 0;
  function go(d) {
    var next = (cur + d + pages.length) % pages.length;
    var oldPage = pages[cur];
    var newPage = pages[next];
    newPage.style.display = '';
    newPage.style.transition = 'none';
    newPage.style.transform = d >= 0 ? 'translateX(260px)' : 'translateX(-260px)';
    newPage.style.opacity = '.6';
    void newPage.offsetWidth;
    newPage.style.transition = '';
    newPage.style.transform = '';
    newPage.style.opacity = '1';
    oldPage.classList.add(d >= 0 ? 'out-left' : 'out-right');
    setTimeout(function () {
      oldPage.style.display = 'none';
      oldPage.classList.remove('out-left', 'out-right');
      oldPage.style.transform = '';
      oldPage.style.opacity = '';
    }, 300);
    cur = next;
    document.getElementById('idx').textContent = (cur + 1) + ' / ' + pages.length;
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'liquid-magnifier',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '液态放大镜',
    titleEn: 'Liquid Magnifier',
    description: '鼠标移到卡片上出现直径 112px 的圆形透镜，跟随光标把经过的文字和色块放大 2 倍。',
    demoComponent: LiquidMagnifier,
    promptZh:
      '鼠标进入卡片时，在光标处出现一个直径 112px 的圆形透镜（2px 白色描边 + 阴影），透镜中心实时跟随光标；透镜内渲染同一内容的 2 倍放大副本，副本按 scale(2) 缩放并反向偏移，使光标下的点始终落在透镜中心；鼠标移出卡片后透镜立即消失。',
    promptEn:
      'On mouse enter, a 112px-diameter circular lens appears at the cursor (2px white ring plus shadow) and follows the cursor in real time; inside the lens, the same content is rendered at 2x scale with an inverse offset so the point under the cursor always stays at the lens center; on mouse leave the lens disappears immediately.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 288px; height: 192px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 8px 20px rgba(0,0,0,.1); overflow: hidden; cursor: none; }
  .content { padding: 16px; }
  .sw { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-top: 8px; }
  .sw span { height: 24px; border-radius: 4px; }
  .lens { position: absolute; width: 112px; height: 112px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 8px 20px rgba(0,0,0,.25); overflow: hidden; pointer-events: none; transform: translate(-50%, -50%); display: none; background: #fff; }
  .lens .zoom { position: absolute; width: 288px; height: 192px; transform: scale(2); transform-origin: 0 0; }
</style>
</head>
<body>
  <div class="card" id="card">
    <div class="content">
      <p style="font-size:14px;font-weight:700;margin:0">液态放大镜</p>
      <p style="font-size:11px;line-height:1.6;color:#737373">把鼠标移到卡片上，圆形透镜会跟随光标，把经过的文字和色块放大 2 倍。</p>
      <div class="sw"><span style="background:#f87171"></span><span style="background:#fbbf24"></span><span style="background:#34d399"></span><span style="background:#60a5fa"></span><span style="background:#a78bfa"></span><span style="background:#f472b6"></span></div>
      <p style="font-size:11px;color:#a3a3a3">Aa 字体 12px → 放大后 24px</p>
    </div>
    <div class="lens" id="lens">
      <div class="zoom" id="zoom">
        <div class="content">
          <p style="font-size:14px;font-weight:700;margin:0">液态放大镜</p>
          <p style="font-size:11px;line-height:1.6;color:#737373">把鼠标移到卡片上，圆形透镜会跟随光标，把经过的文字和色块放大 2 倍。</p>
          <div class="sw"><span style="background:#f87171"></span><span style="background:#fbbf24"></span><span style="background:#34d399"></span><span style="background:#60a5fa"></span><span style="background:#a78bfa"></span><span style="background:#f472b6"></span></div>
          <p style="font-size:11px;color:#a3a3a3">Aa 字体 12px → 放大后 24px</p>
        </div>
      </div>
    </div>
  </div>
<script>
  var card = document.getElementById('card');
  var lens = document.getElementById('lens');
  var zoom = document.getElementById('zoom');
  card.addEventListener('mousemove', function (e) {
    var r = card.getBoundingClientRect();
    var x = e.clientX - r.left;
    var y = e.clientY - r.top;
    lens.style.display = 'block';
    lens.style.left = x + 'px';
    lens.style.top = y + 'px';
    zoom.style.left = (56 - x * 2) + 'px';
    zoom.style.top = (56 - y * 2) + 'px';
  });
  card.addEventListener('mouseleave', function () { lens.style.display = 'none'; });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'shimmer-card',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '流光卡片',
    titleEn: 'Shimmer Card',
    description: '深色卡片上每次鼠标进入，一道 96px 宽的斜向流光在 0.9s 内从左向右扫过表面。',
    demoComponent: ShimmerCard,
    promptZh:
      '每次鼠标进入卡片，一道 96px 宽、向右倾斜 20° 的白色半透明光带从卡片左侧外（x -120px）出发，在 0.9s 内匀速扫到右侧外（x 320px），缓动 easeInOut；同时卡片上浮 4px（spring stiffness:260, damping:20）；鼠标移出不重复触发，下次进入重新扫过。',
    promptEn:
      'On every mouse enter, a 96px-wide white translucent light band skewed 20° starts outside the left edge (x -120px) and sweeps to outside the right edge (x 320px) over 0.9s with easeInOut; the card also rises 4px (spring stiffness:260, damping:20); leaving does not retrigger it — the next enter sweeps again.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border-radius: 16px; background: #171717; color: #fff; padding: 20px; overflow: hidden; box-shadow: 0 12px 28px rgba(0,0,0,.2); transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  .card:hover { transform: translateY(-4px); }
  .shine { position: absolute; top: 0; bottom: 0; left: 0; width: 96px; transform: skewX(-20deg) translateX(-160px); background: linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); pointer-events: none; }
  .card:hover .shine { animation: sweep .9s ease-in-out; }
  @keyframes sweep { from { transform: skewX(-20deg) translateX(-160px); } to { transform: skewX(-20deg) translateX(380px); } }
</style>
</head>
<body>
  <div class="card">
    <div class="shine"></div>
    <p style="font-size:12px;letter-spacing:2px;opacity:.6;margin:0">SHIMMER</p>
    <p style="font-size:18px;font-weight:700;margin:12px 0 0">流光卡片</p>
    <p style="font-size:12px;line-height:1.7;opacity:.7">鼠标悬停时，一道流光在 0.9s 内从左向右扫过卡片表面。</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-sort-cards',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽排序卡片',
    titleEn: 'Drag Sort Cards',
    description: '按住卡片上下拖动，被拖卡片放大 1.04 浮起，其余卡片平滑让位，松手落位完成换位。',
    demoComponent: DragSortCards,
    promptZh:
      '按住卡片上下拖动：被拖卡片放大到 1.04 并带 12px 阴影浮起，其余卡片在 0.2s 内平滑让位腾出空隙；松手时卡片落入新位置并恢复 1.0，列表顺序实时更新到底部文字中。',
    promptEn:
      'Press and drag a card vertically: the dragged card scales to 1.04 and lifts with a 12px shadow, while the other cards smoothly make room within 0.2s; on release it drops into its new slot and returns to scale 1.0, and the order text below updates live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .list { width: 256px; display: flex; flex-direction: column; gap: 8px; }
  .item { display: flex; align-items: center; gap: 12px; border: 1px solid #e5e5e5; background: #fff; border-radius: 12px; padding: 12px 16px; box-shadow: 0 2px 6px rgba(0,0,0,.06); cursor: grab; font-size: 14px; font-weight: 500; transition: transform .2s ease, box-shadow .2s ease; }
  .item.dragging { transform: scale(1.04); box-shadow: 0 12px 24px rgba(0,0,0,.15); opacity: .9; }
  .dot { width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0; }
  .grip { margin-left: auto; color: #d4d4d4; }
  #order { font-size: 12px; color: #737373; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="list" id="list">
      <div class="item" draggable="true"><span class="dot" style="background:#fb7185"></span>设计规范<span class="grip">⋮⋮</span></div>
      <div class="item" draggable="true"><span class="dot" style="background:#fbbf24"></span>组件库<span class="grip">⋮⋮</span></div>
      <div class="item" draggable="true"><span class="dot" style="background:#34d399"></span>动效案例<span class="grip">⋮⋮</span></div>
      <div class="item" draggable="true"><span class="dot" style="background:#38bdf8"></span>上线清单<span class="grip">⋮⋮</span></div>
    </div>
    <p id="order"></p>
  </div>
<script>
  var list = document.getElementById('list');
  var dragged = null;
  function refreshOrder() {
    var names = [];
    list.querySelectorAll('.item').forEach(function (el) { names.push(el.textContent.replace('⋮⋮', '').trim()); });
    document.getElementById('order').textContent = '当前顺序：' + names.join(' → ');
  }
  list.querySelectorAll('.item').forEach(function (item) {
    item.addEventListener('dragstart', function () { dragged = item; item.classList.add('dragging'); });
    item.addEventListener('dragend', function () { item.classList.remove('dragging'); dragged = null; refreshOrder(); });
    item.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (!dragged || dragged === item) return;
      var r = item.getBoundingClientRect();
      var after = (e.clientY - r.top) > r.height / 2;
      list.insertBefore(dragged, after ? item.nextSibling : item);
    });
  });
  refreshOrder();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pressable-card',
    componentCategory: '卡片与容器',
    interactionType: '按压/点击反馈',
    titleZh: '按压卡片',
    titleEn: 'Pressable Card',
    description: '按下时整卡下沉 4px、缩小到 0.96，底部 8px 实色阴影模拟厚度，松手弹簧回弹。',
    demoComponent: PressableCard,
    promptZh:
      '按下卡片时，整卡在 120ms 内下沉 4px、缩小到 0.96，同时底部 8px 实色阴影保持不动以模拟卡片厚度；松手后用 spring(stiffness:400, damping:18) 回弹到原位并带轻微过冲；每次点击下方计数加 1。',
    promptEn:
      'On press, the whole card sinks 4px and scales to 0.96 within 120ms, while the 8px solid bottom shadow stays put to suggest thickness; on release it springs back with spring(stiffness:400, damping:18) and a slight overshoot; each tap increments the counter below by 1.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; cursor: pointer; user-select: none; box-shadow: 0 8px 0 0 #e5e5e5, 0 16px 24px rgba(0,0,0,.08); transition: transform .12s ease, box-shadow .12s ease; }
  .card:active { transform: translateY(4px) scale(.96); box-shadow: 0 4px 0 0 #e5e5e5, 0 8px 16px rgba(0,0,0,.08); }
  #count { font-size: 12px; color: #737373; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card">
      <p style="font-size:24px;color:#f43f5e;margin:0">♥</p>
      <p style="font-weight:600;margin:8px 0 0">按压卡片</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">按下时整体下沉 4px、缩小到 0.96，松手弹簧回弹；底部 8px 实色阴影模拟厚度。</p>
    </div>
    <p id="count">已按压 0 次</p>
  </div>
<script>
  var n = 0;
  document.getElementById('card').addEventListener('click', function () {
    n += 1;
    document.getElementById('count').textContent = '已按压 ' + n + ' 次';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'hover-lift-card',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '悬停浮起卡片',
    titleEn: 'Hover Lift Card',
    description: '悬停时整卡上浮 10px、放大 1.02，阴影由 8px/8% 加深到 24px/18%，移出后弹簧回落。',
    demoComponent: HoverLiftCard,
    promptZh:
      '鼠标悬停在卡片上时，卡片在 0.25s 内上浮 10px、放大到 1.02，阴影由 0 8px 20px rgba(0,0,0,.08) 加深到 0 24px 40px rgba(0,0,0,.18)；鼠标移出后用 spring(stiffness:300, damping:20) 回落到原位。',
    promptEn:
      'On hover, the card rises 10px and scales to 1.02 within 0.25s, while its shadow deepens from 0 8px 20px rgba(0,0,0,.08) to 0 24px 40px rgba(0,0,0,.18); on mouse leave it settles back with spring(stiffness:300, damping:20).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); transition: transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s ease; cursor: pointer; }
  .card:hover { transform: translateY(-10px) scale(1.02); box-shadow: 0 24px 40px rgba(0,0,0,.18); }
</style>
</head>
<body>
  <div class="card">
    <p style="font-size:24px;color:#0ea5e9;margin:0">✈</p>
    <p style="font-weight:600;margin:8px 0 0">悬停浮起卡片</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">把鼠标放上来，卡片会上浮 10px 并放大 1.02，阴影同步加深；移出后弹簧回落。</p>
    <p style="margin-top:12px"><span style="background:#f0f9ff;color:#0284c7;border-radius:999px;padding:4px 12px;font-size:11px">上浮 10px · 放大 1.02</span></p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'image-zoom-card',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '图片缩放卡片',
    titleEn: 'Image Zoom Card',
    description: '悬停时图片区在 0.45s 内由 1 倍放大到 1.12，卡片上浮 4px，图片被裁剪不溢出。',
    demoComponent: ImageZoomCard,
    promptZh:
      '鼠标悬停在卡片上时，图片区在 0.45s 内由 scale 1 放大到 1.12（缓动 easeOut），同时卡片上浮 4px；图片容器设置 overflow:hidden，放大后超出部分被裁剪；鼠标移出后图片与卡片同步恢复。',
    promptEn:
      'On hover, the image area scales from 1 to 1.12 over 0.45s with easeOut while the card rises 4px; the image container uses overflow:hidden so the zoomed image is clipped; on mouse leave both return to their original state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.08); transition: transform .3s ease-out; cursor: pointer; }
  .card:hover { transform: translateY(-4px); }
  .img { height: 144px; overflow: hidden; background: linear-gradient(135deg, #fbbf24, #f43f5e, #8b5cf6); display: grid; place-items: center; font-size: 48px; color: rgba(255,255,255,.9); transition: transform .45s ease-out; }
  .card:hover .img { transform: scale(1.12); }
</style>
</head>
<body>
  <div class="card">
    <div class="img">☀</div>
    <div style="padding:16px">
      <p style="font-weight:600;margin:0">落日海滩</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">悬停时图片在 0.45s 内放大到 1.12，卡片上浮 4px，超出部分被裁剪。</p>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pricing-toggle-card',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '定价切换卡片',
    titleEn: 'Pricing Toggle Card',
    description: '切换月付/年付时价格数字上下滑动切换，年付显示 8 折价与“省 20%”徽标。',
    demoComponent: PricingToggleCard,
    promptZh:
      '点击“月付/年付”切换按钮时，价格数字在 0.25s 内向上滑出（y 16px → -16px、透明度 1 → 0），新价格由下方淡入；月付 ¥24，年付 ¥19 并显示“年付 8 折 · 省 20%”徽标；切换按钮自身带 0.2s 背景色过渡。',
    promptEn:
      'On tapping the monthly/yearly toggle, the price slides out upward over 0.25s (y 16px to -16px, opacity 1 to 0) and the new price fades in from below; monthly is ¥24, yearly is ¥19 with a “yearly 20% off” badge; the toggle itself transitions its background over 0.2s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .toggle { display: flex; background: #f5f5f5; border: 1px solid #e5e5e5; border-radius: 999px; padding: 4px; margin-bottom: 12px; }
  .toggle button { border: 0; background: none; border-radius: 999px; padding: 6px 16px; font-size: 14px; cursor: pointer; color: #737373; transition: background .2s ease, color .2s ease; }
  .toggle button.on { background: #fff; color: #171717; box-shadow: 0 1px 4px rgba(0,0,0,.1); }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .price { font-size: 36px; font-weight: 700; transition: transform .25s ease-out, opacity .25s ease-out; display: inline-block; }
  .price.out { transform: translateY(-16px); opacity: 0; }
  .badge { color: #059669; font-size: 12px; font-weight: 600; margin-top: 4px; }
</style>
</head>
<body>
  <div>
    <div class="toggle">
      <button type="button" id="mBtn" class="on" onclick="setPlan(false)">月付</button>
      <button type="button" id="yBtn" onclick="setPlan(true)">年付</button>
    </div>
    <div class="card">
      <p style="font-size:14px;font-weight:600;margin:0">专业版</p>
      <p style="margin:8px 0 0"><span class="price" id="price">¥24</span><span style="font-size:12px;color:#a3a3a3"> / 月</span></p>
      <p class="badge" id="badge" style="visibility:hidden">年付 8 折 · 省 20%</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">切换计费周期，价格数字上下滑动切换，年付自动显示折扣价。</p>
    </div>
  </div>
<script>
  function setPlan(yearly) {
    document.getElementById('mBtn').classList.toggle('on', !yearly);
    document.getElementById('yBtn').classList.toggle('on', yearly);
    var price = document.getElementById('price');
    price.classList.add('out');
    setTimeout(function () {
      price.textContent = yearly ? '¥19' : '¥24';
      price.classList.remove('out');
      document.getElementById('badge').style.visibility = yearly ? 'visible' : 'hidden';
    }, 250);
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'profile-card',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '个人资料卡片',
    titleEn: 'Profile Card',
    description: '悬停时卡片上浮 6px、头像放大 1.1 并出现彩色描边，点“关注”切换为“已关注”且关注数 +1。',
    demoComponent: ProfileCard,
    promptZh:
      '鼠标悬停在卡片上时，卡片用 spring(stiffness:300, damping:22) 上浮 6px，头像放大到 1.1 并出现紫色描边；点击“关注”按钮后按钮变为灰色“✓ 已关注”，关注者数由 1280 变为 1281；再次点击恢复。',
    promptEn:
      'On hover, the card rises 6px with spring(stiffness:300, damping:22) and the avatar scales to 1.1 with a violet ring; tapping the Follow button turns it grey “✓ Following” and raises the follower count from 1280 to 1281; tapping again restores it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  .card:hover { transform: translateY(-6px); }
  .avatar { width: 64px; height: 64px; margin: 0 auto; border-radius: 50%; background: linear-gradient(135deg, #8b5cf6, #38bdf8); color: #fff; font-size: 24px; display: grid; place-items: center; box-shadow: 0 0 0 4px #ede9fe; transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  .card:hover .avatar { transform: scale(1.1); }
  .btn { width: 100%; margin-top: 16px; border: 0; border-radius: 999px; padding: 8px; font-size: 14px; font-weight: 600; cursor: pointer; background: #171717; color: #fff; transition: background .2s ease; }
  .btn.on { background: #f5f5f5; color: #525252; }
</style>
</head>
<body>
  <div class="card">
    <div class="avatar">✦</div>
    <p style="font-weight:600;margin:12px 0 0">林晓月</p>
    <p style="font-size:12px;color:#a3a3a3;margin:2px 0 0">产品设计师 · 上海</p>
    <p style="font-size:14px;margin:12px 0 0"><b id="fans">1280</b> <span style="color:#a3a3a3">关注者</span>　<b>96</b> <span style="color:#a3a3a3">作品</span></p>
    <button type="button" class="btn" id="btn" onclick="toggleFollow()">+ 关注</button>
  </div>
<script>
  var following = false;
  function toggleFollow() {
    following = !following;
    document.getElementById('btn').textContent = following ? '✓ 已关注' : '+ 关注';
    document.getElementById('btn').classList.toggle('on', following);
    document.getElementById('fans').textContent = following ? '1281' : '1280';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'horizontal-scroll-cards',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '横向滚动卡片组',
    titleEn: 'Horizontal Scroll Cards',
    description: '横向滚动的卡片组按 scroll-snap 逐张吸附，点左右箭头每次平滑滚动一张卡片宽度。',
    demoComponent: HorizontalScrollCards,
    promptZh:
      '卡片组横向排列在可滚动容器中，容器设置 scroll-snap-type: x mandatory，每张卡 snap-align: start，滚动停止时自动吸附到最近一张卡；点击左右箭头时容器以 behavior:smooth 平滑滚动 176px（正好一张卡片宽度 + 间距）。',
    promptEn:
      'Cards sit in a horizontal scroll container with scroll-snap-type: x mandatory and each card snap-align: start, so scrolling settles on the nearest card; the arrow buttons smoothly scroll the container by 176px (exactly one card width plus gap) with behavior:smooth.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 12px; width: 288px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; padding-bottom: 4px; scrollbar-width: none; }
  .row::-webkit-scrollbar { display: none; }
  .mini { flex: 0 0 160px; scroll-snap-align: start; border: 1px solid #e5e5e5; background: #fff; border-radius: 16px; padding: 16px; box-shadow: 0 2px 6px rgba(0,0,0,.06); }
  .dot { width: 48px; height: 48px; border-radius: 12px; display: grid; place-items: center; font-size: 20px; color: #fff; }
  .nav { display: flex; gap: 12px; align-items: center; justify-content: center; margin-top: 12px; font-size: 12px; color: #737373; }
  .nav button { border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 6px 12px; font-size: 12px; cursor: pointer; }
</style>
</head>
<body>
  <div>
    <div class="row" id="row">
      <div class="mini"><div class="dot" style="background:#fbbf24">✦</div><p style="font-size:14px;font-weight:600">晨光咖啡</p><p style="font-size:11px;color:#a3a3a3">第 1 张卡片</p></div>
      <div class="mini"><div class="dot" style="background:#38bdf8">✦</div><p style="font-size:14px;font-weight:600">城市骑行</p><p style="font-size:11px;color:#a3a3a3">第 2 张卡片</p></div>
      <div class="mini"><div class="dot" style="background:#34d399">✦</div><p style="font-size:14px;font-weight:600">山间民宿</p><p style="font-size:11px;color:#a3a3a3">第 3 张卡片</p></div>
      <div class="mini"><div class="dot" style="background:#fb7185">✦</div><p style="font-size:14px;font-weight:600">海岛度假</p><p style="font-size:11px;color:#a3a3a3">第 4 张卡片</p></div>
      <div class="mini"><div class="dot" style="background:#94a3b8">✦</div><p style="font-size:14px;font-weight:600">雪山徒步</p><p style="font-size:11px;color:#a3a3a3">第 5 张卡片</p></div>
      <div class="mini"><div class="dot" style="background:#a78bfa">✦</div><p style="font-size:14px;font-weight:600">夜市漫步</p><p style="font-size:11px;color:#a3a3a3">第 6 张卡片</p></div>
    </div>
    <div class="nav">
      <button type="button" onclick="scrollByCard(-1)">‹ 上一张</button>
      <span>左右滑动或点箭头 · 逐张吸附</span>
      <button type="button" onclick="scrollByCard(1)">下一张 ›</button>
    </div>
  </div>
<script>
  function scrollByCard(dir) {
    document.getElementById('row').scrollBy({ left: dir * 176, behavior: 'smooth' });
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-carousel',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '卡片轮播',
    titleEn: 'Card Carousel',
    description: '切换时旧卡向反方向滑出、新卡从同方向滑入，首尾循环，下方圆点同步高亮。',
    demoComponent: CardCarousel,
    promptZh:
      '点击“上一张/下一张”或圆点时，旧卡在 0.35s 内向切换反方向滑出（x ±220px、透明度降到 0），新卡从同方向滑入到 x 0、透明度 1，缓动 easeOut；到达首尾时循环到另一端；下方圆点中当前项拉长为 20px 深色，其余为 8px 浅灰。',
    promptEn:
      'On prev/next or dot tap, the old card slides out over 0.35s in the opposite direction of the switch (x ±220px, opacity to 0) while the new card slides in from the same side to x 0 and opacity 1 with easeOut; it wraps around at both ends; the active dot stretches to 20px dark, the rest stay 8px light grey.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 256px; height: 176px; overflow: hidden; border-radius: 16px; box-shadow: 0 12px 28px rgba(0,0,0,.2); }
  .page { position: absolute; inset: 0; padding: 20px; color: #fff; display: flex; flex-direction: column; justify-content: flex-end; transition: transform .35s ease-out, opacity .35s ease-out; }
  .page.out-left { transform: translateX(-220px); opacity: 0; }
  .page.out-right { transform: translateX(220px); opacity: 0; }
  .page.from-left { transform: translateX(-220px); opacity: 0; }
  .page.from-right { transform: translateX(220px); opacity: 0; }
  .row { margin-top: 12px; display: flex; gap: 12px; align-items: center; justify-content: center; }
  .row button { border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
  .dot { width: 8px; height: 8px; border-radius: 999px; background: #d4d4d4; border: 0; padding: 0; cursor: pointer; transition: width .3s ease, background .3s ease; }
  .dot.on { width: 20px; background: #171717; }
</style>
</head>
<body>
  <div>
    <div class="stage" id="stage">
      <div class="page" style="background:linear-gradient(135deg,#38bdf8,#2563eb)"><p style="font-size:18px;font-weight:700;margin:0">海岛度假</p><p style="font-size:12px;opacity:.8">白沙滩 · 浮潜 · 日落帆船</p></div>
      <div class="page" style="background:linear-gradient(135deg,#94a3b8,#334155);display:none"><p style="font-size:18px;font-weight:700;margin:0">雪山徒步</p><p style="font-size:12px;opacity:.8">海拔 4200m · 三日穿越</p></div>
      <div class="page" style="background:linear-gradient(135deg,#fbbf24,#f43f5e);display:none"><p style="font-size:18px;font-weight:700;margin:0">城市漫步</p><p style="font-size:12px;opacity:.8">老街区 · 咖啡馆 · 夜市</p></div>
    </div>
    <div class="row">
      <button type="button" onclick="go(-1)">‹</button>
      <button type="button" class="dot on" onclick="goTo(0)"></button>
      <button type="button" class="dot" onclick="goTo(1)"></button>
      <button type="button" class="dot" onclick="goTo(2)"></button>
      <button type="button" onclick="go(1)">›</button>
    </div>
  </div>
<script>
  var pages = document.querySelectorAll('.page');
  var dots = document.querySelectorAll('.dot');
  var cur = 0;
  function show(next, dir) {
    var oldPage = pages[cur];
    var newPage = pages[next];
    newPage.style.display = '';
    newPage.classList.add(dir >= 0 ? 'from-right' : 'from-left');
    void newPage.offsetWidth;
    newPage.classList.remove('from-left', 'from-right');
    oldPage.classList.add(dir >= 0 ? 'out-left' : 'out-right');
    setTimeout(function () {
      oldPage.style.display = 'none';
      oldPage.classList.remove('out-left', 'out-right');
    }, 350);
    dots[cur].classList.remove('on');
    dots[next].classList.add('on');
    cur = next;
  }
  function go(d) { show((cur + d + pages.length) % pages.length, d); }
  function goTo(i) { if (i !== cur) show(i, i > cur ? 1 : -1); }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-zoom-preview',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '卡片缩放预览',
    titleEn: 'Card Zoom Preview',
    description: '点击缩略卡后预览层由 0.9 倍放大到 1 倍、遮罩淡入到 40%，点 ✕ 或遮罩收起。',
    demoComponent: CardZoomPreview,
    promptZh:
      '点击缩略卡后，预览层在 0.3s 内由 scale 0.9、透明度 0 放大到 scale 1、透明度 1（缓动 easeOut），背景遮罩在 0.25s 内淡入到 40% 黑色；点击 ✕ 按钮或遮罩时预览层反向缩小淡出、遮罩淡出。',
    promptEn:
      'On tapping the thumbnail, the preview scales from 0.9 and opacity 0 to 1 and opacity 1 over 0.3s with easeOut, while the backdrop fades to 40% black over 0.25s; tapping the ✕ button or the backdrop shrinks and fades the preview away.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 320px; height: 260px; display: grid; place-items: center; }
  .thumb { width: 192px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,.08); transition: transform .2s ease; text-align: left; padding: 0; }
  .thumb:hover { transform: translateY(-4px); }
  .mask { position: absolute; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: opacity .25s ease; display: grid; place-items: center; }
  .mask.open { opacity: 1; pointer-events: auto; }
  .preview { width: 256px; border-radius: 16px; background: #fff; overflow: hidden; box-shadow: 0 24px 48px rgba(0,0,0,.3); transform: scale(.9); opacity: 0; transition: transform .3s ease-out, opacity .3s ease-out; }
  .mask.open .preview { transform: scale(1); opacity: 1; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="thumb" type="button" onclick="openPreview()">
      <div style="height:96px;background:linear-gradient(135deg,#2dd4bf,#059669);display:grid;place-items:center;font-size:36px;color:#fff">❦</div>
      <div style="padding:12px"><p style="font-size:14px;font-weight:600;margin:0">植物图鉴 · 龟背竹</p><p style="font-size:12px;color:#0284c7;margin:4px 0 0">点击放大预览 →</p></div>
    </button>
    <div class="mask" id="mask" onclick="closePreview()">
      <div class="preview" onclick="event.stopPropagation()">
        <div style="height:144px;background:linear-gradient(135deg,#2dd4bf,#059669);display:grid;place-items:center;font-size:56px;color:#fff">❦</div>
        <div style="padding:16px">
          <div style="display:flex;justify-content:space-between"><p style="font-weight:600;margin:0">龟背竹</p><button type="button" onclick="closePreview()" style="border:0;background:#f5f5f5;border-radius:999px;width:24px;height:24px;cursor:pointer">✕</button></div>
          <p style="font-size:12px;line-height:1.7;color:#737373">原产于墨西哥热带雨林，叶片开裂呈龟甲状，喜散射光，每周浇水一次。</p>
        </div>
      </div>
    </div>
  </div>
<script>
  function openPreview() { document.getElementById('mask').classList.add('open'); }
  function closePreview() { document.getElementById('mask').classList.remove('open'); }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-shadow-deep',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片阴影加深',
    titleEn: 'Card Shadow Deep',
    description: '悬停时阴影由 0 6px 16px/8% 加深到 0 20px 40px/20%，卡片上浮 4px，移出后 0.25s 恢复。',
    demoComponent: CardShadowDeep,
    promptZh:
      '鼠标悬停在卡片上时，阴影在 0.25s 内由 0 6px 16px rgba(0,0,0,.08) 加深到 0 20px 40px rgba(0,0,0,.20)，同时卡片上浮 4px（缓动 easeOut）；鼠标移出后阴影与位置在 0.25s 内平滑恢复。',
    promptEn:
      'On hover, the shadow deepens over 0.25s from 0 6px 16px rgba(0,0,0,.08) to 0 20px 40px rgba(0,0,0,.20) while the card rises 4px with easeOut; on mouse leave both return smoothly within 0.25s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 6px 16px rgba(0,0,0,.08); transition: transform .25s ease-out, box-shadow .25s ease-out; cursor: pointer; }
  .card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,.20); }
</style>
</head>
<body>
  <div class="card">
    <p style="font-size:24px;color:#8b5cf6;margin:0">▣</p>
    <p style="font-weight:600;margin:8px 0 0">卡片阴影加深</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">悬停时阴影从 6px/8% 加深到 20px/20%，卡片上浮 4px；移出后 0.25s 恢复。</p>
    <p style="font-size:11px;color:#a3a3a3;margin:12px 0 0">默认 shadow: 0 6px 16px · 悬停: 0 20px 40px</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-border-glow',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片边框辉光',
    titleEn: 'Card Border Glow',
    description: '悬停时卡片外圈泛起 8px 模糊的蓝紫辉光，边框变为亮蓝色，移出后 0.3s 淡出。',
    demoComponent: CardBorderGlow,
    promptZh:
      '鼠标悬停在卡片上时，卡片外圈出现一层 8px 模糊的蓝紫渐变辉光，在 0.3s 内由透明度 0 淡入到 0.8，同时边框由中性灰渐变为亮蓝色；鼠标移出后辉光在 0.3s 内淡出、边框恢复灰色。',
    promptEn:
      'On hover, an 8px-blurred blue-violet gradient glow appears around the card, fading from opacity 0 to 0.8 over 0.3s, while the border shifts from neutral grey to bright blue; on mouse leave the glow fades out over 0.3s and the border returns to grey.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 256px; border-radius: 16px; cursor: pointer; }
  .glow { position: absolute; inset: -2px; border-radius: 16px; background: linear-gradient(90deg, #38bdf8, #8b5cf6); filter: blur(8px); opacity: 0; transition: opacity .3s ease; }
  .wrap:hover .glow { opacity: .8; }
  .card { position: relative; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; transition: border-color .3s ease; }
  .wrap:hover .card { border-color: #38bdf8; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="glow"></div>
    <div class="card">
      <p style="font-size:24px;color:#0ea5e9;margin:0">✧</p>
      <p style="font-weight:600;margin:8px 0 0">卡片边框辉光</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">悬停时外圈泛起 8px 模糊的蓝紫辉光，边框变为亮蓝色；移出后 0.3s 淡出。</p>
      <p style="margin-top:12px"><span style="background:#f0f9ff;color:#0284c7;border-radius:999px;padding:4px 12px;font-size:11px">辉光 blur 8px · 淡入 0.3s</span></p>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-content-expand',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '卡片内容展开',
    titleEn: 'Card Content Expand',
    description: '点“展开更多”时隐藏段落在 0.3s 内展开，箭头旋转 180°，再点收起。',
    demoComponent: CardContentExpand,
    promptZh:
      '点击“展开更多”按钮时，隐藏段落在 0.3s 内从 height 0、透明度 0 展开到 height auto、透明度 1（缓动 easeInOut），按钮旁的 ⌄ 箭头在 0.25s 内旋转 180°；再次点击时反向收起，高度与透明度同步回到 0。',
    promptEn:
      'On tapping “Show more”, the hidden section expands from height 0 and opacity 0 to height auto and opacity 1 over 0.3s with easeInOut, and the ⌄ arrow beside the button rotates 180° within 0.25s; tapping again collapses it back, with height and opacity returning to 0.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .more { max-height: 0; overflow: hidden; opacity: 0; transition: max-height .3s ease-in-out, opacity .3s ease-in-out; }
  .card.open .more { max-height: 200px; opacity: 1; }
  .arrow { display: inline-block; transition: transform .25s ease; }
  .card.open .arrow { transform: rotate(180deg); }
  .btn { width: 100%; margin-top: 12px; border: 0; border-radius: 999px; background: #f5f5f5; padding: 8px; font-size: 12px; font-weight: 600; cursor: pointer; color: #525252; }
</style>
</head>
<body>
  <div class="card" id="card">
    <p style="font-weight:600;margin:0">设计周刊 · 第 42 期</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">本周 12 篇精选，涵盖界面趋势、字体排印与微交互清单。</p>
    <div class="more">
      <ul style="margin:12px 0 0;padding:12px 0 0;border-top:1px solid #f5f5f5;list-style:none;font-size:12px;line-height:2;color:#525252">
        <li>⌘ 2026 界面趋势：柔和 3D 与大字排版</li>
        <li>♪ 可变字体的实战用法</li>
        <li>✦ 让产品“活”起来的 20 招微交互</li>
      </ul>
    </div>
    <button type="button" class="btn" onclick="toggleCard()"><span id="label">展开更多</span> <span class="arrow">⌄</span></button>
  </div>
<script>
  function toggleCard() {
    var card = document.getElementById('card');
    var open = card.classList.toggle('open');
    document.getElementById('label').textContent = open ? '收起内容' : '展开更多';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-skeleton',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片骨架加载',
    titleEn: 'Card Skeleton',
    description: '点“重新加载”后卡片进入骨架态，灰色色块脉冲闪烁，1.2s 后真实内容淡入。',
    demoComponent: CardSkeleton,
    promptZh:
      '点击“重新加载”按钮后，卡片进入骨架加载态：标题、文字行与图标位用灰色色块占位，色块以 1.2s 周期做透明度 1 → 0.5 → 1 的脉冲闪烁；1.2s 后骨架替换为真实内容并淡入。',
    promptEn:
      'On tapping “Reload”, the card enters a skeleton state: grey blocks stand in for the title, text lines and icon, pulsing with opacity 1 to 0.5 to 1 on a 1.2s cycle; after 1.2s the skeleton is replaced by the real content fading in.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .sk { border-radius: 6px; background: #e5e5e5; animation: pulse 1.2s ease-in-out infinite; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
  .btn { margin-top: 12px; border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; cursor: pointer; }
</style>
</head>
<body>
  <div>
    <div class="card">
      <div id="skeleton">
        <div class="sk" style="width:48px;height:48px;border-radius:12px"></div>
        <div class="sk" style="width:75%;height:16px;margin-top:12px"></div>
        <div class="sk" style="width:100%;height:12px;margin-top:8px"></div>
        <div class="sk" style="width:66%;height:12px;margin-top:8px"></div>
      </div>
      <div id="content" style="display:none">
        <span style="display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:#ffe4e6;font-size:24px;color:#f43f5e">♥</span>
        <p style="font-weight:600;margin:12px 0 0">今日精选歌单</p>
        <p style="font-size:12px;line-height:1.7;color:#737373">32 首 · 已为你按心情排序，点击即可开始播放。</p>
        <p style="font-size:12px;font-weight:600;color:#0284c7">▶ 开始播放</p>
      </div>
    </div>
    <div style="text-align:center"><button type="button" class="btn" id="btn" onclick="reload()">↻ 重新加载</button></div>
  </div>
<script>
  function reload() {
    document.getElementById('skeleton').style.display = '';
    document.getElementById('content').style.display = 'none';
    document.getElementById('btn').textContent = '加载中…';
    setTimeout(function () {
      document.getElementById('skeleton').style.display = 'none';
      document.getElementById('content').style.display = '';
      document.getElementById('btn').textContent = '↻ 重新加载';
    }, 1200);
  }
  reload();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-favorite-toggle',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片收藏切换',
    titleEn: 'Card Favorite Toggle',
    description: '点爱心时它由空心变实心红、弹跳放大到 1.4 再回 1，收藏数 +1，再点取消。',
    demoComponent: CardFavoriteToggle,
    promptZh:
      '点击爱心按钮时，爱心在 0.25s 内由空心灰色变为实心红色，同时缩放按 1 → 1.4 → 1 弹跳，收藏数由 128 加 1 到 129；再次点击时爱心变回空心灰色，收藏数减回 128；按下瞬间按钮缩小到 0.8。',
    promptEn:
      'On tapping the heart, it turns from an outlined grey heart to a solid red one within 0.25s, bouncing in scale 1 to 1.4 to 1, and the favorite count rises from 128 to 129; tapping again restores the outlined grey heart and 128; the button shrinks to 0.8 while pressed.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .cover { height: 112px; background: linear-gradient(135deg, #fb7185, #fdba74); display: grid; place-items: center; font-size: 48px; color: #fff; }
  .fav { width: 40px; height: 40px; border: 0; border-radius: 50%; background: #f5f5f5; font-size: 20px; color: #a3a3a3; cursor: pointer; transition: transform .1s ease; }
  .fav:active { transform: scale(.8); }
  .fav.on { color: #f43f5e; animation: pop .25s ease; }
  @keyframes pop { 0% { transform: scale(.6); } 60% { transform: scale(1.4); } 100% { transform: scale(1); } }
</style>
</head>
<body>
  <div class="card">
    <div class="cover">✿</div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px">
      <div>
        <p style="font-size:14px;font-weight:600;margin:0">春日花市</p>
        <p style="font-size:12px;color:#a3a3a3;margin:2px 0 0"><span id="count">128</span> 人收藏</p>
      </div>
      <button type="button" class="fav" id="fav" onclick="toggleFav()">♡</button>
    </div>
  </div>
<script>
  var fav = false;
  function toggleFav() {
    fav = !fav;
    var btn = document.getElementById('fav');
    btn.textContent = fav ? '♥' : '♡';
    btn.classList.remove('on');
    void btn.offsetWidth;
    if (fav) btn.classList.add('on');
    document.getElementById('count').textContent = fav ? '129' : '128';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-ripple',
    componentCategory: '卡片与容器',
    interactionType: '按压/点击反馈',
    titleZh: '卡片涟漪',
    titleEn: 'Card Ripple',
    description: '点击卡片任意位置，以点击点为圆心扩出一圈涟漪，0.6s 内放大到 3.5 倍并淡出。',
    demoComponent: CardRipple,
    promptZh:
      '点击卡片任意位置时，以点击点为圆心生成一圈 64px 的蓝色涟漪圆环：圆环在 0.6s 内由 scale 0 放大到 3.5、透明度由 0.4 淡到 0，动画结束后移除；多次点击可同时存在多圈涟漪。',
    promptEn:
      'On tapping anywhere on the card, a 64px blue ripple ring spawns at the tap point: it scales from 0 to 3.5 over 0.6s while its opacity fades from 0.4 to 0, then it is removed; multiple taps can create several rings at once.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; user-select: none; }
  .ripple { position: absolute; width: 64px; height: 64px; margin: -32px 0 0 -32px; border: 2px solid #38bdf8; border-radius: 50%; pointer-events: none; animation: rip .6s ease-out forwards; }
  @keyframes rip { from { transform: scale(0); opacity: .4; } to { transform: scale(3.5); opacity: 0; } }
</style>
</head>
<body>
  <div class="card" id="card" onclick="addRipple(event)">
    <p style="font-size:24px;color:#0ea5e9;margin:0;position:relative;z-index:1">◉</p>
    <p style="font-weight:600;margin:8px 0 0;position:relative;z-index:1">卡片涟漪</p>
    <p style="font-size:12px;line-height:1.7;color:#737373;position:relative;z-index:1">点击卡片任意位置，涟漪从点击点扩散开，0.6s 后消失。</p>
  </div>
<script>
  function addRipple(e) {
    var card = document.getElementById('card');
    var r = card.getBoundingClientRect();
    var span = document.createElement('span');
    span.className = 'ripple';
    span.style.left = (e.clientX - r.left) + 'px';
    span.style.top = (e.clientY - r.top) + 'px';
    card.appendChild(span);
    setTimeout(function () { span.remove(); }, 650);
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-wobble',
    componentCategory: '卡片与容器',
    interactionType: '物理回弹/惯性',
    titleZh: '卡片摇摆',
    titleEn: 'Card Wobble',
    description: '点击卡片时整卡按 -8° → 6° → -4° → 2° → 0° 衰减摇摆，0.6s 停稳。',
    demoComponent: CardWobble,
    promptZh:
      '点击卡片时，整卡绕中心左右摇摆：旋转角度按 0° → -8° → 6° → -4° → 2° → 0° 逐次衰减，全程 0.6s、缓动 easeInOut；每次点击重新触发一轮摇摆，下方计数加 1。',
    promptEn:
      'On tap, the whole card wobbles around its center: rotation follows 0° to -8° to 6° to -4° to 2° to 0° with decreasing amplitude over 0.6s with easeInOut; each tap retriggers a wobble and increments the counter below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; user-select: none; }
  .card.wobble { animation: wob .6s ease-in-out; }
  @keyframes wob { 0% { transform: rotate(0); } 20% { transform: rotate(-8deg); } 40% { transform: rotate(6deg); } 60% { transform: rotate(-4deg); } 80% { transform: rotate(2deg); } 100% { transform: rotate(0); } }
  #count { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card" onclick="wobble()">
      <p style="font-size:24px;color:#f59e0b;margin:0">⚖</p>
      <p style="font-weight:600;margin:8px 0 0">卡片摇摆</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">点击卡片，它会左右摇摆几下再停稳，摆幅逐次衰减。</p>
    </div>
    <p id="count">已摇摆 0 次</p>
  </div>
<script>
  var n = 0;
  function wobble() {
    var card = document.getElementById('card');
    card.classList.remove('wobble');
    void card.offsetWidth;
    card.classList.add('wobble');
    n += 1;
    document.getElementById('count').textContent = '已摇摆 ' + n + ' 次';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-gradient-shift',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片渐变流动',
    titleEn: 'Card Gradient Shift',
    description: '悬停时卡片背景渐变在 0.8s 内由左向右流动，文字由深灰变白，移出后流回。',
    demoComponent: CardGradientShift,
    promptZh:
      '卡片背景使用 300% 宽的五色线性渐变；鼠标悬停时，background-position 在 0.8s 内由 0% 50% 流动到 100% 50%（缓动 easeInOut），文字颜色由深灰渐变为白色；鼠标移出后渐变在 0.8s 内流回原位、文字恢复深灰。',
    promptEn:
      'The card background is a five-color linear gradient sized 300% wide; on hover, background-position flows from 0% 50% to 100% 50% over 0.8s with easeInOut, and the text fades from dark grey to white; on mouse leave the gradient flows back over 0.8s and the text returns to dark grey.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border-radius: 16px; padding: 20px; color: #262626; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; background-image: linear-gradient(120deg, #fde68a, #fca5a5, #c4b5fd, #93c5fd, #fde68a); background-size: 300% 100%; background-position: 0% 50%; transition: background-position .8s ease-in-out, color .5s ease; }
  .card:hover { background-position: 100% 50%; color: #fff; }
  .card p.sub { color: #737373; transition: color .5s ease; }
  .card:hover p.sub { color: rgba(255,255,255,.85); }
</style>
</head>
<body>
  <div class="card">
    <p style="font-size:24px;margin:0">◐</p>
    <p style="font-weight:600;margin:8px 0 0">卡片渐变流动</p>
    <p class="sub" style="font-size:12px;line-height:1.7">悬停时背景渐变在 0.8s 内从左向右流动，文字同步变白；移出后流回。</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-border-draw',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片边框描绘',
    titleEn: 'Card Border Draw',
    description: '悬停时 2px 蓝色描边沿卡片边缘顺时针描绘一圈，0.8s 完成，移出后反向擦除。',
    demoComponent: CardBorderDraw,
    promptZh:
      '卡片边缘叠加一条 2px 蓝色 SVG 描边；鼠标悬停时描边的 pathLength 在 0.8s 内由 0 描绘到 1（缓动 easeInOut），顺时针画满一圈；鼠标移出后 pathLength 在 0.8s 内由 1 擦除回 0。',
    promptEn:
      'A 2px blue SVG stroke overlays the card edge; on hover its pathLength draws from 0 to 1 over 0.8s with easeInOut, tracing the full perimeter clockwise; on mouse leave the pathLength erases back from 1 to 0 over 0.8s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; }
  .card svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .card rect { fill: none; stroke: #0284c7; stroke-width: 2; stroke-dasharray: 840; stroke-dashoffset: 840; transition: stroke-dashoffset .8s ease-in-out; }
  .card:hover rect { stroke-dashoffset: 0; }
</style>
</head>
<body>
  <div class="card">
    <svg aria-hidden="true"><rect x="1" y="1" width="254" height="158" rx="16"></rect></svg>
    <p style="font-size:24px;color:#0284c7;margin:0">▭</p>
    <p style="font-weight:600;margin:8px 0 0">卡片边框描绘</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">悬停时蓝色描边沿边缘顺时针画满一圈，0.8s 完成；移出后反向擦除。</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-magnetic',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片磁吸',
    titleEn: 'Card Magnetic',
    description: '鼠标在卡片上移动时卡片朝光标吸附偏移，最大 12px，移出后弹簧回正。',
    demoComponent: CardMagnetic,
    promptZh:
      '鼠标在卡片上移动时，卡片朝光标方向吸附偏移：偏移量为光标到卡片中心距离的 0.25 倍，X/Y 各向最大 12px；鼠标移出后用 spring(stiffness:250, damping:18) 回正到 0；下方实时显示当前 X/Y 偏移数值。',
    promptEn:
      'On mouse move over the card, it is pulled toward the cursor: the offset is 0.25 times the distance from the cursor to the card center, capped at 12px on each axis; on mouse leave it springs back to 0 with spring(stiffness:250, damping:18); the current X/Y offset is shown below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; transition: transform .18s cubic-bezier(.34,1.56,.64,1); }
  #pos { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card">
      <p style="font-size:24px;color:#f43f5e;margin:0">◎</p>
      <p style="font-weight:600;margin:8px 0 0">卡片磁吸</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">在卡片上移动鼠标，卡片会被轻轻吸向光标，最大偏移 12px；移出后弹簧回正。</p>
    </div>
    <p id="pos">当前偏移 x 0 · y 0</p>
  </div>
<script>
  var card = document.getElementById('card');
  card.addEventListener('mousemove', function (e) {
    var r = card.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2);
    var dy = e.clientY - (r.top + r.height / 2);
    var x = Math.max(-12, Math.min(12, dx * 0.25));
    var y = Math.max(-12, Math.min(12, dy * 0.25));
    card.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    document.getElementById('pos').textContent = '当前偏移 x ' + Math.round(x) + ' · y ' + Math.round(y);
  });
  card.addEventListener('mouseleave', function () {
    card.style.transform = 'translate(0px, 0px)';
    document.getElementById('pos').textContent = '当前偏移 x 0 · y 0';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-parallax',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片视差',
    titleEn: 'Card Parallax',
    description: '鼠标移动时背景光斑、图案与文字三层按 6px/12px/20px 不同幅度反向位移，营造纵深。',
    demoComponent: CardParallax,
    promptZh:
      '鼠标在卡片上移动时，卡片内三层内容按不同幅度反向位移：背景光斑 6px、装饰图案 12px、文字层 20px，位移量与光标偏离中心的距离成正比；鼠标移出后各层在 0.3s 内回正。',
    promptEn:
      'On mouse move over the card, three layers shift in the opposite direction with different amplitudes: the background glow 6px, the decorative symbol 12px and the text layer 20px, proportional to how far the cursor is from the center; on mouse leave all layers return within 0.3s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; height: 176px; border-radius: 16px; background: linear-gradient(135deg, #4f46e5, #7e22ce); color: #fff; overflow: hidden; box-shadow: 0 16px 32px rgba(0,0,0,.25); cursor: pointer; }
  .layer { position: absolute; transition: transform .3s ease-out; }
  .glow { right: -24px; top: -24px; width: 112px; height: 112px; border-radius: 50%; background: rgba(255,255,255,.2); filter: blur(8px); }
  .mark { left: 20px; bottom: 24px; font-size: 64px; opacity: .3; }
  .text { inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 20px; }
</style>
</head>
<body>
  <div class="card" id="card">
    <div class="layer glow" data-amp="6"></div>
    <div class="layer mark" data-amp="12">✦</div>
    <div class="layer text" data-amp="20">
      <p style="font-size:18px;font-weight:700;margin:0">卡片视差</p>
      <p style="font-size:12px;opacity:.8;margin:4px 0 0">移动鼠标，三层内容以不同幅度错开，营造纵深感。</p>
    </div>
  </div>
<script>
  var card = document.getElementById('card');
  var layers = document.querySelectorAll('.layer');
  card.addEventListener('mousemove', function (e) {
    var r = card.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - 0.5;
    var py = (e.clientY - r.top) / r.height - 0.5;
    layers.forEach(function (l) {
      var amp = Number(l.getAttribute('data-amp'));
      l.style.transform = 'translate(' + (-px * amp) + 'px,' + (-py * amp) + 'px)';
    });
  });
  card.addEventListener('mouseleave', function () {
    layers.forEach(function (l) { l.style.transform = 'translate(0px, 0px)'; });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-swap',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片互换',
    titleEn: 'Card Swap',
    description: '点“互换位置”时两张卡片在 0.4s 内沿垂直方向交换位置，layout 动画平滑过渡。',
    demoComponent: CardSwap,
    promptZh:
      '点击“互换位置”按钮时，两张卡片沿垂直方向交换位置：交换过程用 layout 动画在 0.4s 内平滑过渡（spring stiffness:300, damping:25），卡片上的序号同步更新为新位置的序号。',
    promptEn:
      'On tapping “Swap positions”, the two cards exchange places vertically: the swap animates smoothly over 0.4s with a layout animation (spring stiffness:300, damping:25), and the numbers on the cards update to their new positions.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .list { width: 256px; display: flex; flex-direction: column; gap: 8px; }
  .item { display: flex; align-items: center; gap: 12px; border: 1px solid #e5e5e5; background: #fff; border-radius: 12px; padding: 12px 16px; box-shadow: 0 2px 6px rgba(0,0,0,.06); font-size: 14px; font-weight: 500; transition: transform .4s cubic-bezier(.34,1.56,.64,1); }
  .dot { width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0; }
  .btn { margin-top: 12px; border: 0; background: #171717; color: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; font-weight: 600; cursor: pointer; }
</style>
</head>
<body>
  <div style="text-align:center">
    <div class="list" id="list">
      <div class="item"><span class="dot" style="background:#fb7185"></span><span class="name">1. 设计规范</span></div>
      <div class="item"><span class="dot" style="background:#fbbf24"></span><span class="name">2. 组件库</span></div>
    </div>
    <button type="button" class="btn" onclick="swap()">⇅ 互换位置</button>
  </div>
<script>
  function swap() {
    var list = document.getElementById('list');
    var items = list.querySelectorAll('.item');
    var h = items[0].offsetHeight + 8;
    items[0].style.transform = 'translateY(' + h + 'px)';
    items[1].style.transform = 'translateY(' + (-h) + 'px)';
    setTimeout(function () {
      items[0].style.transition = 'none';
      items[1].style.transition = 'none';
      items[0].style.transform = '';
      items[1].style.transform = '';
      list.insertBefore(items[1], items[0]);
      var names = list.querySelectorAll('.name');
      names[0].textContent = '1. 组件库';
      names[1].textContent = '2. 设计规范';
      void list.offsetWidth;
      items[0].style.transition = '';
      items[1].style.transition = '';
    }, 400);
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-shake',
    componentCategory: '卡片与容器',
    interactionType: '按压/点击反馈',
    titleZh: '卡片抖动',
    titleEn: 'Card Shake',
    description: '点“删除”时卡片在 0.4s 内左右抖动，边框闪红并提示操作被拒绝，内容不删除。',
    demoComponent: CardShake,
    promptZh:
      '点击“删除文件”按钮时，卡片在 0.4s 内左右抖动（x: 0 → -10 → 10 → -8 → 8 → -4 → 0），边框变为红色并出现“⚠ 操作被拒绝：该文件受保护，无法删除”提示；卡片内容不被删除，每次点击重新抖动一次。',
    promptEn:
      'On tapping “Delete file”, the card shakes left and right for 0.4s (x: 0 to -10 to 10 to -8 to 8 to -4 to 0), its border turns red and a “⚠ Action denied: this file is protected” message appears; the content is not deleted, and each tap retriggers the shake.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .card.warn { border-color: #fb7185; }
  .card.shake { animation: shake .4s ease; }
  @keyframes shake { 0%, 100% { transform: translateX(0); } 15% { transform: translateX(-10px); } 30% { transform: translateX(10px); } 45% { transform: translateX(-8px); } 60% { transform: translateX(8px); } 75% { transform: translateX(-4px); } }
  .warn-msg { display: none; font-size: 12px; font-weight: 600; color: #e11d48; margin-top: 8px; }
  .card.warn .warn-msg { display: block; }
  .btn { margin-top: 12px; border: 0; background: #f43f5e; color: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; font-weight: 600; cursor: pointer; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card">
      <p style="font-weight:600;margin:0">重要文件.doc</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">大小 2.4 MB · 上次修改 2026-12-07</p>
      <p class="warn-msg">⚠ 操作被拒绝：该文件受保护，无法删除</p>
    </div>
    <div style="text-align:center"><button type="button" class="btn" onclick="shake()">删除文件</button></div>
  </div>
<script>
  function shake() {
    var card = document.getElementById('card');
    card.classList.add('warn');
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-confetti',
    componentCategory: '卡片与容器',
    interactionType: '粒子/特效',
    titleZh: '卡片撒花',
    titleEn: 'Card Confetti',
    description: '点击卡片时从顶部喷出 24 片彩纸，0.9s 内下落 120px、旋转 360° 并淡出。',
    demoComponent: CardConfetti,
    promptZh:
      '点击卡片时，从卡片顶部中央喷出 24 片 8×12px 的彩色纸片（红、黄、绿、蓝、紫、粉六色循环）：每片在 0.9s 内下落 120px、旋转 0° 到 360°、透明度由 1 淡到 0，落点左右随机散布 ±90px，起始延迟随机 0 到 0.15s；每次点击重新喷一轮。',
    promptEn:
      'On tap, 24 confetti pieces (8×12px, cycling red, yellow, green, blue, violet, pink) burst from the top center of the card: each falls 120px over 0.9s, rotates 0° to 360°, and fades from opacity 1 to 0, landing at a random horizontal spread of ±90px with a random start delay of 0 to 0.15s; each tap launches a new burst.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; user-select: none; }
  .piece { position: absolute; left: 50%; top: 24px; width: 8px; height: 12px; border-radius: 2px; pointer-events: none; animation: fall .9s ease-in forwards; }
  @keyframes fall { from { transform: translate(0, 0) rotate(0deg); opacity: 1; } to { transform: translate(var(--dx), 120px) rotate(360deg); opacity: 0; } }
  #count { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card" onclick="burst()">
      <p style="font-size:24px;color:#f59e0b;margin:0">✦</p>
      <p style="font-weight:600;margin:8px 0 0">卡片撒花</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">点击卡片庆祝一下：24 片彩纸从顶部喷出、旋转着落下。</p>
    </div>
    <p id="count">已撒花 0 次</p>
  </div>
<script>
  var COLORS = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6'];
  var n = 0;
  function burst() {
    var card = document.getElementById('card');
    for (var i = 0; i < 24; i++) {
      var p = document.createElement('span');
      p.className = 'piece';
      p.style.background = COLORS[i % COLORS.length];
      p.style.setProperty('--dx', ((Math.random() - 0.5) * 180) + 'px');
      p.style.animationDelay = (Math.random() * 0.15) + 's';
      card.appendChild(p);
      (function (el) { setTimeout(function () { el.remove(); }, 1200); })(p);
    }
    n += 1;
    document.getElementById('count').textContent = '已撒花 ' + n + ' 次';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-sparkle',
    componentCategory: '卡片与容器',
    interactionType: '粒子/特效',
    titleZh: '卡片星光闪烁',
    titleEn: 'Card Sparkle',
    description: '悬停时卡片表面 6 颗星星依次亮起闪烁，依次延迟 0.15s，移出后消失。',
    demoComponent: CardSparkle,
    promptZh:
      '鼠标悬停在深色卡片上时，卡片表面 6 颗固定位置的星星依次亮起：每颗在 1.2s 内按 scale 0 → 1 → 0.4 → 1 → 0、透明度 0 → 1 → 0.6 → 1 → 0 闪烁，相邻两颗起始延迟相差 0.15s；鼠标移出后星星立即消失。',
    promptEn:
      'On hover over the dark card, 6 stars at fixed positions light up one after another: each twinkles over 1.2s with scale 0 to 1 to 0.4 to 1 to 0 and opacity 0 to 1 to 0.6 to 1 to 0, with adjacent stars staggered by 0.15s; on mouse leave the stars disappear immediately.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border-radius: 16px; background: #171717; color: #fff; padding: 20px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.25); cursor: pointer; }
  .star { position: absolute; font-size: 14px; color: #fcd34d; opacity: 0; transform: scale(0); pointer-events: none; }
  .card:hover .star { animation: twinkle 1.2s ease forwards; }
  .card:hover .star:nth-child(1) { animation-delay: 0s; }
  .card:hover .star:nth-child(2) { animation-delay: .15s; }
  .card:hover .star:nth-child(3) { animation-delay: .3s; }
  .card:hover .star:nth-child(4) { animation-delay: .45s; }
  .card:hover .star:nth-child(5) { animation-delay: .6s; }
  .card:hover .star:nth-child(6) { animation-delay: .75s; }
  @keyframes twinkle { 0% { opacity: 0; transform: scale(0); } 25% { opacity: 1; transform: scale(1); } 50% { opacity: .6; transform: scale(.4); } 75% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(0); } }
</style>
</head>
<body>
  <div class="card">
    <span class="star" style="left:12%;top:18%">✦</span>
    <span class="star" style="left:78%;top:10%">✦</span>
    <span class="star" style="left:88%;top:46%">✦</span>
    <span class="star" style="left:60%;top:72%">✦</span>
    <span class="star" style="left:22%;top:66%">✦</span>
    <span class="star" style="left:45%;top:30%">✦</span>
    <p style="font-size:24px;color:#fcd34d;margin:0">✦</p>
    <p style="font-weight:600;margin:8px 0 0">卡片星光闪烁</p>
    <p style="font-size:12px;line-height:1.7;color:#a3a3a3">悬停时 6 颗星星在卡片表面依次亮起闪烁，移出后消失。</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-morph',
    componentCategory: '卡片与容器',
    interactionType: '形变/变形',
    titleZh: '卡片形态变形',
    titleEn: 'Card Morph',
    description: '点击卡片时它在 0.5s 内由 256×176 圆角矩形变形为 176×176 圆形头像卡，再点变回。',
    demoComponent: CardMorph,
    promptZh:
      '点击卡片时，它在 0.5s 内由 256×176 的圆角矩形（圆角 16px）变形为 176×176 的圆形头像卡（圆角 50%），缓动 cubic-bezier(.34,1.56,.64,1)；变形过程中文字淡出、头像符号放大到 1.6 倍并显示姓名；再次点击变回矩形。',
    promptEn:
      'On tap, the card morphs over 0.5s from a 256×176 rounded rectangle (16px radius) into a 176×176 circular avatar card (50% radius) with cubic-bezier(.34,1.56,.64,1); during the morph the text fades out, the avatar symbol scales to 1.6x and the name appears; tapping again morphs it back.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; height: 176px; border-radius: 16px; background: linear-gradient(135deg, #8b5cf6, #38bdf8); color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; box-shadow: 0 16px 32px rgba(0,0,0,.2); cursor: pointer; user-select: none; transition: width .5s cubic-bezier(.34,1.56,.64,1), border-radius .5s cubic-bezier(.34,1.56,.64,1); }
  .card.morphed { width: 176px; border-radius: 88px; }
  .card .sym { font-size: 30px; transition: transform .4s ease; }
  .card.morphed .sym { transform: scale(1.6); }
  .card .desc { transition: opacity .3s ease; }
  .card.morphed .desc { display: none; }
  .card .name { display: none; font-size: 14px; font-weight: 600; margin-top: 8px; }
  .card.morphed .name { display: block; }
  #state { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card" onclick="morph()">
      <span class="sym">✦</span>
      <p class="desc" style="font-weight:600;margin:8px 0 0">卡片形态变形</p>
      <p class="desc" style="font-size:12px;line-height:1.7;color:rgba(255,255,255,.8);margin:4px 0 0">点击我，矩形卡片会变形为圆形；再点变回来。</p>
      <p class="name">林晓月</p>
    </div>
    <p id="state">当前：矩形卡片</p>
  </div>
<script>
  function morph() {
    var card = document.getElementById('card');
    var morphed = card.classList.toggle('morphed');
    document.getElementById('state').textContent = morphed ? '当前：圆形头像卡' : '当前：矩形卡片';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-fold',
    componentCategory: '卡片与容器',
    interactionType: '形变/变形',
    titleZh: '卡片折叠',
    titleEn: 'Card Fold',
    description: '点击卡片下半部分时它绕顶部折线在 0.4s 内向上折起 -75°，再点展开回平。',
    demoComponent: CardFold,
    promptZh:
      '点击卡片下半部分时，它绕顶部折线（transform-origin: top）在 0.4s 内向上折起 rotateX -75°（缓动 easeInOut），露出下方隐藏的备注区，折起后显示“已折起 · 点击展开”；再次点击时在 0.4s 内展开回平。',
    promptEn:
      'On tapping the lower half of the card, it folds upward around its top edge (transform-origin: top) to rotateX -75° over 0.4s with easeInOut, revealing the notes area beneath and showing “Folded · tap to unfold”; tapping again unfolds it flat over 0.4s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; perspective: 700px; }
  .card { width: 256px; }
  .top { border: 1px solid #e5e5e5; border-bottom: 0; border-radius: 16px 16px 0 0; background: #fff; padding: 20px 20px 12px; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .bottom { border: 1px solid #e5e5e5; border-top: 1px dashed #e5e5e5; border-radius: 0 0 16px 16px; background: #fffbeb; padding: 16px 20px; text-align: center; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,.08); transform-origin: top; transition: transform .4s ease-in-out; }
  .bottom.folded { transform: rotateX(-75deg); }
  #state { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card">
      <div class="top">
        <p style="font-weight:600;margin:0">会议纪要</p>
        <p style="font-size:12px;line-height:1.7;color:#737373">12 月第 2 周产品评审会，讨论了新版首页的三个方案。</p>
      </div>
      <div class="bottom" id="bottom" onclick="fold()">
        <p style="font-size:12px;font-weight:600;color:#92400e;margin:0" id="label">⌄ 点击折起下半部分</p>
        <p style="font-size:12px;line-height:1.7;color:rgba(146,64,14,.7);margin:4px 0 0" id="note">备注：方案 B 需补一张空状态图，周五前发给设计组。</p>
      </div>
    </div>
    <p id="state">折叠角度 -75° · 时长 0.4s</p>
  </div>
<script>
  function fold() {
    var b = document.getElementById('bottom');
    var folded = b.classList.toggle('folded');
    document.getElementById('label').textContent = folded ? '已折起 · 点击展开' : '⌄ 点击折起下半部分';
    document.getElementById('note').style.display = folded ? 'none' : '';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-fan',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '卡片扇形展开',
    titleEn: 'Card Fan',
    description: '点击主卡后 5 张小卡在 0.35s 内扇形展开，旋转 -36° 到 36° 并横向错开，再点收拢。',
    demoComponent: CardFan,
    promptZh:
      '点击“扇形展开”按钮后，5 张叠在一起的小卡在 0.35s 内扇形展开：第 i 张卡旋转 (i-2)×18°、横向错开 (i-2)×44px、向上浮起，动画用 spring(stiffness:260, damping:18)；再次点击按钮时 5 张卡收拢回叠放状态。',
    promptEn:
      'On tapping “Fan out”, 5 stacked mini cards fan out over 0.35s: card i rotates (i-2)×18°, shifts horizontally (i-2)×44px and rises, animated with spring(stiffness:260, damping:18); tapping again folds the 5 cards back into a stack.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 288px; height: 160px; }
  .mini { position: absolute; left: 50%; bottom: 0; margin-left: -40px; width: 80px; height: 112px; border-radius: 12px; display: grid; place-items: center; font-size: 14px; font-weight: 600; color: #fff; box-shadow: 0 8px 16px rgba(0,0,0,.2); transition: transform .35s cubic-bezier(.34,1.56,.64,1); }
  .stage.open .mini:nth-child(1) { transform: translate(-88px, -8px) rotate(-36deg); }
  .stage.open .mini:nth-child(2) { transform: translate(-44px, -24px) rotate(-18deg); }
  .stage.open .mini:nth-child(3) { transform: translate(0, -24px) rotate(0deg); }
  .stage.open .mini:nth-child(4) { transform: translate(44px, -24px) rotate(18deg); }
  .stage.open .mini:nth-child(5) { transform: translate(88px, -8px) rotate(36deg); }
  .btn { border: 0; background: #171717; color: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; font-weight: 600; cursor: pointer; }
</style>
</head>
<body>
  <div style="text-align:center">
    <div class="stage" id="stage">
      <div class="mini" style="background:#fb7185">设计</div>
      <div class="mini" style="background:#fbbf24">开发</div>
      <div class="mini" style="background:#34d399">产品</div>
      <div class="mini" style="background:#38bdf8">运营</div>
      <div class="mini" style="background:#a78bfa">市场</div>
    </div>
    <button type="button" class="btn" id="btn" onclick="toggleFan()">扇形展开</button>
  </div>
<script>
  function toggleFan() {
    var open = document.getElementById('stage').classList.toggle('open');
    document.getElementById('btn').textContent = open ? '收拢卡片' : '扇形展开';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-dismiss',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '卡片划走关闭',
    titleEn: 'Card Dismiss',
    description: '左右拖动卡片，松手时位移超过 100px 则沿该方向飞出关闭，否则弹簧弹回原位。',
    demoComponent: CardDismiss,
    promptZh:
      '左右拖动卡片：拖动时卡片跟随手指移动并微微倾斜（最大 3°、放大 1.03）；松手时位移超过 100px，卡片在 0.25s 内沿拖动方向飞出（x ±320px、旋转 12°、透明度 0）关闭，显示“卡片已关闭”与“恢复卡片”按钮；位移不足 100px 时弹簧弹回原位。',
    promptEn:
      'Drag the card left or right: it follows the finger and tilts slightly (up to 3°, scale 1.03); on release past 100px it flies out in the drag direction over 0.25s (x ±320px, rotate 12°, opacity 0) and shows “Card dismissed” with a restore button; below 100px it springs back to place.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { width: 256px; height: 176px; display: grid; place-items: center; overflow: hidden; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: grab; user-select: none; touch-action: pan-y; transition: transform .25s ease-in, opacity .25s ease-in; }
  .card.gone { transform: translateX(320px) rotate(12deg) !important; opacity: 0; pointer-events: none; }
  .btn { border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; cursor: pointer; }
  #empty { display: none; font-size: 14px; color: #a3a3a3; }
</style>
</head>
<body>
  <div style="text-align:center">
    <div class="stage">
      <div class="card" id="card">
        <p style="font-size:24px;color:#0ea5e9;margin:0">✉</p>
        <p style="font-weight:600;margin:8px 0 0">新消息提醒</p>
        <p style="font-size:12px;line-height:1.7;color:#737373">左右拖动我：拖过 100px 松手就飞走关闭，拖得少会弹回来。</p>
      </div>
      <p id="empty">卡片已关闭</p>
    </div>
    <button type="button" class="btn" id="restore" style="display:none" onclick="restore()">↺ 恢复卡片</button>
  </div>
<script>
  var card = document.getElementById('card');
  var startX = 0, dx = 0, dragging = false;
  card.addEventListener('pointerdown', function (e) { dragging = true; startX = e.clientX; card.style.transition = 'none'; card.setPointerCapture(e.pointerId); });
  card.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - startX;
    card.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx * 0.03) + 'deg) scale(1.03)';
  });
  card.addEventListener('pointerup', function () {
    dragging = false;
    card.style.transition = '';
    if (Math.abs(dx) > 100) {
      card.classList.add('gone');
      document.getElementById('empty').style.display = '';
      document.getElementById('restore').style.display = '';
    } else {
      card.style.transform = '';
    }
    dx = 0;
  });
  function restore() {
    card.classList.remove('gone');
    card.style.transform = '';
    document.getElementById('empty').style.display = 'none';
    document.getElementById('restore').style.display = 'none';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-toss',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '卡片抛掷',
    titleEn: 'Card Toss',
    description: '用力甩动卡片，松手速度超过 500px/s 时卡片沿速度方向飞出，速度不足则弹回。',
    demoComponent: CardToss,
    promptZh:
      '拖动卡片后松手：松手速度超过 500px/s 或位移超过 140px 时，卡片沿速度方向飞出（x ±420px、旋转 ±20°、透明度 0，0.3s），随后出现“第 N 张卡片已飞走”与“再拿一张”按钮；速度与位移都不足时卡片弹簧弹回原位。',
    promptEn:
      'After dragging and releasing: if the release velocity exceeds 500px/s or the offset exceeds 140px, the card flies out in the velocity direction (x ±420px, rotate ±20°, opacity 0, 0.3s), then a “card flown away” panel with a “Take another” button appears; otherwise the card springs back to place.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { width: 256px; height: 176px; display: grid; place-items: center; overflow: hidden; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: grab; user-select: none; touch-action: none; transition: transform .3s ease-in, opacity .3s ease-in; }
  .card.fly-right { transform: translateX(420px) rotate(20deg) !important; opacity: 0; }
  .card.fly-left { transform: translateX(-420px) rotate(-20deg) !important; opacity: 0; }
  .empty { display: none; width: 256px; border: 1px dashed #d4d4d4; border-radius: 16px; background: #fafafa; padding: 20px; text-align: center; }
  .btn { border: 0; background: #171717; color: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; font-weight: 600; cursor: pointer; margin-top: 12px; }
  #hint { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="stage">
      <div class="card" id="card">
        <p style="font-size:24px;color:#8b5cf6;margin:0">✈</p>
        <p style="font-weight:600;margin:8px 0 0">卡片抛掷 · 第 <span id="num">1</span> 张</p>
        <p style="font-size:12px;line-height:1.7;color:#737373">用力向左右一甩，卡片会飞出去；轻轻拖动则弹回原位。</p>
      </div>
      <div class="empty" id="empty">
        <p style="font-size:14px;color:#737373;margin:0">卡片已飞走</p>
        <button type="button" class="btn" onclick="resetCard()">再拿一张 →</button>
      </div>
    </div>
    <p id="hint">甩出阈值：速度 &gt; 500px/s 或位移 &gt; 140px</p>
  </div>
<script>
  var card = document.getElementById('card');
  var startX = 0, dx = 0, lastX = 0, lastT = 0, vel = 0, dragging = false, n = 1;
  card.addEventListener('pointerdown', function (e) { dragging = true; startX = e.clientX; lastX = e.clientX; lastT = performance.now(); card.style.transition = 'none'; card.setPointerCapture(e.pointerId); });
  card.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    vel = (e.clientX - lastX) / Math.max(1, now - lastT) * 1000;
    lastX = e.clientX; lastT = now;
    dx = e.clientX - startX;
    card.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx * 0.05) + 'deg) scale(1.05)';
  });
  card.addEventListener('pointerup', function () {
    dragging = false;
    card.style.transition = '';
    if (Math.abs(vel) > 500 || Math.abs(dx) > 140) {
      card.classList.add(dx >= 0 ? 'fly-right' : 'fly-left');
      setTimeout(function () {
        card.style.display = 'none';
        document.getElementById('empty').style.display = '';
      }, 300);
    } else {
      card.style.transform = '';
    }
    dx = 0; vel = 0;
  });
  function resetCard() {
    n += 1;
    document.getElementById('num').textContent = n;
    card.classList.remove('fly-right', 'fly-left');
    card.style.display = '';
    card.style.transform = '';
    document.getElementById('empty').style.display = 'none';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-elastic',
    componentCategory: '卡片与容器',
    interactionType: '物理回弹/惯性',
    titleZh: '卡片弹性拉伸',
    titleEn: 'Card Elastic',
    description: '左右拖动卡片像拉橡皮筋一样跟随手指，最多拉出 80px，松手弹簧弹回原位。',
    demoComponent: CardElastic,
    promptZh:
      '左右拖动卡片：它像被橡皮筋拉住一样跟随手指，越拉阻力越大（dragElastic 0.4），最大拉出 80px；松手后用 spring(stiffness:300, damping:15) 弹回原位，拖动时卡片放大到 1.03。',
    promptEn:
      'Drag the card left or right: it follows the finger like a rubber band, with growing resistance (dragElastic 0.4) up to 80px; on release it springs back with spring(stiffness:300, damping:15), and scales to 1.03 while dragging.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: grab; user-select: none; touch-action: pan-y; transition: transform .45s cubic-bezier(.34,1.56,.64,1); }
  .card.dragging { transition: none; transform: scale(1.03); }
  #hint { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card">
      <p style="font-size:24px;color:#10b981;margin:0">↔</p>
      <p style="font-weight:600;margin:8px 0 0">卡片弹性拉伸</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">左右拉我：像橡皮筋一样越拉越紧，最多拉出 80px，松手弹回。</p>
    </div>
    <p id="hint">拖拽范围 ±80px · 回弹 spring(300, 15)</p>
  </div>
<script>
  var card = document.getElementById('card');
  var startX = 0, dx = 0, dragging = false;
  function resist(x) { return 80 * (1 - Math.exp(-Math.abs(x) / 80)) * Math.sign(x); }
  card.addEventListener('pointerdown', function (e) { dragging = true; startX = e.clientX; card.classList.add('dragging'); card.setPointerCapture(e.pointerId); });
  card.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = resist(e.clientX - startX);
    card.style.transform = 'translateX(' + dx + 'px) scale(1.03)';
  });
  card.addEventListener('pointerup', function () {
    dragging = false;
    card.classList.remove('dragging');
    card.style.transform = '';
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
    id: 'card-squeeze',
    componentCategory: '卡片与容器',
    interactionType: '按压/点击反馈',
    titleZh: '卡片挤压',
    titleEn: 'Card Squeeze',
    description: '按下卡片时它在 120ms 内横向挤扁到 0.88、纵向拉长到 1.06，松手弹簧弹回原形。',
    demoComponent: CardSqueeze,
    promptZh:
      '按下卡片时，它在 120ms 内被横向挤扁（scaleX 0.88）同时纵向拉长（scaleY 1.06），像一块被捏住的软糖；松手后用 spring(stiffness:400, damping:16) 弹回原形；每次点击下方“已捏 N 次”计数加 1。',
    promptEn:
      'On press, the card is squeezed within 120ms: scaleX to 0.88 and scaleY to 1.06, like a squished gummy; on release it springs back with spring(stiffness:400, damping:16); each tap increments the “squeezed N times” counter below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; user-select: none; transition: transform .12s ease; }
  .card:active { transform: scaleX(.88) scaleY(1.06); }
  #count { font-size: 12px; color: #737373; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card">
      <p style="font-size:24px;color:#f43f5e;margin:0">●</p>
      <p style="font-weight:600;margin:8px 0 0">卡片挤压</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">按住我：卡片被横向挤扁、纵向拉长，像一块软糖；松手弹回原形。</p>
    </div>
    <p id="count">已捏 0 次</p>
  </div>
<script>
  var n = 0;
  document.getElementById('card').addEventListener('click', function () {
    n += 1;
    document.getElementById('count').textContent = '已捏 ' + n + ' 次';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-shuffle',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片洗牌',
    titleEn: 'Card Shuffle',
    description: '点“洗牌”时 4 张卡片随机打乱顺序，每张用 layout 动画平滑移动到新位置。',
    demoComponent: CardShuffle,
    promptZh:
      '点击“洗牌”按钮时，4 张卡片用 Fisher-Yates 算法随机打乱顺序，每张卡用 layout 动画在 0.4s 内平滑移动到新格子（spring stiffness:300, damping:25），下方文字实时显示打乱后的顺序。',
    promptEn:
      'On tapping “Shuffle”, the 4 cards are randomly reordered with the Fisher-Yates algorithm, and each card glides to its new slot over 0.4s with a layout animation (spring stiffness:300, damping:25); the order text below updates live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; width: 256px; }
  .cell { height: 64px; border-radius: 12px; display: grid; place-items: center; font-size: 14px; font-weight: 600; color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.1); transition: transform .4s cubic-bezier(.34,1.56,.64,1); }
  .btn { border: 0; background: #171717; color: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; font-weight: 600; cursor: pointer; margin-top: 12px; }
  #order { font-size: 12px; color: #737373; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div style="text-align:center">
    <div class="grid" id="grid">
      <div class="cell" style="background:#fb7185">设计规范</div>
      <div class="cell" style="background:#fbbf24">组件库</div>
      <div class="cell" style="background:#34d399">动效案例</div>
      <div class="cell" style="background:#38bdf8">上线清单</div>
    </div>
    <button type="button" class="btn" onclick="shuffle()">♻ 洗牌</button>
    <p id="order"></p>
  </div>
<script>
  var grid = document.getElementById('grid');
  function refreshOrder() {
    var names = [];
    grid.querySelectorAll('.cell').forEach(function (c) { names.push(c.textContent); });
    document.getElementById('order').textContent = '当前顺序：' + names.join(' → ');
  }
  function shuffle() {
    var cells = Array.prototype.slice.call(grid.children);
    var rects = cells.map(function (c) { return c.getBoundingClientRect(); });
    for (var i = cells.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = cells[i]; cells[i] = cells[j]; cells[j] = t;
    }
    cells.forEach(function (c) { grid.appendChild(c); });
    cells.forEach(function (c, i) {
      var r = c.getBoundingClientRect();
      var dx = rects[i].left - r.left;
      var dy = rects[i].top - r.top;
      c.style.transition = 'none';
      c.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      void c.offsetWidth;
      c.style.transition = '';
      c.style.transform = '';
    });
    refreshOrder();
  }
  refreshOrder();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-pop-in',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片弹出',
    titleEn: 'Card Pop In',
    description: '点按钮时卡片由 0.5 倍弹出到 1 倍，spring 带轻微过冲，再点收回。',
    demoComponent: CardPopIn,
    promptZh:
      '点击“弹出卡片”按钮时，卡片由 scale 0.5、透明度 0、y 20px 弹出到 scale 1、透明度 1、y 0，动画用 spring(stiffness:300, damping:15) 并带轻微过冲；点击“收回卡片”时卡片反向缩小淡出到 scale 0.5、透明度 0。',
    promptEn:
      'On tapping “Pop in”, the card pops from scale 0.5, opacity 0 and y 20px to scale 1, opacity 1 and y 0 with spring(stiffness:300, damping:15) and a slight overshoot; tapping “Hide” shrinks and fades it back to scale 0.5 and opacity 0.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { width: 256px; height: 176px; display: grid; place-items: center; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); opacity: 0; transform: scale(.5) translateY(20px); transition: transform .45s cubic-bezier(.34,1.56,.64,1), opacity .3s ease; pointer-events: none; }
  .card.show { opacity: 1; transform: scale(1) translateY(0); pointer-events: auto; }
  .btn { border: 0; background: #171717; color: #fff; border-radius: 999px; padding: 6px 16px; font-size: 12px; font-weight: 600; cursor: pointer; margin-top: 12px; }
</style>
</head>
<body>
  <div style="text-align:center">
    <div class="stage">
      <div class="card show" id="card">
        <p style="font-size:24px;color:#0ea5e9;margin:0">✦</p>
        <p style="font-weight:600;margin:8px 0 0">卡片弹出</p>
        <p style="font-size:12px;line-height:1.7;color:#737373">卡片从 0.5 倍大小弹出，带轻微过冲；点下方按钮可以收回再弹。</p>
      </div>
    </div>
    <button type="button" class="btn" id="btn" onclick="togglePop()">收回卡片</button>
  </div>
<script>
  function togglePop() {
    var card = document.getElementById('card');
    var show = card.classList.toggle('show');
    document.getElementById('btn').textContent = show ? '收回卡片' : '弹出卡片';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-grid-expand',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '卡片网格展开',
    titleEn: 'Card Grid Expand',
    description: '点击网格中的一张卡片，它横跨两列展开并显示详情，其余卡片平滑让位，再点收起。',
    demoComponent: CardGridExpand,
    promptZh:
      '点击两列网格中的一张卡片时，它在 0.35s 内横跨两列展开（grid-column: span 2）并显示详情文字，其余卡片用 layout 动画平滑让位（spring stiffness:300, damping:25）；再次点击该卡片时收起回单列，详情文字隐藏。',
    promptEn:
      'On tapping a card in the two-column grid, it expands across both columns (grid-column: span 2) over 0.35s and reveals its detail text, while the other cards make room with a layout animation (spring stiffness:300, damping:25); tapping it again collapses it back to one column and hides the detail.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; width: 256px; }
  .cell { border-radius: 12px; padding: 12px; color: #fff; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.1); transition: all .35s cubic-bezier(.34,1.56,.64,1); }
  .cell.open { grid-column: span 2; }
  .cell .detail { display: none; font-size: 12px; line-height: 1.7; color: rgba(255,255,255,.85); margin: 4px 0 0; }
  .cell.open .detail { display: block; }
  .cell .hint { font-size: 12px; color: rgba(255,255,255,.7); margin: 4px 0 0; }
  .cell.open .hint { display: none; }
</style>
</head>
<body>
  <div class="grid">
    <div class="cell" style="background:#fb7185" onclick="expand(this)"><p style="font-size:14px;font-weight:600;margin:0">设计规范</p><p class="detail">包含色彩、字体、间距与圆角的完整规范文档。</p><p class="hint">点击展开详情 →</p></div>
    <div class="cell" style="background:#fbbf24" onclick="expand(this)"><p style="font-size:14px;font-weight:600;margin:0">组件库</p><p class="detail">42 个常用组件，支持主题切换与暗色模式。</p><p class="hint">点击展开详情 →</p></div>
    <div class="cell" style="background:#34d399" onclick="expand(this)"><p style="font-size:14px;font-weight:600;margin:0">动效案例</p><p class="detail">105 个可运行的交互效果，附提示词与代码。</p><p class="hint">点击展开详情 →</p></div>
    <div class="cell" style="background:#38bdf8" onclick="expand(this)"><p style="font-size:14px;font-weight:600;margin:0">上线清单</p><p class="detail">发布前逐项核对的检查表，含回滚预案。</p><p class="hint">点击展开详情 →</p></div>
  </div>
<script>
  function expand(cell) {
    var wasOpen = cell.classList.contains('open');
    document.querySelectorAll('.cell').forEach(function (c) { c.classList.remove('open'); });
    if (!wasOpen) cell.classList.add('open');
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-corner-fold',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片角折',
    titleEn: 'Card Corner Fold',
    description: '悬停时卡片右上角在 0.25s 内折起一个 40px 三角形折角，露出浅灰内页，移出后收回。',
    demoComponent: CardCornerFold,
    promptZh:
      '鼠标悬停在卡片上时，右上角在 0.25s 内折起一个 40px 的三角形折角（easeOut）：折角面为浅灰色内页，同时露出一道 40px 的灰色折痕斜边；鼠标移出后折角在 0.25s 内收回，卡片恢复平整。',
    promptEn:
      'On hover, a 40px triangular dog-ear folds up at the top-right corner over 0.25s with easeOut: the folded face shows a light-grey inner page and a 40px grey crease edge; on mouse leave the fold retracts over 0.25s and the card is flat again.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; }
  .fold { position: absolute; right: 0; top: 0; width: 0; height: 0; background: #f5f5f5; clip-path: polygon(100% 0, 0 0, 100% 100%); transition: width .25s ease-out, height .25s ease-out; }
  .crease { position: absolute; right: 0; top: 0; width: 0; height: 0; border-bottom: 40px solid #d4d4d4; border-left: 40px solid transparent; opacity: 0; transition: opacity .25s ease-out; }
  .card:hover .fold { width: 40px; height: 40px; }
  .card:hover .crease { opacity: 1; }
</style>
</head>
<body>
  <div class="card">
    <div class="fold"></div>
    <div class="crease"></div>
    <p style="font-size:24px;color:#404040;margin:0">✎</p>
    <p style="font-weight:600;margin:8px 0 0">卡片角折</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">悬停时右上角折起一个 40px 的三角形折角，露出浅灰内页；移出后 0.25s 收回。</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-image-reveal',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片图片揭开',
    titleEn: 'Card Image Reveal',
    description: '悬停时图片上的遮罩在 0.4s 内向上滑走，露出完整图片与标题，移出后滑回盖住。',
    demoComponent: CardImageReveal,
    promptZh:
      '卡片图片区默认被深色遮罩盖住，只显示“悬停揭开图片”；鼠标悬停时遮罩在 0.4s 内向上滑走（y -100%，缓动 easeInOut），露出下方完整的图片与标题；鼠标移出后遮罩在 0.4s 内滑回盖住图片。',
    promptEn:
      'The card image is covered by a dark overlay showing only “Hover to reveal”; on hover the overlay slides up (y -100%) over 0.4s with easeInOut, revealing the full image and title; on mouse leave it slides back down over 0.4s to cover the image again.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; }
  .img { position: relative; height: 144px; overflow: hidden; background: linear-gradient(135deg, #22d3ee, #3b82f6, #4f46e5); }
  .img .pic { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; }
  .cover { position: absolute; inset: 0; background: #171717; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; transition: transform .4s ease-in-out; }
  .card:hover .cover { transform: translateY(-100%); }
</style>
</head>
<body>
  <div class="card">
    <div class="img">
      <div class="pic"><p style="font-size:36px;margin:0">◍</p><p style="font-size:14px;font-weight:600;margin:8px 0 0">深海蓝洞</p><p style="font-size:12px;opacity:.8;margin:2px 0 0">水下 40 米的静谧世界</p></div>
      <div class="cover"><p style="font-size:24px;margin:0">▣</p><p style="font-size:12px;font-weight:600;margin:8px 0 0">悬停揭开图片</p></div>
    </div>
    <div style="padding:16px">
      <p style="font-size:14px;font-weight:600;margin:0">深海蓝洞</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">遮罩在 0.4s 内向上滑走，露出完整图片；移出后滑回盖住。</p>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-spin',
    componentCategory: '卡片与容器',
    interactionType: '形变/变形',
    titleZh: '卡片旋转',
    titleEn: 'Card Spin',
    description: '每次点击卡片整卡顺时针旋转 360°，0.7s 完成，旋转圈数累计显示。',
    demoComponent: CardSpin,
    promptZh:
      '每次点击卡片，整卡绕中心顺时针旋转 360°，0.7s 完成，缓动 easeInOut；旋转角度累计叠加（第 N 次点击旋转到 N×360°），下方文字实时显示已旋转圈数。',
    promptEn:
      'Each tap rotates the whole card 360° clockwise around its center over 0.7s with easeInOut; the rotation accumulates (the Nth tap ends at N×360°), and the text below shows the total number of spins.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; user-select: none; transition: transform .7s ease-in-out; }
  #count { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card" onclick="spin()">
      <p style="font-size:24px;color:#0ea5e9;margin:0">↻</p>
      <p style="font-weight:600;margin:8px 0 0">卡片旋转</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">点击卡片，整卡顺时针转一圈（360°，0.7s），再点再转。</p>
    </div>
    <p id="count">已旋转 0 圈</p>
  </div>
<script>
  var spins = 0;
  function spin() {
    spins += 1;
    document.getElementById('card').style.transform = 'rotate(' + (spins * 360) + 'deg)';
    document.getElementById('count').textContent = '已旋转 ' + spins + ' 圈';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-bounce',
    componentCategory: '卡片与容器',
    interactionType: '物理回弹/惯性',
    titleZh: '卡片弹跳',
    titleEn: 'Card Bounce',
    description: '点击卡片时它向上弹起，y 按 0 → -28 → 0 → -12 → 0 衰减跳动，0.55s 停稳。',
    demoComponent: CardBounce,
    promptZh:
      '点击卡片时它向上弹起：y 轴位移按 0 → -28px → 0 → -12px → 0 衰减跳动，全程 0.55s、缓动 easeOut，落地时阴影同步收紧再松开；每次点击重新触发一轮弹跳，下方计数加 1。',
    promptEn:
      'On tap, the card bounces upward: its y offset follows 0 to -28px to 0 to -12px to 0 with decreasing height over 0.55s with easeOut, and its shadow tightens and loosens in sync with the landings; each tap retriggers a bounce and increments the counter below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); cursor: pointer; user-select: none; }
  .card.bounce { animation: bounce .55s ease-out; }
  @keyframes bounce { 0% { transform: translateY(0); } 30% { transform: translateY(-28px); } 55% { transform: translateY(0); } 75% { transform: translateY(-12px); } 100% { transform: translateY(0); } }
  #count { font-size: 12px; color: #a3a3a3; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card" onclick="bounce()">
      <p style="font-size:24px;color:#10b981;margin:0">●</p>
      <p style="font-weight:600;margin:8px 0 0">卡片弹跳</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">点击卡片，它会向上弹起再落下，第二次弹起更矮，0.55s 停稳。</p>
    </div>
    <p id="count">已弹跳 0 次</p>
  </div>
<script>
  var n = 0;
  function bounce() {
    var card = document.getElementById('card');
    card.classList.remove('bounce');
    void card.offsetWidth;
    card.classList.add('bounce');
    n += 1;
    document.getElementById('count').textContent = '已弹跳 ' + n + ' 次';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-avatar-stack',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片头像叠加',
    titleEn: 'Card Avatar Stack',
    description: '5 个头像默认以 12px 间距重叠，悬停时在 0.25s 内散开到 32px 间距并显示成员数。',
    demoComponent: CardAvatarStack,
    promptZh:
      '卡片内 5 个圆形头像默认以 12px 间距重叠成一排；鼠标悬停在头像区时，头像在 0.25s 内散开到 32px 间距（spring stiffness:300, damping:20），同时右侧淡入“+5 位成员”文字；鼠标移出后头像收拢回 12px 间距、文字淡出。',
    promptEn:
      'Five round avatars inside the card overlap in a row with 12px spacing; on hovering the avatar area they spread to 32px spacing over 0.25s (spring stiffness:300, damping:20) while “+5 members” fades in on the right; on mouse leave they close back to 12px spacing and the text fades out.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .avatars { position: relative; height: 36px; width: 176px; margin-top: 16px; cursor: pointer; }
  .av { position: absolute; left: 50%; margin-left: -18px; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: #fff; border: 2px solid #fff; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
  .avatars .av:nth-child(1) { transform: translateX(-24px); }
  .avatars .av:nth-child(2) { transform: translateX(-12px); }
  .avatars .av:nth-child(3) { transform: translateX(0); }
  .avatars .av:nth-child(4) { transform: translateX(12px); }
  .avatars .av:nth-child(5) { transform: translateX(24px); }
  .avatars:hover .av:nth-child(1) { transform: translateX(-64px); }
  .avatars:hover .av:nth-child(2) { transform: translateX(-32px); }
  .avatars:hover .av:nth-child(3) { transform: translateX(0); }
  .avatars:hover .av:nth-child(4) { transform: translateX(32px); }
  .avatars:hover .av:nth-child(5) { transform: translateX(64px); }
  .more { font-size: 12px; color: #a3a3a3; opacity: 0; transition: opacity .25s ease; white-space: nowrap; }
  .row:hover .more { opacity: 1; }
  .row { display: flex; align-items: center; gap: 8px; }
</style>
</head>
<body>
  <div class="card">
    <p style="font-weight:600;margin:0">设计周刊编辑部</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">每周三更新，由 5 位编辑共同维护。</p>
    <div class="row">
      <div class="avatars">
        <span class="av" style="background:#fb7185">林</span>
        <span class="av" style="background:#fbbf24">陈</span>
        <span class="av" style="background:#34d399">王</span>
        <span class="av" style="background:#38bdf8">李</span>
        <span class="av" style="background:#a78bfa">赵</span>
      </div>
      <span class="more">+5 位成员</span>
    </div>
    <p style="font-size:12px;color:#a3a3a3;margin:8px 0 0">悬停头像区，头像散开并显示成员数</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
