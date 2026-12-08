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
import CardHolographicFoil from '../demos/cards/CardHolographicFoil';
import CardSpinningBorder from '../demos/cards/CardSpinningBorder';
import CardSiblingBlur from '../demos/cards/CardSiblingBlur';
import CardSlideUpReveal from '../demos/cards/CardSlideUpReveal';
import CardBookOpen from '../demos/cards/CardBookOpen';
import CardGlitch from '../demos/cards/CardGlitch';
import CardNeonGlow from '../demos/cards/CardNeonGlow';
import CardTicketFlip from '../demos/cards/CardTicketFlip';
import CardLiquidBlob from '../demos/cards/CardLiquidBlob';
import CardElasticLift from '../demos/cards/CardElasticLift';
import CardTabSwitch from '../demos/cards/CardTabSwitch';
import CardLikeBurst from '../demos/cards/CardLikeBurst';
import CardFlipClock from '../demos/cards/CardFlipClock';
import CardHorizontalAccordion from '../demos/cards/CardHorizontalAccordion';
import CardThemeSwitch from '../demos/cards/CardThemeSwitch';
import CardDragSnap from '../demos/cards/CardDragSnap';
import CardVerticalSwipe from '../demos/cards/CardVerticalSwipe';
import CardExpandFullscreen from '../demos/cards/CardExpandFullscreen';
import CardJellyBounce from '../demos/cards/CardJellyBounce';
import CardDoubleTapZoom from '../demos/cards/CardDoubleTapZoom';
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
  {
    id: 'card-holographic-foil',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '全息箔片卡片',
    titleEn: 'Holographic Foil Card',
    description: '深色卡面悬停时一道彩虹全息箔光沿对角线扫过，3s 循环流动，卡片同步上浮 6px。',
    demoComponent: CardHolographicFoil,
    promptZh:
      '鼠标悬停在深色卡片上时，一层彩虹全息渐变（透明 → 青 → 白 → 粉 → 透明，background-size 300%）在 3s 内沿对角线从 0% 扫到 200%，linear 无限循环；同时卡片用 spring(stiffness:260, damping:20) 上浮 6px；鼠标移出后箔光在 0.3s 内淡出、卡片回落。',
    promptEn:
      'On hover over the dark card, a rainbow holographic gradient layer (transparent → cyan → white → pink → transparent, background-size 300%) sweeps diagonally from 0% to 200% over 3s, looping linearly; the card also rises 6px with spring(stiffness:260, damping:20); on mouse leave the foil fades out within 0.3s and the card settles back.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border-radius: 16px; background: #171717; color: #fff; padding: 20px; overflow: hidden; box-shadow: 0 16px 32px rgba(0,0,0,.25); transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  .card:hover { transform: translateY(-6px); }
  .foil { position: absolute; inset: 0; opacity: 0; transition: opacity .3s ease; background: linear-gradient(125deg, transparent 0%, rgba(0,255,204,.35) 25%, rgba(255,255,255,.45) 50%, rgba(255,110,196,.35) 75%, transparent 100%); background-size: 300% 300%; pointer-events: none; }
  .card:hover .foil { opacity: 1; animation: holo 3s linear infinite; }
  @keyframes holo { 0% { background-position: 0% 0%; } 100% { background-position: 200% 200%; } }
</style>
</head>
<body>
  <div class="card">
    <div class="foil"></div>
    <p style="position:relative;font-size:11px;letter-spacing:2px;opacity:.7">HOLOGRAPHIC</p>
    <p style="position:relative;font-size:18px;font-weight:700;margin-top:32px">全息箔片卡片</p>
    <p style="position:relative;font-size:12px;line-height:1.7;opacity:.75">悬停时彩虹箔光在 3s 内沿对角线扫过卡面，移出后 0.3s 淡出。</p>
  </div>
</body>
</html>`,
    sourceUrl: 'https://uiverse.io/PriyanshuGupta28/nasty-otter-89',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-spinning-border',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '旋转边框光卡片',
    titleEn: 'Spinning Border Light Card',
    description: '悬停时一束锥形渐变蓝光沿卡片边框旋转，每 2s 转一圈，移出后光束在 0.25s 内淡出。',
    demoComponent: CardSpinningBorder,
    promptZh:
      '卡片外框是一层锥形渐变（conic-gradient：透明 → #38bdf8 40° → 透明），默认透明度 0；鼠标悬停时光束在 0.25s 内淡入，并以 linear 匀速沿边框旋转，每 2s 转一圈无限循环；内层卡片用 2px 内边距盖住中心，只留边框光可见；鼠标移出后光束淡出。',
    promptEn:
      'The card frame is a conic gradient layer (transparent → #38bdf8 at 40° → transparent) with opacity 0 by default; on hover the light beam fades in within 0.25s and rotates around the border at a linear speed, one full turn every 2s, looping forever; the inner card covers the center with 2px padding so only the border light shows; on mouse leave the beam fades out.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .frame { position: relative; width: 256px; height: 176px; border-radius: 16px; background: #171717; padding: 2px; overflow: hidden; box-shadow: 0 16px 32px rgba(0,0,0,.2); }
  .beam { position: absolute; inset: -120px; background: conic-gradient(from 0deg, transparent 0deg, #38bdf8 40deg, transparent 100deg); opacity: 0; transition: opacity .25s ease; }
  .frame:hover .beam { opacity: 1; animation: spin 2s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .inner { position: relative; height: 100%; border-radius: 14px; background: #171717; color: #fff; padding: 20px; }
</style>
</head>
<body>
  <div class="frame">
    <div class="beam"></div>
    <div class="inner">
      <p style="font-size:24px;color:#38bdf8;margin:0">◍</p>
      <p style="font-weight:600;margin:8px 0 0">旋转边框光卡片</p>
      <p style="font-size:12px;line-height:1.7;color:#a3a3a3">悬停时一束蓝光沿边框旋转，每 2s 转一圈；移出后 0.25s 淡出。</p>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: 'https://godrichstory.com/en/posts/css-card-hover/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-sibling-blur',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片兄弟模糊聚焦',
    titleEn: 'Sibling Blur Focus Card',
    description: '悬停其中一张小卡片时它放大 1.06 浮起，其余兄弟卡片在 0.3s 内模糊 3px 并变暗。',
    demoComponent: CardSiblingBlur,
    promptZh:
      '三张小卡片并排：鼠标悬停其中一张时，该卡在 0.3s 内放大到 1.06、上浮 4px（easeOut）；其余两张卡片同步模糊 3px、亮度降到 0.6、透明度降到 0.55；鼠标移出后所有卡片在 0.3s 内恢复原状；键盘聚焦时同样触发。',
    promptEn:
      'Three small cards sit side by side: hovering one scales it to 1.06 and lifts it 4px over 0.3s (easeOut); the other two blur by 3px, dim to brightness 0.6 and fade to opacity 0.55 at the same time; on mouse leave all cards return to normal within 0.3s; keyboard focus triggers the same effect.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 12px; }
  .mini { width: 88px; height: 128px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 8px 20px rgba(0,0,0,.08); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; font-size: 12px; font-weight: 500; cursor: pointer; transition: transform .3s ease-out, filter .3s ease-out, opacity .3s ease-out; }
  .row:hover .mini { filter: blur(3px) brightness(.6); opacity: .55; }
  .row .mini:hover { transform: scale(1.06) translateY(-4px); filter: blur(0) brightness(1); opacity: 1; }
  .dot { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: #fff; font-size: 16px; }
</style>
</head>
<body>
  <div class="row">
    <div class="mini"><span class="dot" style="background:#fb7185">✦</span>设计规范</div>
    <div class="mini"><span class="dot" style="background:#fbbf24">▣</span>组件库</div>
    <div class="mini"><span class="dot" style="background:#34d399">♪</span>动效案例</div>
  </div>
  <p style="font-size:12px;color:#737373;text-align:center;margin-top:16px">悬停一张卡片，其余卡片模糊 3px 变暗</p>
</body>
</html>`,
    sourceUrl: 'https://codefronts.com/motion/css-card-hover-effects/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-slide-up-reveal',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片滑动上浮详情',
    titleEn: 'Slide-Up Reveal Card',
    description: '悬停时底部详情条在 0.35s 内从卡片下方滑入，图片区同步下沉 8px 露出更多画面。',
    demoComponent: CardSlideUpReveal,
    promptZh:
      '卡片默认只显示图片与标题，详情条藏在卡片底部外（translateY 72px、透明度 0.85）；鼠标悬停时详情条在 0.35s 内上滑到 translateY 0、透明度 1（easeOut），同时图片区下沉 8px；鼠标移出后详情条滑回、图片复位。',
    promptEn:
      'The card shows only its image and title by default, with the detail sheet hidden below the card edge (translateY 72px, opacity 0.85); on hover the sheet slides up to translateY 0 and opacity 1 over 0.35s (easeOut) while the image area sinks 8px; on mouse leave the sheet slides back down and the image returns.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; height: 176px; border-radius: 16px; overflow: hidden; box-shadow: 0 16px 32px rgba(0,0,0,.2); cursor: pointer; }
  .img { position: absolute; inset: 0; display: grid; place-items: center; font-size: 48px; color: rgba(255,255,255,.9); background: linear-gradient(135deg, #38bdf8, #6366f1, #8b5cf6); transition: transform .35s ease-out; }
  .sheet { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(255,255,255,.95); padding: 16px; transform: translateY(72px); opacity: .85; transition: transform .35s ease-out, opacity .35s ease-out; }
  .card:hover .sheet { transform: translateY(0); opacity: 1; }
  .card:hover .img { transform: translateY(8px); }
</style>
</head>
<body>
  <div class="card">
    <div class="img">☀</div>
    <div class="sheet">
      <p style="font-size:14px;font-weight:600;margin:0">落日海滩 · 马尔代夫</p>
      <p style="font-size:12px;line-height:1.6;color:#737373;margin:4px 0 0">白沙滩、浮潜与日落帆船，三日自由行 ¥4,299 起。</p>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-book-open',
    componentCategory: '卡片与容器',
    interactionType: '形变/变形',
    titleZh: '卡片书页翻开',
    titleEn: 'Book Open Card',
    description: '点击封面，封面绕左侧书脊在 0.7s 内翻开 -150° 露出内页文字，再点合上。',
    demoComponent: CardBookOpen,
    promptZh:
      '点击封面时，封面绕左侧书脊（transform-origin: left center）在 0.7s 内绕 Y 轴翻开到 -150°，缓动 cubic-bezier(.22,1,.36,1)，露出下方米色内页与第一章文字；再次点击时封面沿原路合回 0°；容器设置 perspective 1000px 以呈现 3D 纵深。',
    promptEn:
      'On tap, the cover rotates around the left spine (transform-origin: left center) to -150° around the Y axis over 0.7s with cubic-bezier(.22,1,.36,1), revealing the cream inner page and the first chapter text; tapping again closes it back to 0°; the container uses perspective 1000px for 3D depth.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; perspective: 1000px; }
  .book { position: relative; width: 256px; height: 176px; }
  .page { position: absolute; inset: 0; border: 1px solid #e5e5e5; border-radius: 4px 16px 16px 4px; background: #fffbeb; padding: 20px; box-shadow: 0 12px 28px rgba(0,0,0,.15); }
  .cover { position: absolute; inset: 0; border-radius: 4px 16px 16px 4px; background: #4f46e5; color: #fff; padding: 20px; cursor: pointer; box-shadow: 0 12px 28px rgba(0,0,0,.2); transform-origin: left center; transition: transform .7s cubic-bezier(.22,1,.36,1); }
  .book.open .cover { transform: rotateY(-150deg); }
</style>
</head>
<body>
  <div class="book" id="book">
    <div class="page">
      <p style="font-size:14px;font-weight:600;margin:0">第一章 · 启程</p>
      <p style="font-size:12px;line-height:1.7;color:#737373">清晨六点，列车穿过雾气弥漫的山谷，窗外的第一缕阳光正好落在书页上。</p>
    </div>
    <div class="cover" onclick="document.getElementById('book').classList.toggle('open')">
      <p style="font-size:24px;margin:0">❦</p>
      <p style="font-size:18px;font-weight:700;margin-top:48px">雾中山谷</p>
      <p style="font-size:12px;opacity:.75">点击翻开封面</p>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-glitch',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片故障闪烁',
    titleEn: 'Glitch Card',
    description: '悬停时标题分裂成红、青两层错位残影并以 0.12s 间隔抖动，扫描线 0.9s 扫过卡面。',
    demoComponent: CardGlitch,
    promptZh:
      '鼠标悬停在深色卡片上时，标题上方叠加红、青两层相同文字残影，分别用 clip-path 切片并以 0.12s 间隔、steps(2) 逐帧抖动错位 ±4px；同时一条 2px 青色扫描线在 0.9s 内从卡片顶部匀速扫到底部无限循环；鼠标移出后残影与扫描线立即消失。',
    promptEn:
      'On hover over the dark card, two red and cyan copies of the title appear above it, sliced by clip-path and jittering ±4px in 0.12s steps(2) frame steps; at the same time a 2px cyan scanline sweeps from the top of the card to the bottom over 0.9s, looping forever; on mouse leave the ghosts and the scanline disappear immediately.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; border-radius: 16px; border: 1px solid #262626; background: #171717; color: #fff; padding: 20px; overflow: hidden; }
  .title { position: relative; font-size: 18px; font-weight: 700; }
  .ghost { position: absolute; left: 0; top: 0; opacity: 0; pointer-events: none; }
  .card:hover .ghost.r { opacity: 1; color: #f43f5e; animation: ga .12s steps(2) infinite; }
  .card:hover .ghost.c { opacity: 1; color: #22d3ee; animation: gb .12s steps(2) infinite; }
  @keyframes ga { 0% { transform: translate(0,0); clip-path: inset(0 0 55% 0); } 50% { transform: translate(-4px,2px); clip-path: inset(10% 0 40% 0); } 100% { transform: translate(3px,-1px); clip-path: inset(45% 0 15% 0); } }
  @keyframes gb { 0% { transform: translate(0,0); clip-path: inset(55% 0 0 0); } 50% { transform: translate(4px,-2px); clip-path: inset(20% 0 55% 0); } 100% { transform: translate(-3px,1px); clip-path: inset(0 0 75% 0); } }
  .scan { position: absolute; left: 0; top: 0; height: 2px; width: 100%; background: rgba(34,211,238,.7); opacity: 0; }
  .card:hover .scan { opacity: 1; animation: scan .9s linear infinite; }
  @keyframes scan { from { top: 0; } to { top: 100%; } }
</style>
</head>
<body>
  <div class="card">
    <div class="scan"></div>
    <div class="title">卡片故障闪烁<span class="ghost r">卡片故障闪烁</span><span class="ghost c">卡片故障闪烁</span></div>
    <p style="font-size:12px;line-height:1.7;color:#a3a3a3">悬停时标题分裂成红、青两层错位残影，每 0.12s 抖动一次。</p>
    <p style="font-family:monospace;font-size:11px;color:#34d399">ERR_0x3F // SIGNAL LOST</p>
  </div>
</body>
</html>`,
    sourceUrl: 'https://codefronts.com/motion/css-card-hover-effects/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-neon-glow',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片霓虹辉光',
    titleEn: 'Neon Glow Card',
    description: '悬停时卡片边框亮起霓虹粉光晕，辉光以 1.2s 为周期呼吸明暗，移出后 0.3s 熄灭。',
    demoComponent: CardNeonGlow,
    promptZh:
      '卡片默认是深色底、灰色边框；鼠标悬停时边框变为霓虹粉（rgba(236,72,153,.9)），box-shadow 光晕在 1.2s 内从 12px 呼吸到 32px 再回到 12px（easeInOut 无限循环），图标带 8px 粉色投影；鼠标移出后光晕与边框在 0.3s 内熄灭回灰。',
    promptEn:
      'The card starts dark with a gray border; on hover the border turns neon pink (rgba(236,72,153,.9)) and the box-shadow glow breathes from 12px to 32px and back over 1.2s (easeInOut, looping forever), with an 8px pink drop shadow on the icon; on mouse leave the glow and border fade back to gray within 0.3s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #404040; border-radius: 16px; background: #0a0a0a; color: #fff; padding: 20px; transition: border-color .3s ease, box-shadow .3s ease; }
  .card:hover { border-color: rgba(236,72,153,.9); animation: breathe 1.2s ease-in-out infinite; }
  @keyframes breathe { 0%,100% { box-shadow: 0 0 12px rgba(236,72,153,.8); } 50% { box-shadow: 0 0 32px rgba(236,72,153,.9); } }
  .icon { font-size: 24px; color: #ec4899; filter: drop-shadow(0 0 8px rgba(236,72,153,.9)); }
</style>
</head>
<body>
  <div class="card">
    <p class="icon" style="margin:0">✦</p>
    <p style="font-weight:600;margin:12px 0 0">卡片霓虹辉光</p>
    <p style="font-size:12px;line-height:1.7;color:#a3a3a3">悬停点亮霓虹粉边框，辉光以 1.2s 为周期呼吸明暗；移出后 0.3s 熄灭。</p>
    <p style="font-family:monospace;font-size:11px;color:rgba(236,72,153,.8)">OPEN 24H · NEON DISTRICT</p>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-ticket-flip',
    componentCategory: '卡片与容器',
    interactionType: '形变/变形',
    titleZh: '卡片票据翻转',
    titleEn: 'Ticket Flip Card',
    description: '点击票据卡片绕 Y 轴翻转 180°（0.6s），正面是活动票根，背面是二维码核验区。',
    demoComponent: CardTicketFlip,
    promptZh:
      '点击票据卡片时，整卡绕 Y 轴从 0° 翻转到 180°，时长 0.6s，缓动 cubic-bezier(.4,0,.2,1)；正反两面设置 backface-visibility:hidden，背面预先 rotateY(180deg)；正面是紫色渐变票根（含座位号与虚线票根边），背面是白色二维码核验区；再次点击翻回 0°。',
    promptEn:
      'On tap, the ticket card rotates around the Y axis from 0° to 180° over 0.6s with cubic-bezier(.4,0,.2,1); both faces use backface-visibility:hidden and the back face is pre-rotated 180°; the front is a violet gradient ticket stub (with seat number and a dashed stub edge) and the back is a white QR verification area; tapping again flips it back to 0°.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; perspective: 900px; }
  .ticket { position: relative; width: 288px; height: 160px; transform-style: preserve-3d; transition: transform .6s cubic-bezier(.4,0,.2,1); cursor: pointer; }
  .ticket.flipped { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; border-radius: 16px; padding: 20px; backface-visibility: hidden; box-shadow: 0 12px 28px rgba(0,0,0,.15); }
  .front { background: linear-gradient(135deg, #7c3aed, #d946ef); color: #fff; }
  .back { background: #fff; border: 1px solid #e5e5e5; transform: rotateY(180deg); display: grid; place-items: center; text-align: center; }
  .qr { width: 64px; height: 64px; background: #171717; border-radius: 8px; display: grid; place-items: center; color: #fff; font-size: 10px; }
</style>
</head>
<body>
  <div class="ticket" id="ticket" onclick="this.classList.toggle('flipped')">
    <div class="face front">
      <p style="font-size:11px;letter-spacing:2px;opacity:.8;margin:0">UIVERSE CONF 2025</p>
      <p style="font-size:18px;font-weight:700;margin:12px 0 0">未来网页大会</p>
      <p style="font-size:12px;opacity:.8">11 月 5 日 · 10:00 入场 · 座位 A23</p>
      <p style="border-top:2px dashed rgba(255,255,255,.5);margin:16px 0 0;padding-top:8px;font-size:11px">点击翻到背面核验 →</p>
    </div>
    <div class="face back">
      <div><div class="qr">QR</div><p style="font-size:12px;font-weight:600;margin:8px 0 0">扫码入场核验</p><p style="font-size:11px;color:#a3a3a3;margin:4px 0 0">票号 UV-2025-1123</p></div>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: 'https://UIVERSE.IO/Pankaj-Meharchandani/rare-pug-61',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-liquid-blob',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片液态光斑',
    titleEn: 'Liquid Blob Card',
    description: '鼠标在卡片内移动时，一团模糊的彩色光斑用弹簧跟随光标，移出后 0.25s 淡出。',
    demoComponent: CardLiquidBlob,
    promptZh:
      '鼠标进入卡片时，一团 120px 直径的彩色渐变光斑（sky → violet → pink，blur 24px）淡入到透明度 0.7；鼠标移动时光斑中心用 spring(stiffness:200, damping:20) 跟随光标；鼠标移出卡片后光斑在 0.25s 内淡出到透明度 0。',
    promptEn:
      'On mouse enter, a 120px color-gradient blob (sky → violet → pink, blur 24px) fades in to opacity 0.7; as the mouse moves, the blob center follows the cursor with spring(stiffness:200, damping:20); on mouse leave the blob fades out to opacity 0 within 0.25s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { position: relative; width: 256px; height: 176px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .blob { position: absolute; left: 0; top: 0; width: 120px; height: 120px; border-radius: 50%; background: linear-gradient(135deg, #38bdf8, #a78bfa, #f472b6); filter: blur(24px); opacity: 0; transition: opacity .25s ease; pointer-events: none; }
  .card:hover .blob { opacity: .7; }
</style>
</head>
<body>
  <div class="card" id="card">
    <div class="blob" id="blob"></div>
    <p style="position:relative;font-size:24px;margin:0">◍</p>
    <p style="position:relative;font-weight:600;margin:8px 0 0">卡片液态光斑</p>
    <p style="position:relative;font-size:12px;line-height:1.7;color:#737373">把鼠标移进来，一团彩色光斑会跟随光标；移出后 0.25s 淡出。</p>
  </div>
<script>
  var card = document.getElementById('card');
  var blob = document.getElementById('blob');
  card.addEventListener('mousemove', function (e) {
    var r = card.getBoundingClientRect();
    blob.style.transform = 'translate(' + (e.clientX - r.left - 60) + 'px,' + (e.clientY - r.top - 60) + 'px)';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://uiverse.io/srinivasaiml/cowardly-bobcat-34',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-elastic-lift',
    componentCategory: '卡片与容器',
    interactionType: '物理回弹/惯性',
    titleZh: '卡片弹性抬升',
    titleEn: 'Elastic Lift Card',
    description: '悬停时卡片以弹性曲线上浮 12px 并带轻微过冲，按下时下沉 2px 再弹回。',
    demoComponent: CardElasticLift,
    promptZh:
      '鼠标悬停在卡片上时，卡片以 spring(stiffness:260, damping:12) 上浮 12px 并放大到 1.02，阴影加深到 0 24px 40px rgba(0,0,0,.16)，弹簧欠阻尼带来轻微过冲；按下时卡片下沉 2px、缩小到 0.98；鼠标移出后弹簧回落到原位。',
    promptEn:
      'On hover, the card rises 12px and scales to 1.02 with spring(stiffness:260, damping:12), its shadow deepening to 0 24px 40px rgba(0,0,0,.16), the underdamped spring adding a slight overshoot; on press it sinks 2px and shrinks to 0.98; on mouse leave the spring settles it back to its resting position.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,.08); transition: transform .45s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease; }
  .card:hover { transform: translateY(-12px) scale(1.02); box-shadow: 0 24px 40px rgba(0,0,0,.16); }
  .card:active { transform: translateY(-2px) scale(.98); }
</style>
</head>
<body>
  <div class="card">
    <p style="font-size:24px;color:#8b5cf6;margin:0">⇪</p>
    <p style="font-weight:600;margin:8px 0 0">卡片弹性抬升</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">悬停时卡片以弹性曲线上浮 12px，带轻微过冲；按下时下沉 2px 再弹回。</p>
    <p style="margin-top:12px"><span style="background:#f5f3ff;color:#7c3aed;border-radius:999px;padding:4px 12px;font-size:11px">spring(260, 12) · 过冲回弹</span></p>
  </div>
</body>
</html>`,
    sourceUrl: 'https://codefronts.com/motion/css-card-hover-effects/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-tab-switch',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片标签切换',
    titleEn: 'Card Tab Switch',
    description: '点顶部标签切换卡片内容区，新内容在 0.25s 内由下方淡入，旧内容上滑淡出，下划线滑动跟随。',
    demoComponent: CardTabSwitch,
    promptZh:
      '点击卡片顶部的“概览 / 详情 / 评价”标签时，旧内容在 0.25s 内上滑 16px 并淡出，新内容由下方 16px 处淡入（easeOut），两者用 mode="wait" 串行切换不重叠；选中标签下方的 2px 蓝色下划线在 0.25s 内滑动到新标签下方；标签文字颜色过渡 0.2s。',
    promptEn:
      'On tapping the “概览 / 详情 / 评价” tabs at the top of the card, the old content slides up 16px and fades out over 0.25s while the new content fades in from 16px below (easeOut), switching serially with mode="wait" so they never overlap; the 2px blue underline slides beneath the new tab within 0.25s; the tab label color transitions over 0.2s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 8px 20px rgba(0,0,0,.08); overflow: hidden; }
  .tabs { display: flex; border-bottom: 1px solid #f5f5f5; }
  .tabs button { flex: 1; border: 0; background: none; padding: 12px 0; font-size: 12px; font-weight: 500; color: #a3a3a3; cursor: pointer; border-bottom: 2px solid transparent; transition: color .2s ease, border-color .25s ease; }
  .tabs button.on { color: #0284c7; border-bottom-color: #0284c7; }
  .body { padding: 20px; min-height: 96px; }
  .body .pane { animation: in .25s ease-out; }
  @keyframes in { from { transform: translateY(16px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
</style>
</head>
<body>
  <div class="card">
    <div class="tabs">
      <button type="button" class="on" onclick="show(0, this)">概览</button>
      <button type="button" onclick="show(1, this)">详情</button>
      <button type="button" onclick="show(2, this)">评价</button>
    </div>
    <div class="body" id="body"></div>
  </div>
<script>
  var panes = [
    '<p style="font-weight:600;margin:0">本周概览</p><p style="font-size:12px;line-height:1.7;color:#737373">完成 12 个任务，新增 3 个项目，团队活跃度上升 18%。</p>',
    '<p style="font-weight:600;margin:0">任务详情</p><p style="font-size:12px;line-height:1.7;color:#737373">设计评审 2 场、代码合并 9 次、线上问题 0 个待处理。</p>',
    '<p style="font-weight:600;margin:0">成员评价</p><p style="font-size:12px;line-height:1.7;color:#737373">“本周协作很顺畅，评审一次通过。”—— 产品组反馈</p>'
  ];
  function show(i, btn) {
    document.querySelectorAll('.tabs button').forEach(function (b) { b.classList.remove('on'); });
    btn.classList.add('on');
    var body = document.getElementById('body');
    body.innerHTML = '<div class="pane">' + panes[i] + '</div>';
  }
  show(0, document.querySelector('.tabs button'));
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-like-burst',
    componentCategory: '卡片与容器',
    interactionType: '按压/点击反馈',
    titleZh: '卡片点赞爱心',
    titleEn: 'Like Burst Card',
    description: '点击爱心时它以弹簧缩放 1 → 1.4 → 1，同时 6 颗小爱心向外飞散 0.6s，计数 +1。',
    demoComponent: CardLikeBurst,
    promptZh:
      '点击爱心按钮时，爱心在 0.45s 内按 scale 1 → 1.4 → 1 弹跳并由灰变红（easeOut），同时 6 颗小爱心从按钮中心向外飞散到 36–44px 处，0.6s 内透明度降到 0；点赞数由 128 变为 129；再次点击取消点赞，计数减 1，小爱心不再飞散。',
    promptEn:
      'On tapping the heart button, the heart bounces through scale 1 → 1.4 → 1 over 0.45s and turns from gray to red (easeOut), while 6 small hearts burst outward from the button center to 36–44px away, fading to opacity 0 within 0.6s; the like count goes from 128 to 129; tapping again unlikes, decrements the count, and skips the burst.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .like { position: relative; width: 40px; height: 40px; border: 0; border-radius: 50%; background: #fff1f2; font-size: 20px; color: #d4d4d4; cursor: pointer; transition: transform .12s ease; }
  .like:active { transform: scale(.85); }
  .like.on { color: #f43f5e; animation: pop .45s ease-out; }
  @keyframes pop { 0% { transform: scale(1); } 40% { transform: scale(1.4); } 100% { transform: scale(1); } }
  .mini { position: absolute; left: 50%; top: 50%; font-size: 12px; color: #fb7185; opacity: 0; pointer-events: none; }
  .like.on .mini { animation: burst .6s ease-out forwards; }
  .like.on .mini:nth-child(1) { --dx: -36px; --dy: -28px; }
  .like.on .mini:nth-child(2) { --dx: -12px; --dy: -44px; }
  .like.on .mini:nth-child(3) { --dx: 16px; --dy: -40px; }
  .like.on .mini:nth-child(4) { --dx: 38px; --dy: -22px; }
  .like.on .mini:nth-child(5) { --dx: -28px; --dy: 6px; }
  .like.on .mini:nth-child(6) { --dx: 30px; --dy: 8px; }
  @keyframes burst { from { transform: translate(-50%,-50%); opacity: 1; } to { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))); opacity: 0; } }
</style>
</head>
<body>
  <div class="card">
    <p style="font-weight:600;margin:0">山间日落 · 摄影集</p>
    <p style="font-size:12px;line-height:1.7;color:#737373">点击爱心为这张照片点赞，小爱心会飞散开来。</p>
    <div style="display:flex;align-items:center;gap:8px;margin-top:16px">
      <button class="like" id="like" type="button" onclick="toggleLike()">♥<span class="mini">♥</span><span class="mini">♥</span><span class="mini">♥</span><span class="mini">♥</span><span class="mini">♥</span><span class="mini">♥</span></button>
      <span id="count" style="font-size:14px;font-weight:500">128 人点赞</span>
    </div>
  </div>
<script>
  var liked = false;
  var n = 128;
  function toggleLike() {
    liked = !liked;
    n += liked ? 1 : -1;
    var btn = document.getElementById('like');
    btn.classList.remove('on');
    void btn.offsetWidth;
    if (liked) btn.classList.add('on');
    document.getElementById('count').textContent = n + ' 人点赞';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-flip-clock',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片翻牌计时',
    titleEn: 'Flip Clock Card',
    description: '点“+1 分钟”时数字牌绕 X 轴翻下 0.4s 露出新数字，模拟翻牌时钟的翻页效果。',
    demoComponent: CardFlipClock,
    promptZh:
      '点击“+1 分钟”时，变化的数字牌绕 X 轴从 -90° 翻到 0°（transform-origin: center bottom），时长 0.4s，缓动 easeInOut，旧数字同时向 +90° 翻出淡出；数字牌为深色圆角方块、白字、等宽数字；“−1 分钟”同样触发翻牌，分钟数限制在 0–99。',
    promptEn:
      'On tapping “+1 分钟”, the changing digit flips around the X axis from -90° to 0° (transform-origin: center bottom) over 0.4s with easeInOut, while the old digit flips out toward +90° and fades; the digit tiles are dark rounded squares with white tabular numerals; “−1 分钟” triggers the same flip, with minutes clamped to 0–99.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 20px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); }
  .digits { display: flex; gap: 8px; justify-content: center; margin-top: 16px; }
  .tile { width: 64px; height: 64px; border-radius: 12px; background: #171717; color: #fff; display: grid; place-items: center; font-size: 30px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .tile.flip { animation: flip .4s ease-in-out; }
  @keyframes flip { 0% { transform: rotateX(-90deg); opacity: 0; } 100% { transform: rotateX(0); opacity: 1; } }
  .row { margin-top: 16px; display: flex; gap: 8px; justify-content: center; }
  .row button { border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
  .row button.dark { background: #171717; color: #fff; border-color: #171717; }
</style>
</head>
<body>
  <div class="card">
    <p style="font-size:11px;letter-spacing:2px;color:#a3a3a3;margin:0">专注计时 · 番茄钟</p>
    <div class="digits">
      <div class="tile" id="t1">2</div>
      <div class="tile" id="t2">5</div>
    </div>
    <div class="row">
      <button type="button" onclick="step(-1)">−1 分钟</button>
      <button type="button" class="dark" onclick="step(1)">+1 分钟</button>
    </div>
    <p id="label" style="font-size:12px;color:#737373;margin:12px 0 0">剩余 25 分钟</p>
  </div>
<script>
  var m = 25;
  function step(d) {
    m = Math.max(0, Math.min(99, m + d));
    var s = (m < 10 ? '0' : '') + m;
    var t1 = document.getElementById('t1');
    var t2 = document.getElementById('t2');
    if (t1.textContent !== s[0]) { t1.textContent = s[0]; t1.classList.remove('flip'); void t1.offsetWidth; t1.classList.add('flip'); }
    if (t2.textContent !== s[1]) { t2.textContent = s[1]; t2.classList.remove('flip'); void t2.offsetWidth; t2.classList.add('flip'); }
    document.getElementById('label').textContent = '剩余 ' + m + ' 分钟';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-horizontal-accordion',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '卡片横向手风琴',
    titleEn: 'Horizontal Accordion Card',
    description: '三块横向面板并排，点击一块它在 0.4s 内横向展开到 3 倍宽，其余收缩，内容淡入。',
    demoComponent: CardHorizontalAccordion,
    promptZh:
      '三块彩色面板横向并排，默认 flex-grow 均为 1；点击一块面板，它以 spring(stiffness:260, damping:26) 在约 0.4s 内横向展开到 flex-grow 3，其余两块同步收缩到 1；展开面板的说明文字在 0.15s 延迟后用 0.3s 淡入上浮 8px；同一时间只展开一块。',
    promptEn:
      'Three colored panels sit side by side with flex-grow 1 each; tapping one expands it to flex-grow 3 over about 0.4s with spring(stiffness:260, damping:26) while the other two shrink to 1; the expanded panel’s description fades in over 0.3s after a 0.15s delay, rising 8px; only one panel is expanded at a time.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .acc { display: flex; gap: 8px; width: 304px; height: 160px; }
  .panel { flex: 1; border: 0; border-radius: 16px; color: #fff; padding: 16px; text-align: left; cursor: pointer; position: relative; overflow: hidden; transition: flex-grow .4s cubic-bezier(.34,1.3,.64,1); }
  .panel.open { flex-grow: 3; }
  .panel .desc { opacity: 0; transform: translateY(8px); transition: opacity .3s ease .15s, transform .3s ease .15s; font-size: 12px; line-height: 1.6; color: rgba(255,255,255,.9); margin-top: 32px; }
  .panel.open .desc { opacity: 1; transform: translateY(0); }
  .panel .name { position: absolute; left: 16px; bottom: 16px; font-size: 14px; font-weight: 600; }
</style>
</head>
<body>
  <div class="acc">
    <button class="panel open" type="button" style="background:#fb7185" onclick="openPanel(this)"><span style="font-size:20px">✦</span><span class="desc">设计规范、组件库与视觉语言，全部收录于此。</span><span class="name">设计</span></button>
    <button class="panel" type="button" style="background:#38bdf8" onclick="openPanel(this)"><span style="font-size:20px">⌘</span><span class="desc">接口文档、代码片段与上线清单，一键直达。</span><span class="name">开发</span></button>
    <button class="panel" type="button" style="background:#34d399" onclick="openPanel(this)"><span style="font-size:20px">♪</span><span class="desc">数据看板、用户反馈与活动排期，实时同步。</span><span class="name">运营</span></button>
  </div>
<script>
  function openPanel(btn) {
    document.querySelectorAll('.panel').forEach(function (p) { p.classList.remove('open'); });
    btn.classList.add('open');
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-theme-switch',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片主题切换',
    titleEn: 'Theme Switch Card',
    description: '点击开关，卡片在 0.4s 内由浅色主题过渡到深色主题，太阳/月亮图标旋转 180°。',
    demoComponent: CardThemeSwitch,
    promptZh:
      '点击卡片右上角的开关，卡片背景、文字与边框颜色在 0.4s 内由浅色过渡到深色（easeInOut）：背景 #fff → #171717，文字 #171717 → #fafafa，边框 #e5e5e5 → #404040；左上角太阳图标旋转 180° 变为月亮；开关滑块用 spring(stiffness:400, damping:28) 滑到右侧并变蓝；再点切回浅色。',
    promptEn:
      'On tapping the switch at the card’s top right, the card’s background, text and border colors transition from light to dark over 0.4s (easeInOut): background #fff → #171717, text #171717 → #fafafa, border #e5e5e5 → #404040; the sun icon at the top left rotates 180° into a moon; the switch knob slides right with spring(stiffness:400, damping:28) and turns blue; tapping again returns to light.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; color: #171717; padding: 20px; box-shadow: 0 8px 20px rgba(0,0,0,.08); transition: background-color .4s ease-in-out, color .4s ease-in-out, border-color .4s ease-in-out; }
  .card.dark { background: #171717; color: #fafafa; border-color: #404040; }
  .card.dark .sub { color: #a3a3a3; }
  .switch { position: relative; width: 44px; height: 24px; border: 0; border-radius: 999px; background: #d4d4d4; cursor: pointer; transition: background-color .3s ease; }
  .switch .knob { position: absolute; left: 2px; top: 2px; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.2); transition: transform .3s cubic-bezier(.34,1.56,.64,1); }
  .switch.on { background: #0ea5e9; }
  .switch.on .knob { transform: translateX(20px); }
  .icon { display: inline-block; font-size: 24px; transition: transform .4s ease-in-out; }
  .card.dark .icon { transform: rotate(180deg); }
</style>
</head>
<body>
  <div class="card" id="card">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">
      <span class="icon" id="icon">☀</span>
      <button class="switch" id="sw" type="button" onclick="toggleTheme()" aria-label="切换主题"><span class="knob"></span></button>
    </div>
    <p style="font-weight:600;margin:12px 0 0">卡片主题切换</p>
    <p class="sub" style="font-size:12px;line-height:1.7;color:#737373">点击右上角开关，卡片在 0.4s 内由浅色过渡到深色，图标同步旋转 180°。</p>
  </div>
<script>
  var dark = false;
  function toggleTheme() {
    dark = !dark;
    document.getElementById('card').classList.toggle('dark', dark);
    document.getElementById('sw').classList.toggle('on', dark);
    document.getElementById('icon').textContent = dark ? '☾' : '☀';
  }
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-drag-snap',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '卡片拖拽吸附',
    titleEn: 'Drag Snap Card',
    description: '横向拖动卡片，松手时它自动吸附到最近的槽位，吸附动画用 spring(300, 25)。',
    demoComponent: CardDragSnap,
    promptZh:
      '轨道上有 3 个槽位（间距 96px）：横向拖动卡片时它跟随手指，拖动弹性 0.15；松手时计算与各槽位的距离，自动吸附到最近的槽位，吸附动画用 spring(stiffness:300, damping:25)；当前槽位高亮为蓝色虚线框，下方文字实时显示“已吸附到槽位 N / 3”。',
    promptEn:
      'The track has 3 slots (96px apart): dragging the card horizontally follows the finger with drag elasticity 0.15; on release it measures the distance to each slot and snaps to the nearest one with spring(stiffness:300, damping:25); the active slot is highlighted with a blue dashed frame and the text below reads “snapped to slot N / 3” live.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 288px; height: 112px; border: 1px dashed #d4d4d4; border-radius: 16px; background: #fafafa; }
  .slot { position: absolute; top: 12px; width: 68px; height: 88px; border: 2px dashed #d4d4d4; border-radius: 12px; background: #fff; transition: border-color .2s ease, background-color .2s ease; }
  .slot.on { border-color: #38bdf8; background: #f0f9ff; }
  .chip { position: absolute; top: 12px; width: 68px; height: 88px; border-radius: 12px; background: #0ea5e9; color: #fff; display: grid; place-items: center; font-size: 24px; box-shadow: 0 8px 16px rgba(14,165,233,.35); cursor: grab; transition: left .3s cubic-bezier(.34,1.56,.64,1); }
  #label { font-size: 12px; color: #737373; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="track" id="track">
      <div class="slot on" style="left:12px"></div>
      <div class="slot" style="left:108px"></div>
      <div class="slot" style="left:204px"></div>
      <div class="chip" id="chip" style="left:12px" draggable="true">▦</div>
    </div>
    <p id="label">已吸附到槽位 1 / 3 · 拖动后松手自动吸附</p>
  </div>
<script>
  var chip = document.getElementById('chip');
  var track = document.getElementById('track');
  var slots = [12, 108, 204];
  var cur = 0;
  var startX = 0;
  var startLeft = 0;
  chip.addEventListener('dragstart', function (e) { startX = e.clientX; startLeft = slots[cur]; });
  chip.addEventListener('drag', function (e) {
    if (e.clientX === 0) return;
    var next = Math.max(0, Math.min(204, startLeft + (e.clientX - startX)));
    chip.style.transition = 'none';
    chip.style.left = next + 'px';
  });
  chip.addEventListener('dragend', function () {
    var left = parseInt(chip.style.left, 10);
    var nearest = 0;
    var best = Infinity;
    slots.forEach(function (x, i) { var d = Math.abs(left - x); if (d < best) { best = d; nearest = i; } });
    cur = nearest;
    chip.style.transition = '';
    chip.style.left = slots[cur] + 'px';
    document.querySelectorAll('.slot').forEach(function (s, i) { s.classList.toggle('on', i === cur); });
    document.getElementById('label').textContent = '已吸附到槽位 ' + (cur + 1) + ' / 3 · 拖动后松手自动吸附';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-vertical-swipe',
    componentCategory: '卡片与容器',
    interactionType: '拖拽/滑动',
    titleZh: '卡片上下滑动切换',
    titleEn: 'Vertical Swipe Card',
    description: '上下拖动超过 60px 或点按钮，当前卡片沿滑动方向滑出，新卡从另一侧滑入（0.3s）。',
    demoComponent: CardVerticalSwipe,
    promptZh:
      '上下拖动卡片：拖动距离超过 60px 松手即切换，否则弹回原位；切换时旧卡在 0.3s 内沿滑动方向滑出（y ±160px、透明度降到 0.6），新卡从反方向滑入到 y 0、透明度 1，缓动 easeOut；点“上一条/下一条”按钮同样触发，首尾循环，共 3 张卡片。',
    promptEn:
      'Drag the card vertically: releasing past 60px switches cards, otherwise it springs back; on switch, the old card slides out over 0.3s in the swipe direction (y ±160px, opacity to 0.6) while the new card slides in from the opposite side to y 0 and opacity 1 with easeOut; the prev/next buttons trigger the same transition, wrapping around at both ends, with 3 cards in total.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stage { position: relative; width: 256px; height: 160px; overflow: hidden; border-radius: 16px; }
  .page { position: absolute; inset: 0; padding: 20px; color: #fff; border-radius: 16px; transition: transform .3s ease-out, opacity .3s ease-out; }
  .page.out-up { transform: translateY(-160px); opacity: .6; }
  .page.out-down { transform: translateY(160px); opacity: .6; }
  .row { margin-top: 12px; display: flex; gap: 12px; align-items: center; justify-content: center; font-size: 12px; }
  .row button { border: 1px solid #d4d4d4; background: #fff; border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
</style>
</head>
<body>
  <div>
    <div class="stage" id="stage">
      <div class="page" style="background:linear-gradient(135deg,#fb7185,#fb923c)"><p style="font-size:18px;font-weight:700;margin:0">晨间瑜伽</p><p style="font-size:12px;opacity:.8">30 分钟 · 舒缓唤醒</p></div>
      <div class="page" style="background:linear-gradient(135deg,#38bdf8,#6366f1);display:none"><p style="font-size:18px;font-weight:700;margin:0">午间快走</p><p style="font-size:12px;opacity:.8">20 分钟 · 饭后消食</p></div>
      <div class="page" style="background:linear-gradient(135deg,#a78bfa,#9333ea);display:none"><p style="font-size:18px;font-weight:700;margin:0">夜间拉伸</p><p style="font-size:12px;opacity:.8">15 分钟 · 助眠放松</p></div>
    </div>
    <div class="row">
      <button type="button" onclick="go(-1)">↑ 上一条</button>
      <span id="idx">1 / 3</span>
      <button type="button" onclick="go(1)">下一条 ↓</button>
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
    newPage.style.transform = d >= 0 ? 'translateY(160px)' : 'translateY(-160px)';
    newPage.style.opacity = '.6';
    void newPage.offsetWidth;
    newPage.style.transition = '';
    newPage.style.transform = '';
    newPage.style.opacity = '1';
    oldPage.classList.add(d >= 0 ? 'out-up' : 'out-down');
    setTimeout(function () {
      oldPage.style.display = 'none';
      oldPage.classList.remove('out-up', 'out-down');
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
    id: 'card-expand-fullscreen',
    componentCategory: '卡片与容器',
    interactionType: '展开/折叠',
    titleZh: '卡片展开全屏',
    titleEn: 'Expand Fullscreen Card',
    description: '点击卡片，它在 0.45s 内从小卡片扩展为铺满容器的全屏面板，内容淡入，再点收回。',
    demoComponent: CardExpandFullscreen,
    promptZh:
      '点击卡片时，它以 spring(stiffness:300, damping:28) 在约 0.45s 内从 256×176px 扩展为铺满整个容器（100% × 100%），圆角由 16px 变为 0；扩展完成后行程详情在 0.15s 延迟后用 0.3s 淡入；再次点击时反向收回到小卡片尺寸与圆角。',
    promptEn:
      'On tap, the card expands from 256×176px to fill its whole container (100% × 100%) over about 0.45s with spring(stiffness:300, damping:28), its corner radius going from 16px to 0; once expanded, the trip details fade in over 0.3s after a 0.15s delay; tapping again collapses it back to the small card size and radius.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .frame { position: relative; width: 288px; height: 208px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fafafa; overflow: hidden; }
  .card { position: absolute; left: 16px; top: 16px; width: 256px; height: 176px; border: 0; border-radius: 16px; background: linear-gradient(135deg, #10b981, #0d9488); color: #fff; padding: 20px; text-align: left; cursor: pointer; box-shadow: 0 12px 28px rgba(0,0,0,.2); transition: all .45s cubic-bezier(.34,1.3,.64,1); }
  .card.open { left: 0; top: 0; width: 100%; height: 100%; border-radius: 0; }
  .more { opacity: 0; transition: opacity .3s ease .15s; font-size: 12px; line-height: 1.8; color: rgba(255,255,255,.9); }
  .card.open .more { opacity: 1; }
</style>
</head>
<body>
  <div class="frame">
    <button class="card" id="card" type="button" onclick="this.classList.toggle('open')">
      <p style="font-size:11px;letter-spacing:2px;opacity:.8;margin:0">TRAVEL NOTE</p>
      <p style="font-size:18px;font-weight:700;margin:8px 0 0">大理三日慢游</p>
      <p style="font-size:12px;line-height:1.6;opacity:.85">点击卡片，它会在 0.45s 内扩展为全屏面板；再点一次收回。</p>
      <p class="more">Day 1 洱海骑行 · Day 2 喜洲古镇 · Day 3 苍山索道。<br>全程约 26 公里，适合放慢脚步慢慢走。</p>
    </button>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-jelly-bounce',
    componentCategory: '卡片与容器',
    interactionType: '物理回弹/惯性',
    titleZh: '卡片果冻弹跳',
    titleEn: 'Jelly Bounce Card',
    description: '点击卡片，它像果冻一样先压扁再拉长回弹，0.6s 内完成一次 squash-stretch。',
    demoComponent: CardJellyBounce,
    promptZh:
      '点击卡片时触发一次果冻弹跳：scaleX 与 scaleY 按关键帧 [1 → 1.18/0.82 → 0.88/1.12 → 1.06/0.96 → 1] 变化，总时长 0.6s，缓动 easeInOut，先压扁再拉长最后回弹到原形；每次点击重新触发，下方计数实时 +1。',
    promptEn:
      'On tap, the card does one jelly bounce: scaleX and scaleY follow the keyframes [1 → 1.18/0.82 → 0.88/1.12 → 1.06/0.96 → 1] over 0.6s with easeInOut, squashing first, then stretching, then settling back to its original shape; each tap retriggers it and the counter below increments by 1.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; border: 1px solid #fde68a; border-radius: 16px; background: linear-gradient(135deg, #fcd34d, #fb923c); color: #fff; padding: 20px; cursor: pointer; box-shadow: 0 12px 28px rgba(0,0,0,.15); }
  .card.jelly { animation: jelly .6s ease-in-out; }
  @keyframes jelly { 0% { transform: scale(1,1); } 25% { transform: scale(1.18,.82); } 50% { transform: scale(.88,1.12); } 75% { transform: scale(1.06,.96); } 100% { transform: scale(1,1); } }
  #count { font-size: 12px; color: #737373; text-align: center; margin-top: 12px; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card" onclick="bounce()">
      <p style="font-size:24px;margin:0">◉</p>
      <p style="font-weight:600;margin:8px 0 0">卡片果冻弹跳</p>
      <p style="font-size:12px;line-height:1.7;color:rgba(255,255,255,.85)">点我：卡片像果冻一样先压扁、再拉长，0.6s 内回弹到原形。</p>
    </div>
    <p id="count">已弹跳 0 次</p>
  </div>
<script>
  var n = 0;
  function bounce() {
    var card = document.getElementById('card');
    card.classList.remove('jelly');
    void card.offsetWidth;
    card.classList.add('jelly');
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
    id: 'card-double-tap-zoom',
    componentCategory: '卡片与容器',
    interactionType: '按压/点击反馈',
    titleZh: '卡片双击放大',
    titleEn: 'Double Tap Zoom Card',
    description: '双击图片区放大到 1.6 倍（0.35s），放大后可拖动平移查看细节，再次双击恢复。',
    demoComponent: CardDoubleTapZoom,
    promptZh:
      '双击卡片图片区时，图片在 0.35s 内由 scale 1 放大到 1.6（easeOut），容器 overflow:hidden 裁剪溢出部分；放大后可按住拖动平移查看细节，拖动弹性 0.2、边界 ±90px/±60px；再次双击时图片在 0.35s 内缩回 1 倍。',
    promptEn:
      'On double-tapping the card’s image area, the image zooms from scale 1 to 1.6 over 0.35s (easeOut), with the container’s overflow:hidden clipping the excess; while zoomed, the image can be dragged to pan and inspect details, with drag elasticity 0.2 and bounds of ±90px/±60px; double-tapping again zooms back to scale 1 within 0.35s.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 256px; height: 176px; border-radius: 16px; overflow: hidden; box-shadow: 0 16px 32px rgba(0,0,0,.2); cursor: pointer; user-select: none; }
  .img { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #fb7185, #d946ef, #6366f1); color: #fff; transition: transform .35s ease-out; }
  .card.zoomed .img { transform: scale(1.6); }
</style>
</head>
<body>
  <div class="card" id="card" ondblclick="this.classList.toggle('zoomed')">
    <div class="img">
      <span style="font-size:48px">✿</span>
      <p style="font-size:14px;font-weight:700;margin:8px 0 0">春日花市</p>
      <p style="font-size:11px;opacity:.8;margin:4px 0 0">双击放大 1.6 倍 · 再次双击恢复</p>
    </div>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
