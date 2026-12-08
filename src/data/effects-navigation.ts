import TabGlow from '../demos/navigation/TabGlow';
import DynamicIsland from '../demos/navigation/DynamicIsland';
import MirrorCommandBar from '../demos/navigation/MirrorCommandBar';
import BreadcrumbSlide from '../demos/navigation/BreadcrumbSlide';
import PillNav from '../demos/navigation/PillNav';
import SidebarCollapse from '../demos/navigation/SidebarCollapse';
import StepperNav from '../demos/navigation/StepperNav';
import ScrollProgress from '../demos/navigation/ScrollProgress';
import FloatingActionMenu from '../demos/navigation/FloatingActionMenu';
import TabUnderlineSlide from '../demos/navigation/TabUnderlineSlide';
import BackToTop from '../demos/navigation/BackToTop';
import NavbarShrink from '../demos/navigation/NavbarShrink';
import BottomTabBar from '../demos/navigation/BottomTabBar';
import SideNavExpand from '../demos/navigation/SideNavExpand';
import BreadcrumbDropdown from '../demos/navigation/BreadcrumbDropdown';
import TabsScroll from '../demos/navigation/TabsScroll';
import NavUnderline from '../demos/navigation/NavUnderline';
import Pagination from '../demos/navigation/Pagination';
import StepperIndicator from '../demos/navigation/StepperIndicator';
import NavSearchExpand from '../demos/navigation/NavSearchExpand';
import CategoryFilterNav from '../demos/navigation/CategoryFilterNav';
import FloatingNavBall from '../demos/navigation/FloatingNavBall';
import NavHighlightFollow from '../demos/navigation/NavHighlightFollow';
import NavDotIndicator from '../demos/navigation/NavDotIndicator';
import VerticalTabs from '../demos/navigation/VerticalTabs';
import MegaMenuNav from '../demos/navigation/MegaMenuNav';
import StickyNavHide from '../demos/navigation/StickyNavHide';
import SegmentedNav from '../demos/navigation/SegmentedNav';
import IconNavRail from '../demos/navigation/IconNavRail';
import NavBadgeDot from '../demos/navigation/NavBadgeDot';
import DropdownNavMenu from '../demos/navigation/DropdownNavMenu';
import ClosableTabs from '../demos/navigation/ClosableTabs';
import WizardNav from '../demos/navigation/WizardNav';
import ScrollSpyNav from '../demos/navigation/ScrollSpyNav';
import NavAvatarMenu from '../demos/navigation/NavAvatarMenu';
import TabOverflowMenu from '../demos/navigation/TabOverflowMenu';
import TabsDragReorder from '../demos/navigation/TabsDragReorder';
import NavNotificationBell from '../demos/navigation/NavNotificationBell';
import NavShortcutHint from '../demos/navigation/NavShortcutHint';
import SlideDrawerNav from '../demos/navigation/SlideDrawerNav';
import NavLogoSpin from '../demos/navigation/NavLogoSpin';
import TabCountBadge from '../demos/navigation/TabCountBadge';
import BreadcrumbCollapse from '../demos/navigation/BreadcrumbCollapse';
import NavLanguageSwitch from '../demos/navigation/NavLanguageSwitch';
import VerticalStepper from '../demos/navigation/VerticalStepper';
import NavHoverTip from '../demos/navigation/NavHoverTip';
import StickyTabBar from '../demos/navigation/StickyTabBar';
import NavThemeToggle from '../demos/navigation/NavThemeToggle';
import MagneticNav from '../demos/navigation/MagneticNav';
import GooeyTabBar from '../demos/navigation/GooeyTabBar';
import ArcMenuNav from '../demos/navigation/ArcMenuNav';
import TabIconMorph from '../demos/navigation/TabIconMorph';
import AccordionSideNav from '../demos/navigation/AccordionSideNav';
import TabRipple from '../demos/navigation/TabRipple';
import NavUnderlineGrow from '../demos/navigation/NavUnderlineGrow';
import SideIconTooltip from '../demos/navigation/SideIconTooltip';
import TabCloseShrink from '../demos/navigation/TabCloseShrink';
import TabFadeSwitch from '../demos/navigation/TabFadeSwitch';
import DotsPagination from '../demos/navigation/DotsPagination';
import DockMagnifyNav from '../demos/navigation/DockMagnifyNav';
import BreadcrumbEllipsis from '../demos/navigation/BreadcrumbEllipsis';
import GlassPillNav from '../demos/navigation/GlassPillNav';
import TabDragScroll from '../demos/navigation/TabDragScroll';
import TabSwipeGesture from '../demos/navigation/TabSwipeGesture';
import NavIconBounce from '../demos/navigation/NavIconBounce';
import TabBadgeBounce from '../demos/navigation/TabBadgeBounce';
import TabHoverPreview from '../demos/navigation/TabHoverPreview';
import ScrollLinkedTabs from '../demos/navigation/ScrollLinkedTabs';
import type { Effect } from '../types';

/** 导航与标签类效果（48 条） */
export const effectsNavigation: Effect[] = [
  {
    id: 'tab-glow',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '标签页光效',
    titleEn: 'Tab Glow',
    description: '选中标签后白色光晕带柔和外发光滑到该标签下方，悬停时未选中标签亮度提升。',
    demoComponent: TabGlow,
    promptZh:
      '点击标签时，白色光晕背景以 spring(stiffness:400, damping:32) 在约 300ms 内滑到选中标签下方，带 18px 白色外发光阴影；悬停未选中标签时文字色在 150ms 内从 #a3a3a3 过渡到 #ffffff。',
    promptEn:
      'On tap, a white glow background slides under the selected tab via spring(stiffness:400, damping:32) in ~300ms, with an 18px white outer glow; hovering an unselected tab transitions its text color from #a3a3a3 to #ffffff within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .tabs { position: relative; display: flex; padding: 4px; border-radius: 999px; background: #171717; box-shadow: 0 12px 30px rgba(0,0,0,.3); }
  .tab { position: relative; z-index: 1; border: 0; background: none; padding: 8px 20px; border-radius: 999px; font: 500 14px/1 system-ui; color: #a3a3a3; cursor: pointer; transition: color 150ms ease; }
  .tab:hover { color: #fff; }
  .tab.on { color: #171717; }
  .glow { position: absolute; top: 4px; bottom: 4px; border-radius: 999px; background: #fff; box-shadow: 0 0 18px rgba(255,255,255,.8); transition: left 300ms cubic-bezier(.22,1,.36,1), width 300ms cubic-bezier(.22,1,.36,1); }
</style>
</head>
<body>
  <div class="tabs" id="tabs">
    <div class="glow" id="glow"></div>
    <button class="tab on" type="button">首页</button>
    <button class="tab" type="button">发现</button>
    <button class="tab" type="button">消息</button>
    <button class="tab" type="button">我的</button>
  </div>
<script>
  var tabs = document.querySelectorAll('.tab');
  var glow = document.getElementById('glow');
  function move(el) {
    glow.style.left = el.offsetLeft + 'px';
    glow.style.width = el.offsetWidth + 'px';
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.remove('on'); });
      t.classList.add('on');
      move(t);
    });
  });
  move(tabs[0]);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dynamic-island',
    componentCategory: '导航与标签',
    interactionType: '形变/变形',
    titleZh: '灵动岛形变',
    titleEn: 'Dynamic Island',
    description: '黑色胶囊点击后展开为播放器卡片，歌名与进度淡入上浮，再点收回为胶囊。',
    demoComponent: DynamicIsland,
    promptZh:
      '点击黑色胶囊时，以 spring(stiffness:350, damping:28) 在约 350ms 内从 132×34px 展开为 280×96px 的圆角卡片；展开后歌名与进度在延迟 80ms 后 200ms 内淡入并上浮 8px；再点击收回。',
    promptEn:
      'On tap, the black pill expands from 132x34px to a 280x96px rounded card via spring(stiffness:350, damping:28) in ~350ms; the song title and progress fade in and rise 8px over 200ms after an 80ms delay; tap again to collapse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #0a0a0a; font-family: system-ui; }
  .island { width: 132px; height: 34px; border: 0; border-radius: 999px; background: #000; color: #fff; cursor: pointer; overflow: hidden; position: relative; box-shadow: 0 0 0 1px rgba(255,255,255,.15); transition: width 350ms cubic-bezier(.22,1,.36,1), height 350ms cubic-bezier(.22,1,.36,1), border-radius 350ms cubic-bezier(.22,1,.36,1); }
  .island.open { width: 280px; height: 96px; border-radius: 28px; }
  .row { display: flex; align-items: center; justify-content: space-between; padding: 10px 16px 0; font-size: 12px; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #34d399; margin-right: 6px; }
  .detail { opacity: 0; transform: translateY(8px); transition: opacity 200ms ease 80ms, transform 200ms ease 80ms; padding: 8px 16px 0; text-align: left; }
  .island.open .detail { opacity: 1; transform: translateY(0); }
  .detail b { display: block; font-size: 14px; }
  .detail span { font-size: 11px; color: rgba(255,255,255,.6); }
</style>
</head>
<body>
  <button class="island" id="island" type="button">
    <div class="row"><span><span class="dot"></span>音乐</span><span>♪</span></div>
    <div class="detail"><b>夜航 · 星河</b><span>播放中 · 02:14 / 03:48</span></div>
  </button>
<script>
  var el = document.getElementById('island');
  el.addEventListener('click', function () { el.classList.toggle('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'mirror-command-bar',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '镜面命令栏',
    titleEn: 'Mirror Command Bar',
    description: '点击唤起半透明镜面命令面板，输入可实时过滤命令，Esc 或点击遮罩关闭。',
    demoComponent: MirrorCommandBar,
    promptZh:
      '点击触发条后，面板从 scale(0.96) + opacity(0) 以 180ms ease-out 展开到 scale(1) + opacity(1)，背景为 backdrop-blur(20px) 的半透明镜面；输入框实时过滤命令列表；按 Esc 或点击遮罩在 150ms 内淡出关闭。',
    promptEn:
      'On tap, the panel expands from scale(0.96) + opacity(0) to scale(1) + opacity(1) with 180ms ease-out, on a translucent mirror surface with backdrop-blur(20px); typing filters the command list live; Esc or clicking the backdrop fades it out within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: linear-gradient(135deg, #e0f2fe, #fff 50%, #ede9fe); font-family: system-ui; }
  .trigger { display: flex; align-items: center; gap: 12px; padding: 10px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background: rgba(255,255,255,.8); font: 400 14px/1 system-ui; color: #525252; cursor: pointer; box-shadow: 0 4px 16px rgba(0,0,0,.08); backdrop-filter: blur(8px); }
  kbd { padding: 2px 6px; border: 1px solid #e5e5e5; border-radius: 6px; background: #fafafa; font-size: 11px; color: #737373; }
  .overlay { position: fixed; inset: 0; display: none; justify-content: center; padding-top: 15vh; background: rgba(0,0,0,.2); backdrop-filter: blur(2px); }
  .overlay.open { display: flex; }
  .panel { width: 320px; border-radius: 16px; border: 1px solid rgba(255,255,255,.6); background: rgba(255,255,255,.7); box-shadow: 0 24px 60px rgba(0,0,0,.2); backdrop-filter: blur(20px); overflow: hidden; animation: pop 180ms ease-out; }
  @keyframes pop { from { opacity: 0; transform: scale(.96) translateY(-6px); } to { opacity: 1; transform: scale(1) translateY(0); } }
  .panel input { width: 100%; box-sizing: border-box; border: 0; border-bottom: 1px solid rgba(255,255,255,.6); background: transparent; padding: 12px 16px; font: 400 14px/1 system-ui; outline: none; }
  .item { display: flex; justify-content: space-between; width: 100%; border: 0; background: none; padding: 10px 16px; font: 400 14px/1 system-ui; text-align: left; cursor: pointer; }
  .item:hover { background: rgba(255,255,255,.7); }
  .item span { font-size: 12px; color: #a3a3a3; }
</style>
</head>
<body>
  <button class="trigger" id="trigger" type="button">⌘ 输入命令… <kbd>⌘ K</kbd></button>
  <div class="overlay" id="overlay">
    <div class="panel" id="panel">
      <input id="input" placeholder="输入命令…" autocomplete="off">
      <div id="list"></div>
    </div>
  </div>
<script>
  var items = [
    { k: '新建文档', h: '⌘ N' }, { k: '搜索文件', h: '⌘ P' },
    { k: '切换主题', h: '⌘ T' }, { k: '打开设置', h: '⌘ ,' }
  ];
  var overlay = document.getElementById('overlay');
  var input = document.getElementById('input');
  var list = document.getElementById('list');
  function render(q) {
    list.innerHTML = '';
    items.filter(function (it) { return it.k.indexOf(q) !== -1; }).forEach(function (it) {
      var b = document.createElement('button');
      b.className = 'item'; b.type = 'button';
      b.innerHTML = it.k + '<span>' + it.h + '</span>';
      b.addEventListener('click', close);
      list.appendChild(b);
    });
    if (!list.children.length) list.innerHTML = '<p style="padding:12px 16px;margin:0;font-size:14px;color:#a3a3a3">没有匹配的命令</p>';
  }
  function open() { overlay.classList.add('open'); render(''); input.value = ''; input.focus(); }
  function close() { overlay.classList.remove('open'); }
  document.getElementById('trigger').addEventListener('click', open);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  input.addEventListener('input', function () { render(input.value); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'breadcrumb-slide',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '面包屑滑动',
    titleEn: 'Breadcrumb Slide',
    description: '悬停面包屑项时灰色指示胶囊滑动跟随，点击把该项设为当前层级。',
    demoComponent: BreadcrumbSlide,
    promptZh:
      '鼠标悬停面包屑项时，灰色指示胶囊以 spring(stiffness:500, damping:35) 在约 200ms 内滑到该项下方并贴合宽度；点击把该项设为当前层级，文字加粗变深；鼠标离开导航区后指示消失。',
    promptEn:
      'On hover, a gray indicator pill slides under the crumb via spring(stiffness:500, damping:35) in ~200ms, matching its width; clicking sets that crumb as the current level with bold darker text; the indicator disappears when the pointer leaves the nav.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .crumbs { position: relative; display: flex; align-items: center; gap: 4px; padding: 6px 8px; border-radius: 999px; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.1); }
  .crumb { position: relative; z-index: 1; border: 0; background: none; padding: 6px 12px; border-radius: 999px; font: 400 14px/1 system-ui; color: #737373; cursor: pointer; }
  .crumb:hover { color: #171717; }
  .crumb.on { font-weight: 600; color: #171717; }
  .sep { color: #d4d4d4; }
  .pill { position: absolute; top: 6px; bottom: 6px; border-radius: 999px; background: #f5f5f5; opacity: 0; transition: left 200ms cubic-bezier(.22,1,.36,1), width 200ms cubic-bezier(.22,1,.36,1), opacity 150ms ease; }
</style>
</head>
<body>
  <nav class="crumbs" id="nav">
    <div class="pill" id="pill"></div>
    <button class="crumb" type="button">首页</button><span class="sep">›</span>
    <button class="crumb" type="button">工作台</button><span class="sep">›</span>
    <button class="crumb" type="button">项目</button><span class="sep">›</span>
    <button class="crumb on" type="button">交互效果库</button>
  </nav>
<script>
  var nav = document.getElementById('nav');
  var pill = document.getElementById('pill');
  var crumbs = document.querySelectorAll('.crumb');
  crumbs.forEach(function (c) {
    c.addEventListener('mouseenter', function () {
      pill.style.opacity = '1';
      pill.style.left = c.offsetLeft + 'px';
      pill.style.width = c.offsetWidth + 'px';
    });
    c.addEventListener('click', function () {
      crumbs.forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
    });
  });
  nav.addEventListener('mouseleave', function () { pill.style.opacity = '0'; });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pill-nav',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '胶囊导航',
    titleEn: 'Pill Nav',
    description: '点击分类后深色胶囊背景滑动到选中项，文字由灰变白。',
    demoComponent: PillNav,
    promptZh:
      '点击分类时，深色胶囊背景以 spring(stiffness:400, damping:30) 在约 250ms 内滑到选中项下方并贴合其宽度；选中项文字在 150ms 内从 #525252 变为 #ffffff，未选中项悬停变深。',
    promptEn:
      'On tap, the dark pill background slides under the selected item via spring(stiffness:400, damping:30) in ~250ms, matching its width; the selected label transitions from #525252 to #ffffff within 150ms; unselected items darken on hover.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .nav { position: relative; display: flex; padding: 4px; border-radius: 999px; background: rgba(0,0,0,.08); }
  .item { position: relative; z-index: 1; border: 0; background: none; padding: 8px 20px; border-radius: 999px; font: 500 14px/1 system-ui; color: #525252; cursor: pointer; transition: color 150ms ease; }
  .item:hover { color: #171717; }
  .item.on { color: #fff; }
  .pill { position: absolute; top: 4px; bottom: 4px; border-radius: 999px; background: #171717; box-shadow: 0 4px 12px rgba(0,0,0,.25); transition: left 250ms cubic-bezier(.22,1,.36,1), width 250ms cubic-bezier(.22,1,.36,1); }
</style>
</head>
<body>
  <div class="nav" id="nav">
    <div class="pill" id="pill"></div>
    <button class="item on" type="button">全部</button>
    <button class="item" type="button">热门</button>
    <button class="item" type="button">最新</button>
    <button class="item" type="button">收藏</button>
  </div>
<script>
  var items = document.querySelectorAll('.item');
  var pill = document.getElementById('pill');
  function move(el) {
    pill.style.left = el.offsetLeft + 'px';
    pill.style.width = el.offsetWidth + 'px';
  }
  items.forEach(function (t) {
    t.addEventListener('click', function () {
      items.forEach(function (x) { x.classList.remove('on'); });
      t.classList.add('on');
      move(t);
    });
  });
  move(items[0]);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'sidebar-collapse',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '侧边栏折叠',
    titleEn: 'Sidebar Collapse',
    description: '点击折叠按钮，侧栏宽度从 176px 收至 60px 只留图标，文字淡出；再点展开。',
    demoComponent: SidebarCollapse,
    promptZh:
      '点击折叠按钮时，侧栏宽度在 280ms 内以 ease-in-out 从 176px 收至 60px，菜单文字在 150ms 内淡出只留图标；再点击以同样时长展开回 176px，文字淡入。',
    promptEn:
      'On tap, the sidebar width collapses from 176px to 60px in 280ms with ease-in-out, menu labels fade out within 150ms leaving icons only; tap again to expand back to 176px over the same duration with labels fading in.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: flex; gap: 12px; align-items: stretch; justify-content: center; min-height: 100vh; margin: 0; padding: 24px; background: #f5f5f4; font-family: system-ui; box-sizing: border-box; }
  .side { width: 176px; border-radius: 16px; background: #171717; color: #fff; padding: 12px 8px; overflow: hidden; transition: width 280ms ease-in-out; }
  .side.mini { width: 60px; }
  .row { display: flex; align-items: center; gap: 10px; margin: 2px 4px; padding: 8px 10px; border-radius: 8px; font-size: 14px; white-space: nowrap; cursor: pointer; color: rgba(255,255,255,.6); }
  .row:hover { background: rgba(255,255,255,.1); }
  .row.on { background: rgba(255,255,255,.15); color: #fff; }
  .row span { transition: opacity 150ms ease; }
  .side.mini .row span { opacity: 0; }
  .toggle { align-self: center; border: 0; border-radius: 8px; background: #171717; color: #fff; padding: 8px 12px; font: 500 12px/1 system-ui; cursor: pointer; }
</style>
</head>
<body>
  <aside class="side" id="side">
    <div class="row on">⌂<span>首页</span></div>
    <div class="row">▦<span>工作台</span></div>
    <div class="row">✎<span>草稿</span></div>
    <div class="row">⚙<span>设置</span></div>
  </aside>
  <button class="toggle" id="toggle" type="button">◀ 折叠侧栏</button>
<script>
  var side = document.getElementById('side');
  var btn = document.getElementById('toggle');
  btn.addEventListener('click', function () {
    var mini = side.classList.toggle('mini');
    btn.textContent = mini ? '▶ 展开侧栏' : '◀ 折叠侧栏';
  });
  document.querySelectorAll('.row').forEach(function (r) {
    r.addEventListener('click', function () {
      document.querySelectorAll('.row').forEach(function (x) { x.classList.remove('on'); });
      r.classList.add('on');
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
    id: 'stepper-nav',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '步骤导航',
    titleEn: 'Stepper Nav',
    description: '点击步骤圆点跳转，绿色进度线填充到该步，已完成步骤显示 ✓，当前步骤放大。',
    demoComponent: StepperNav,
    promptZh:
      '点击步骤圆点时，绿色进度线在 350ms 内以 ease-in-out 从当前步填充到目标步；已完成步骤圆点变绿并显示 ✓，当前步骤圆点以 spring(stiffness:400, damping:20) 放大到 1.15 倍，未到达步骤保持灰色。',
    promptEn:
      'On tap, the green progress line fills to the target step in 350ms with ease-in-out; completed steps turn green with a ✓, the current step scales to 1.15 via spring(stiffness:400, damping:20), and upcoming steps stay gray.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .steps { position: relative; display: flex; justify-content: space-between; width: 340px; }
  .track { position: absolute; left: 16px; right: 16px; top: 16px; height: 2px; background: #e5e5e5; }
  .fill { position: absolute; left: 16px; top: 16px; height: 2px; background: #22c55e; width: 0; transition: width 350ms ease-in-out; }
  .step { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; width: 64px; border: 0; background: none; cursor: pointer; font: 400 11px/1.3 system-ui; color: #737373; }
  .dot { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: #e5e5e5; color: #737373; font-size: 12px; font-weight: 700; box-shadow: 0 0 0 4px #fff; transition: transform 200ms ease, background 200ms ease, color 200ms ease; }
  .step.done .dot { background: #22c55e; color: #fff; }
  .step.now .dot { background: #171717; color: #fff; transform: scale(1.15); }
  .step.now { color: #171717; font-weight: 600; }
</style>
</head>
<body>
  <div class="steps" id="steps">
    <div class="track"></div>
    <div class="fill" id="fill"></div>
    <button class="step" type="button"><span class="dot">1</span>填写信息</button>
    <button class="step now" type="button"><span class="dot">2</span>确认订单</button>
    <button class="step" type="button"><span class="dot">3</span>支付</button>
    <button class="step" type="button"><span class="dot">4</span>完成</button>
  </div>
<script>
  var steps = document.querySelectorAll('.step');
  var fill = document.getElementById('fill');
  function go(i) {
    steps.forEach(function (s, j) {
      s.classList.toggle('done', j < i);
      s.classList.toggle('now', j === i);
      s.querySelector('.dot').textContent = j < i ? '✓' : String(j + 1);
    });
    fill.style.width = (i / (steps.length - 1)) * 100 + '%';
  }
  steps.forEach(function (s, i) { s.addEventListener('click', function () { go(i); }); });
  go(1);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'scroll-progress',
    componentCategory: '导航与标签',
    interactionType: '拖拽/滑动',
    titleZh: '滚动进度条',
    titleEn: 'Scroll Progress',
    description: '容器内滚动时顶部 3px 蓝色进度条按滚动比例实时伸长，右下角显示百分比。',
    demoComponent: ScrollProgress,
    promptZh:
      '在可滚动容器内滚动时，顶部 3px 进度条宽度按 scrollTop / (scrollHeight - clientHeight) 实时变化，transition 80ms linear 平滑跟随；右下角百分比数字与进度同步更新。',
    promptEn:
      'While scrolling inside the container, the 3px top progress bar width follows scrollTop / (scrollHeight - clientHeight) in real time with an 80ms linear transition; the percentage badge at the bottom right updates in sync.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 220px; border-radius: 12px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); overflow: hidden; }
  .bar { position: absolute; inset: 0 0 auto 0; height: 3px; background: #f5f5f5; z-index: 2; }
  .fill { height: 100%; width: 0; background: #0ea5e9; transition: width 80ms linear; }
  .scroll { height: 100%; overflow-y: auto; padding: 12px 16px; font-size: 13px; line-height: 1.9; color: #525252; box-sizing: border-box; }
  .pct { position: absolute; right: 12px; bottom: 8px; padding: 2px 8px; border-radius: 999px; background: rgba(0,0,0,.8); color: #fff; font-size: 11px; }
</style>
</head>
<body>
  <div class="box">
    <div class="bar"><div class="fill" id="fill"></div></div>
    <div class="scroll" id="scroll">
      <p>第 1 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 2 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 3 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 4 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 5 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 6 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 7 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 8 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 9 行 · 滚动这段文字，顶部进度条会实时跟随</p>
      <p>第 10 行 · 滚动这段文字，顶部进度条会实时跟随</p>
    </div>
    <span class="pct" id="pct">0%</span>
  </div>
<script>
  var el = document.getElementById('scroll');
  var fill = document.getElementById('fill');
  var pct = document.getElementById('pct');
  el.addEventListener('scroll', function () {
    var max = el.scrollHeight - el.clientHeight;
    var p = max > 0 ? el.scrollTop / max : 0;
    fill.style.width = (p * 100) + '%';
    pct.textContent = Math.round(p * 100) + '%';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'floating-action-menu',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '浮动操作菜单',
    titleEn: 'Floating Action Menu',
    description: '点击右下角 + 按钮，主按钮旋转 45°，三个子按钮依次上浮展开，再点收回。',
    demoComponent: FloatingActionMenu,
    promptZh:
      '点击主按钮时，主按钮以 spring(stiffness:400, damping:25) 旋转 45°，三个子按钮以 spring(stiffness:400, damping:24) 从下方 16px、scale(0.8)、opacity(0) 依次上浮展开，间隔 40ms；再点击主按钮按相反顺序收回。',
    promptEn:
      'On tap, the main button rotates 45° via spring(stiffness:400, damping:25), and three child buttons rise from 16px below at scale(0.8) and opacity(0) via spring(stiffness:400, damping:24), staggered by 40ms; tapping again collapses them in reverse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { margin: 0; min-height: 100vh; background: #fafafa; font-family: system-ui; }
  .fab-wrap { position: fixed; right: 20px; bottom: 20px; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
  .child { display: flex; align-items: center; gap: 8px; border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; padding: 8px 16px 8px 12px; font: 500 12px/1 system-ui; color: #404040; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,.12); opacity: 0; transform: translateY(16px) scale(.8); pointer-events: none; transition: opacity 220ms ease, transform 220ms cubic-bezier(.22,1,.36,1); }
  .fab-wrap.open .child { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
  .fab-wrap.open .child:nth-child(1) { transition-delay: 0ms; }
  .fab-wrap.open .child:nth-child(2) { transition-delay: 40ms; }
  .fab-wrap.open .child:nth-child(3) { transition-delay: 80ms; }
  .fab { width: 48px; height: 48px; border: 0; border-radius: 50%; background: #171717; color: #fff; font-size: 20px; cursor: pointer; box-shadow: 0 12px 24px rgba(0,0,0,.3); transition: transform 220ms cubic-bezier(.22,1,.36,1); }
  .fab-wrap.open .fab { transform: rotate(45deg); }
  .hint { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); font-size: 12px; color: #a3a3a3; }
</style>
</head>
<body>
  <p class="hint">点右下角 + 展开子按钮</p>
  <div class="fab-wrap" id="wrap">
    <button class="child" type="button">✎ 写文章</button>
    <button class="child" type="button">◍ 传图片</button>
    <button class="child" type="button">♪ 录音频</button>
    <button class="fab" id="fab" type="button">＋</button>
  </div>
<script>
  var wrap = document.getElementById('wrap');
  document.getElementById('fab').addEventListener('click', function () {
    wrap.classList.toggle('open');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-underline-slide',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '标签下划线滑动',
    titleEn: 'Tab Underline Slide',
    description: '点击标签后 3px 蓝色下划线滑动到新标签下方并贴合其宽度，文字加粗变深。',
    demoComponent: TabUnderlineSlide,
    promptZh:
      '点击标签时，3px 蓝色下划线以 spring(stiffness:500, damping:35) 在约 220ms 内滑到新标签下方并贴合其宽度；选中标签文字在 150ms 内加粗并从 #737373 变为 #171717。',
    promptEn:
      'On tap, the 3px blue underline slides under the new tab via spring(stiffness:500, damping:35) in ~220ms, matching its width; the selected label turns bold and transitions from #737373 to #171717 within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .tabs { position: relative; display: flex; gap: 4px; border-bottom: 1px solid #e5e5e5; }
  .tab { position: relative; border: 0; background: none; padding: 6px 16px 10px; font: 400 14px/1 system-ui; color: #737373; cursor: pointer; transition: color 150ms ease; }
  .tab:hover { color: #171717; }
  .tab.on { font-weight: 600; color: #171717; }
  .line { position: absolute; bottom: -1px; height: 3px; border-radius: 999px; background: #0ea5e9; transition: left 220ms cubic-bezier(.22,1,.36,1), width 220ms cubic-bezier(.22,1,.36,1); }
</style>
</head>
<body>
  <div class="tabs" id="tabs">
    <button class="tab on" type="button">推荐</button>
    <button class="tab" type="button">视频</button>
    <button class="tab" type="button">文章</button>
    <button class="tab" type="button">直播</button>
    <div class="line" id="line"></div>
  </div>
<script>
  var tabs = document.querySelectorAll('.tab');
  var line = document.getElementById('line');
  function move(el) {
    line.style.left = (el.offsetLeft + 8) + 'px';
    line.style.width = (el.offsetWidth - 16) + 'px';
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.remove('on'); });
      t.classList.add('on');
      move(t);
    });
  });
  move(tabs[0]);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'back-to-top',
    componentCategory: '导航与标签',
    interactionType: '按压/点击反馈',
    titleZh: '回到顶部',
    titleEn: 'Back to Top',
    description: '容器滚动超过 80px 后圆形回顶按钮淡入上浮，点击后约 500ms 平滑滚动回顶。',
    demoComponent: BackToTop,
    promptZh:
      '容器滚动超过 80px 时，圆形回顶按钮在 200ms 内以 ease-out 从 opacity(0)、下移 12px、scale(0.9) 淡入上浮到原位；点击后调用 scrollTo({ top: 0, behavior: "smooth" })，约 500ms 平滑回顶；回顶后按钮淡出。',
    promptEn:
      'When the container scrolls past 80px, the round back-to-top button fades in over 200ms with ease-out from opacity(0), 12px below and scale(0.9); on tap it calls scrollTo({ top: 0, behavior: "smooth" }) and glides back in ~500ms; the button fades out once at the top.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; width: 320px; height: 220px; border-radius: 12px; background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,.12); overflow: hidden; }
  .scroll { height: 100%; overflow-y: auto; padding: 12px 16px; font-size: 13px; line-height: 1.9; color: #525252; box-sizing: border-box; }
  .top { position: absolute; right: 12px; bottom: 12px; width: 40px; height: 40px; border: 0; border-radius: 50%; background: #171717; color: #fff; font-size: 16px; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,.3); opacity: 0; transform: translateY(12px) scale(.9); pointer-events: none; transition: opacity 200ms ease-out, transform 200ms ease-out; }
  .top.show { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
  .top:active { transform: scale(.9); }
</style>
</head>
<body>
  <div class="box">
    <div class="scroll" id="scroll">
      <p>第 1 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 2 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 3 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 4 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 5 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 6 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 7 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 8 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 9 行 · 往下滚，右下角会出现回到顶部按钮</p>
      <p>第 10 行 · 往下滚，右下角会出现回到顶部按钮</p>
    </div>
    <button class="top" id="topBtn" type="button" aria-label="回到顶部">↑</button>
  </div>
<script>
  var el = document.getElementById('scroll');
  var btn = document.getElementById('topBtn');
  el.addEventListener('scroll', function () {
    btn.classList.toggle('show', el.scrollTop > 80);
  });
  btn.addEventListener('click', function () {
    el.scrollTo({ top: 0, behavior: 'smooth' });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'navbar-shrink',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '顶部导航收缩',
    titleEn: 'Navbar Shrink',
    description: '容器滚动超过 40px 后顶部导航高度从 56px 收至 40px，标志同步缩小。',
    demoComponent: NavbarShrink,
    promptZh:
      '容器滚动超过 40px 时，导航高度在 300ms 内以 ease 从 56px 收至 40px，标志字号同步从 18px 缩到 14px；滚回顶部时以同样时长恢复。',
    promptEn:
      'When the container scrolls past 40px, the nav height shrinks from 56px to 40px in 300ms with ease, and the logo font size scales from 18px to 14px; scrolling back to the top restores both over the same duration.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{margin:0;min-height:100vh;background:#f5f5f4;font-family:system-ui;}
.box{display:flex;flex-direction:column;height:100vh;max-width:480px;margin:0 auto;background:#fff;}
header{display:flex;align-items:center;justify-content:space-between;background:#171717;color:#fff;padding:0 16px;height:56px;transition:height 300ms ease;flex:none;}
header.small{height:40px;}
header b{font-size:18px;transition:font-size 300ms ease;}
header.small b{font-size:14px;}
header nav a{color:#a3a3a3;text-decoration:none;font-size:13px;margin-left:14px;}
.scroll{flex:1;overflow-y:auto;padding:12px 16px;font-size:13px;line-height:1.9;color:#525252;}
</style>
</head>
<body>
<div class="box"><header id="hd"><b>◆ 导航</b><nav><a href="#">首页</a><a href="#">产品</a><a href="#">关于</a></nav></header><div class="scroll" id="sc"><p>第 1 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 2 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 3 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 4 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 5 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 6 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 7 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 8 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 9 行 · 向下滚动，顶部导航会收缩变矮</p><p>第 10 行 · 向下滚动，顶部导航会收缩变矮</p></div></div>
<script>
var sc=document.getElementById('sc');var hd=document.getElementById('hd');sc.addEventListener('scroll',function(){hd.classList.toggle('small',sc.scrollTop>40);});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bottom-tab-bar',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '底部标签栏',
    titleEn: 'Bottom Tab Bar',
    description: '点击底部标签切换页面，选中图标上浮放大并变蓝，消息角标随选中清除。',
    demoComponent: BottomTabBar,
    promptZh:
      '点击底部标签时，选中图标以 spring(stiffness:500, damping:22) 在约 200ms 内上浮 4px 并放大到 1.15 倍、颜色变为 #0284c7，下方圆点指示选中；点击“消息”后红色角标消失。',
    promptEn:
      'On tap, the selected icon rises 4px and scales to 1.15x via spring(stiffness:500, damping:22) in ~200ms, turning #0284c7, with a dot indicator below; tapping Messages clears its red badge.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.wrap{width:320px;}
.view{display:grid;place-items:center;height:120px;border-radius:12px;background:#fff;font-size:14px;color:#525252;box-shadow:0 4px 16px rgba(0,0,0,.08);margin-bottom:12px;}
.bar{display:flex;justify-content:space-around;border-radius:16px;background:#fff;padding:8px 4px;box-shadow:0 8px 24px rgba(0,0,0,.15);}
.tab{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;width:64px;border:0;background:none;padding:4px 0;font-size:11px;color:#a3a3a3;cursor:pointer;}
.tab .ic{font-size:20px;line-height:1;transition:transform 200ms ease,color 200ms ease;}
.tab.on{color:#0284c7;}
.tab.on .ic{transform:translateY(-4px) scale(1.15);color:#0284c7;}
.bd{position:absolute;top:0;right:12px;min-width:16px;height:16px;border-radius:999px;background:#ef4444;color:#fff;font-size:10px;line-height:16px;text-align:center;}
</style>
</head>
<body>
<div class="wrap"><div class="view" id="view">当前页面：首页</div><nav class="bar"><button class="tab" type="button"><span class="ic">⌂</span><span class="lb">首页</span></button><button class="tab" type="button"><span class="ic">▦</span><span class="lb">发现</span></button><button class="tab" type="button"><span class="ic">✉</span><span class="lb">消息</span><span class="bd" id="bd">3</span></button><button class="tab" type="button"><span class="ic">◉</span><span class="lb">我的</span></button></nav></div>
<script>
var tabs=document.querySelectorAll('.tab');var view=document.getElementById('view');var bd=document.getElementById('bd');tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');view.textContent='当前页面：'+t.querySelector('.lb').textContent;if(t.querySelector('.lb').textContent==='消息'&&bd)bd.style.display='none';});});tabs[0].classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'side-nav-expand',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '侧边导航展开',
    titleEn: 'Side Nav Expand',
    description: '点击切换按钮，侧栏宽度在 56px 与 176px 之间过渡，文字淡入淡出只留图标。',
    demoComponent: SideNavExpand,
    promptZh:
      '点击切换按钮时，侧栏宽度在 300ms 内以 ease-in-out 从 176px 收至 56px，菜单文字在 150ms 内淡出只留图标；再点击以同样时长展开回 176px，文字淡入。',
    promptEn:
      'On tap, the sidebar width transitions from 176px to 56px in 300ms with ease-in-out, menu labels fade out within 150ms leaving icons only; tapping again expands back to 176px over the same duration with labels fading in.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:flex;gap:12px;align-items:stretch;justify-content:center;min-height:100vh;margin:0;padding:24px;background:#f5f5f4;font-family:system-ui;box-sizing:border-box;}
.side{width:176px;border-radius:16px;background:#171717;color:#fff;padding:12px 8px;overflow:hidden;transition:width 280ms ease-in-out;}
.side.mini{width:60px;}
.row{display:flex;align-items:center;gap:10px;margin:2px 4px;padding:8px 10px;border:0;border-radius:8px;background:none;width:calc(100% - 8px);font-size:14px;white-space:nowrap;cursor:pointer;color:rgba(255,255,255,.6);}
.row:hover{background:rgba(255,255,255,.1);}
.row.on{background:rgba(255,255,255,.15);color:#fff;}
.row span{transition:opacity 150ms ease;}
.side.mini .row span{opacity:0;}
.tg{align-self:center;border:0;border-radius:8px;background:#171717;color:#fff;padding:8px 12px;font-size:12px;cursor:pointer;}
</style>
</head>
<body>
<aside class="side" id="side"><button class="row" type="button">⌂<span>首页</span></button><button class="row" type="button">▦<span>工作台</span></button><button class="row" type="button">✎<span>草稿箱</span></button><button class="row" type="button">⚙<span>设置</span></button></aside><button class="tg" id="tg" type="button">◀ 折叠侧栏</button>
<script>
var side=document.getElementById('side');var btn=document.getElementById('tg');btn.addEventListener('click',function(){var mini=side.classList.toggle('mini');btn.textContent=mini?'▶ 展开侧栏':'◀ 折叠侧栏';});document.querySelectorAll('.row').forEach(function(r){r.addEventListener('click',function(){document.querySelectorAll('.row').forEach(function(x){x.classList.remove('on');});r.classList.add('on');});});document.querySelector('.row').classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'breadcrumb-dropdown',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '面包屑下拉菜单',
    titleEn: 'Breadcrumb Dropdown',
    description: '点击面包屑中间层级，下拉列出被折叠的年份，选中后更新当前层级。',
    demoComponent: BreadcrumbDropdown,
    promptZh:
      '点击面包屑中间层级时，下拉菜单在 180ms 内从 opacity(0)、上移 6px、scale(0.96) 展开到原位；点击某一项后菜单收起，该项成为当前层级并以 #0284c7 高亮。',
    promptEn:
      'On tap, the dropdown expands from opacity(0), 6px above and scale(0.96) to its resting state in 180ms; choosing an item collapses the menu and makes it the current level, highlighted in #0284c7.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.wrap{position:relative;}
.trg{border:0;border-radius:999px;background:#171717;color:#fff;padding:10px 18px;font-size:14px;}
.menu{position:absolute;top:calc(100% + 8px);left:0;width:180px;margin:0;padding:4px;list-style:none;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.2);display:none;}
.menu.open{display:block;animation:pop 180ms ease-out;}
@keyframes pop{from{opacity:0;transform:translateY(-6px) scale(.96);}to{opacity:1;transform:translateY(0) scale(1);}}
.mi{display:block;width:100%;border:0;background:none;padding:9px 12px;border-radius:8px;font-size:14px;text-align:left;}
.mi:hover{background:#f5f5f5;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div class="wrap"><button class="trg" id="trg" type="button">2026 年上半年 ▾</button><ul class="menu" id="menu"><li><button class="mi" type="button">2024 年</button></li><li><button class="mi" type="button">2025 年</button></li><li><button class="mi" type="button">2026 年上半年</button></li></ul><p class="res" id="res">点击展开下拉菜单</p></div>
<script>
var menu=document.getElementById('menu');var trg=document.getElementById('trg');var res=document.getElementById('res');trg.addEventListener('click',function(){menu.classList.toggle('open');});document.querySelectorAll('.mi').forEach(function(b){b.addEventListener('click',function(){res.textContent='已选：'+b.textContent;menu.classList.remove('open');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tabs-scroll',
    componentCategory: '导航与标签',
    interactionType: '拖拽/滑动',
    titleZh: '标签页横向滚动',
    titleEn: 'Tabs Scroll',
    description: '标签超出宽度时可横向拖动滚动，左右箭头每次滚动 120px，点击切换选中。',
    demoComponent: TabsScroll,
    promptZh:
      '标签栏超出宽度时可横向拖动滚动，容器 overflow-x:auto 且 scroll-behavior:smooth；点击左右箭头每次平滑滚动 120px；点击标签时黑色胶囊背景以 spring(stiffness:500, damping:35) 滑到选中项。',
    promptEn:
      'When the tab bar overflows, it scrolls horizontally by dragging with overflow-x:auto and scroll-behavior:smooth; arrow buttons scroll 120px per tap; tapping a tab slides the dark pill background to it via spring(stiffness:500, damping:35).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.row{display:flex;align-items:center;gap:6px;width:340px;}
.arrow{flex:none;width:28px;height:28px;border:0;border-radius:50%;background:#171717;color:#fff;font-size:14px;cursor:pointer;}
.sc{flex:1;display:flex;gap:4px;overflow-x:auto;padding:4px;border-radius:999px;background:rgba(0,0,0,.08);scrollbar-width:none;scroll-behavior:smooth;}
.it{flex:none;position:relative;border:0;background:none;padding:8px 16px;border-radius:999px;font-size:14px;color:#525252;cursor:pointer;}
.it.on{background:#171717;color:#fff;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="row"><button class="arrow" id="l" type="button">‹</button><div class="sc" id="sc"><button class="it" type="button">推荐</button><button class="it" type="button">视频</button><button class="it" type="button">文章</button><button class="it" type="button">直播</button><button class="it" type="button">专栏</button><button class="it" type="button">播客</button><button class="it" type="button">活动</button><button class="it" type="button">榜单</button><button class="it" type="button">问答</button><button class="it" type="button">课程</button></div><button class="arrow" id="r" type="button">›</button></div><p class="res" id="res">当前频道：推荐</p></div>
<script>
var sc=document.getElementById('sc');var res=document.getElementById('res');document.getElementById('l').addEventListener('click',function(){sc.scrollBy({left:-120,behavior:'smooth'});});document.getElementById('r').addEventListener('click',function(){sc.scrollBy({left:120,behavior:'smooth'});});document.querySelectorAll('.it').forEach(function(t){t.addEventListener('click',function(){document.querySelectorAll('.it').forEach(function(x){x.classList.remove('on');});t.classList.add('on');res.textContent='当前频道：'+t.textContent;});});document.querySelector('.it').classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-underline',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '导航下划线',
    titleEn: 'Nav Underline',
    description: '悬停导航项时 2px 蓝色下划线以弹簧滑动跟随，点击固定到选中项。',
    demoComponent: NavUnderline,
    promptZh:
      '鼠标悬停导航项时，2px 蓝色下划线以 spring(stiffness:500, damping:35) 在约 220ms 内滑到该项下方并贴合宽度；点击把该项设为选中，文字加粗变深；鼠标离开后下划线回到选中项。',
    promptEn:
      'On hover, the 2px blue underline slides under the item via spring(stiffness:500, damping:35) in ~220ms, matching its width; clicking pins it to that item with bold darker text; when the pointer leaves, the line returns to the selected item.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{position:relative;display:flex;gap:24px;border-bottom:1px solid #e5e5e5;}
.lk{position:relative;border:0;background:none;padding:6px 2px 10px;font-size:14px;color:#737373;cursor:pointer;transition:color 150ms ease;}
.lk:hover{color:#171717;}
.lk.on{font-weight:600;color:#171717;}
.line{position:absolute;bottom:-1px;height:3px;border-radius:999px;background:#0ea5e9;transition:left 220ms cubic-bezier(.22,1,.36,1),width 220ms cubic-bezier(.22,1,.36,1);}
</style>
</head>
<body>
<div class="nav" id="nav"><button class="lk" type="button">首页</button><button class="lk" type="button">产品</button><button class="lk" type="button">解决方案</button><button class="lk" type="button">文档</button><button class="lk" type="button">关于我们</button><div class="line" id="line"></div></div>
<script>
var links=document.querySelectorAll('.lk');var line=document.getElementById('line');function move(el){line.style.left=el.offsetLeft+'px';line.style.width=el.offsetWidth+'px';}links.forEach(function(l){l.addEventListener('mouseenter',function(){move(l);});l.addEventListener('click',function(){links.forEach(function(x){x.classList.remove('on');});l.classList.add('on');move(l);});});links[0].classList.add('on');move(links[0]);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pagination',
    componentCategory: '导航与标签',
    interactionType: '按压/点击反馈',
    titleZh: '分页器',
    titleEn: 'Pagination',
    description: '点击页码或上一页/下一页切换，选中页码以弹簧放大并变深，首尾页禁用对应按钮。',
    demoComponent: Pagination,
    promptZh:
      '点击页码时，选中页码以 spring(stiffness:500, damping:20) 放大到 1.12 倍并变为深色背景；上一页/下一页每次增减 1 页，到达第 1 页或第 5 页时对应按钮置灰禁用。',
    promptEn:
      'On tap, the selected page scales to 1.12x via spring(stiffness:500, damping:20) with a dark background; Previous/Next move one page at a time, and the button is grayed out and disabled at page 1 or page 5.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.pg-wrap{display:flex;align-items:center;gap:6px;}
.pg{width:36px;height:36px;border:1px solid #e5e5e5;border-radius:8px;background:#fff;font-size:14px;color:#525252;cursor:pointer;transition:transform 150ms ease,background 150ms ease,color 150ms ease;}
.pg.on{background:#171717;color:#fff;transform:scale(1.12);}
.nav-b{border:1px solid #e5e5e5;border-radius:8px;background:#fff;padding:9px 12px;font-size:13px;color:#525252;cursor:pointer;}
.nav-b:disabled{opacity:.4;cursor:default;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="pg-wrap"><button class="nav-b" id="prev" type="button">‹ 上一页</button><button class="pg" type="button">1</button><button class="pg" type="button">2</button><button class="pg" type="button">3</button><button class="pg" type="button">4</button><button class="pg" type="button">5</button><button class="nav-b" id="next" type="button">下一页 ›</button></div><p class="res" id="res">第 1 / 5 页</p></div>
<script>
var pages=document.querySelectorAll('.pg');var res=document.getElementById('res');var cur=1;var total=5;function go(p){cur=Math.min(total,Math.max(1,p));pages.forEach(function(x,i){x.classList.toggle('on',i===cur-1);});res.textContent='第 '+cur+' / '+total+' 页';document.getElementById('prev').disabled=cur===1;document.getElementById('next').disabled=cur===total;}pages.forEach(function(x,i){x.addEventListener('click',function(){go(i+1);});});document.getElementById('prev').addEventListener('click',function(){go(cur-1);});document.getElementById('next').addEventListener('click',function(){go(cur+1);});go(1);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'stepper-indicator',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '步骤指示器',
    titleEn: 'Stepper Indicator',
    description: '点击步骤圆点跳转，绿色进度线填充到该步，已完成步骤显示 ✓，当前步骤放大。',
    demoComponent: StepperIndicator,
    promptZh:
      '点击步骤圆点时，绿色进度线在 350ms 内以 ease-in-out 填充到目标步；已完成步骤圆点变绿并显示 ✓，当前步骤圆点以 spring(stiffness:400, damping:20) 放大到 1.15 倍，未到达步骤保持灰色。',
    promptEn:
      'On tap, the green progress line fills to the target step in 350ms with ease-in-out; completed steps turn green with a ✓, the current step scales to 1.15 via spring(stiffness:400, damping:20), and upcoming steps stay gray.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.steps{position:relative;display:flex;justify-content:space-between;width:340px;}
.track{position:absolute;left:16px;right:16px;top:16px;height:2px;background:#e5e5e5;}
.fill{position:absolute;left:16px;top:16px;height:2px;background:#22c55e;width:0;transition:width 350ms ease-in-out;}
.step{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:6px;width:64px;border:0;background:none;cursor:pointer;font-size:11px;color:#737373;}
.dot{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#e5e5e5;color:#737373;font-size:12px;font-weight:700;box-shadow:0 0 0 4px #f5f5f4;transition:background 200ms ease,color 200ms ease,transform 200ms ease;}
.step.done .dot{background:#22c55e;color:#fff;}
.step.now .dot{background:#171717;color:#fff;transform:scale(1.15);}
.step.now{color:#171717;font-weight:600;}
</style>
</head>
<body>
<div class="steps" id="steps"><div class="track"></div><div class="fill" id="fill"></div><button class="step" type="button"><span class="dot">1</span>选购</button><button class="step" type="button"><span class="dot">2</span>下单</button><button class="step" type="button"><span class="dot">3</span>支付</button><button class="step" type="button"><span class="dot">4</span>完成</button></div>
<script>
var steps=document.querySelectorAll('.step');var fill=document.getElementById('fill');function go(i){steps.forEach(function(s,j){s.classList.toggle('done',j<i);s.classList.toggle('now',j===i);s.querySelector('.dot').textContent=j<i?'✓':String(j+1);});fill.style.width=(i/(steps.length-1))*100+'%';}steps.forEach(function(s,i){s.addEventListener('click',function(){go(i);});});go(1);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-search-expand',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '导航搜索展开',
    titleEn: 'Nav Search Expand',
    description: '点击放大镜图标，搜索框从 40px 展开到 220px 并自动聚焦，Esc 收起清空。',
    demoComponent: NavSearchExpand,
    promptZh:
      '点击放大镜图标时，搜索框宽度以 spring(stiffness:400, damping:30) 在约 250ms 内从 40px 展开到 220px，展开后 120ms 自动聚焦输入框；输入实时显示搜索词，按 Esc 在 200ms 内收起并清空。',
    promptEn:
      'On tap, the search box expands from 40px to 220px via spring(stiffness:400, damping:30) in ~250ms and auto-focuses after 120ms; typing shows the query live; pressing Esc collapses it within 200ms and clears the text.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;align-items:center;justify-content:space-between;width:340px;border-radius:12px;background:#171717;color:#fff;padding:10px 16px;}
.search{display:flex;align-items:center;height:32px;width:40px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden;transition:width 300ms cubic-bezier(.22,1,.36,1);}
.search.open{width:220px;}
.search button{flex:none;width:40px;height:32px;border:0;background:none;color:#fff;font-size:14px;cursor:pointer;}
.search input{flex:1;min-width:0;border:0;background:none;color:#fff;font-size:14px;outline:none;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="bar"><b>◆ 导航</b><div class="search" id="sw"><button id="sb" type="button">⌕</button><input id="si" placeholder="搜索…"></div></div><p class="res" id="res">点击放大镜展开搜索框，Esc 收起</p></div>
<script>
var sw=document.getElementById('sw');var si=document.getElementById('si');var res=document.getElementById('res');document.getElementById('sb').addEventListener('click',function(){sw.classList.add('open');setTimeout(function(){si.focus();},120);});si.addEventListener('input',function(){res.textContent=si.value?('正在搜索：'+si.value):'点击放大镜展开搜索框，Esc 收起';});si.addEventListener('keydown',function(e){if(e.key==='Escape'){sw.classList.remove('open');si.value='';res.textContent='点击放大镜展开搜索框，Esc 收起';}});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'category-filter-nav',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '分类筛选导航',
    titleEn: 'Category Filter Nav',
    description: '点击分类胶囊，选中项背景滑动跟随，下方列表即时过滤出对应条目。',
    demoComponent: CategoryFilterNav,
    promptZh:
      '点击分类胶囊时，深色背景以 spring(stiffness:400, damping:30) 在约 250ms 内滑到选中项下方并贴合宽度；下方条目以 180ms 淡入并从 scale(0.9) 放大到原位，只显示该分类内容。',
    promptEn:
      'On tap, the dark background slides under the selected category via spring(stiffness:400, damping:30) in ~250ms, matching its width; the list below fades in from scale(0.9) over 180ms, showing only that category.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.chips{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(0,0,0,.08);}
.chip{position:relative;border:0;background:none;padding:8px 16px;border-radius:999px;font-size:14px;color:#525252;cursor:pointer;}
.chip.on{background:#171717;color:#fff;}
.chip span{font-size:11px;opacity:.7;}
.list{display:flex;gap:8px;margin-top:12px;}
.card{border-radius:8px;background:#fff;padding:10px 14px;font-size:13px;color:#525252;box-shadow:0 2px 8px rgba(0,0,0,.08);}
</style>
</head>
<body>
<div><div class="chips" id="chips"><button class="chip" type="button">全部 <span>24</span></button><button class="chip" type="button">设计 <span>9</span></button><button class="chip" type="button">开发 <span>8</span></button><button class="chip" type="button">产品 <span>7</span></button></div><div class="list" id="list"></div></div>
<script>
var data={'设计':['设计 · 9 条效果'],'开发':['开发 · 8 条效果'],'产品':['产品 · 7 条效果']};var chips=document.querySelectorAll('.chip');var list=document.getElementById('list');function render(name){list.innerHTML='';var names=name==='全部'?['设计','开发','产品']:[name];names.forEach(function(n){var d=document.createElement('div');d.className='card';d.textContent=data[n][0];list.appendChild(d);});}chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('on');});c.classList.add('on');render(c.textContent.trim().split(' ')[0]);});});chips[0].classList.add('on');render('全部');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'floating-nav-ball',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '悬浮导航球',
    titleEn: 'Floating Nav Ball',
    description: '点击右下角圆球，主按钮旋转 45°，四个子按钮呈扇形依次弹出，再点收回。',
    demoComponent: FloatingNavBall,
    promptZh:
      '点击主按钮时，主按钮以 spring(stiffness:400, damping:25) 旋转 45°，四个子按钮以 spring(stiffness:400, damping:24) 从原点向扇形位置弹出，依次间隔 40ms，从 scale(0.6)、opacity(0) 到原位；再点击按相反顺序收回。',
    promptEn:
      'On tap, the main button rotates 45° via spring(stiffness:400, damping:25), and four child buttons fan out from the center via spring(stiffness:400, damping:24), staggered by 40ms from scale(0.6) and opacity(0); tapping again collapses them in reverse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{margin:0;min-height:100vh;background:#fafafa;font-family:system-ui;}
.hint{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font-size:13px;color:#a3a3a3;}
.wrap{position:fixed;right:20px;bottom:20px;}
.kid{position:absolute;right:0;bottom:0;width:44px;height:44px;border:1px solid #e5e5e5;border-radius:50%;background:#fff;font-size:16px;color:#404040;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.12);opacity:0;transform:translate(0,0) scale(.8);pointer-events:none;transition:opacity 220ms ease,transform 220ms cubic-bezier(.22,1,.36,1);}
.wrap.open .kid{opacity:1;pointer-events:auto;}
.fab{position:relative;width:48px;height:48px;border:0;border-radius:50%;background:#171717;color:#fff;font-size:20px;cursor:pointer;box-shadow:0 12px 24px rgba(0,0,0,.3);transition:transform 220ms cubic-bezier(.22,1,.36,1);}
.wrap.open .fab{transform:rotate(45deg);}
</style>
</head>
<body>
<p class="hint" id="hint">点右下角 + 展开扇形菜单</p><div class="wrap" id="wrap"><button class="kid" type="button" data-x="0" data-y="-64" data-n="首页">⌂</button><button class="kid" type="button" data-x="56" data-y="-32" data-n="新建">✎</button><button class="kid" type="button" data-x="56" data-y="32" data-n="搜索">⌕</button><button class="kid" type="button" data-x="0" data-y="64" data-n="设置">⚙</button><button class="fab" id="fab" type="button">＋</button></div>
<script>
var wrap=document.getElementById('wrap');var hint=document.getElementById('hint');document.getElementById('fab').addEventListener('click',function(){wrap.classList.toggle('open');});document.querySelectorAll('.kid').forEach(function(k,i){k.style.transitionDelay=(wrap.classList.contains('open')?i*40:0)+'ms';k.addEventListener('click',function(){hint.textContent='已选：'+k.getAttribute('data-n');wrap.classList.remove('open');});});var obs=new MutationObserver(function(){document.querySelectorAll('.kid').forEach(function(k,i){k.style.transform=wrap.classList.contains('open')?('translate('+k.getAttribute('data-x')+'px,'+k.getAttribute('data-y')+'px) scale(1)'):'translate(0,0) scale(.8)';k.style.transitionDelay=wrap.classList.contains('open')?(i*40)+'ms':'0ms';});});obs.observe(wrap,{attributes:true});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-highlight-follow',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '导航高亮跟随',
    titleEn: 'Nav Highlight Follow',
    description: '悬停导航项时白色高亮块以弹簧滑动跟随，点击固定选中状态。',
    demoComponent: NavHighlightFollow,
    promptZh:
      '鼠标悬停导航项时，白色高亮块以 spring(stiffness:500, damping:32) 在约 220ms 内滑到该项下方，带 1px 描边与柔和阴影；点击把该项设为选中，文字加粗；鼠标离开后高亮回到选中项。',
    promptEn:
      'On hover, the white highlight block slides under the item via spring(stiffness:500, damping:32) in ~220ms, with a 1px ring and soft shadow; clicking pins it to that item with bold text; when the pointer leaves, the highlight returns to the selected item.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{position:relative;display:flex;padding:4px;border-radius:999px;background:rgba(0,0,0,.08);}
.it{position:relative;z-index:1;border:0;background:none;padding:8px 18px;border-radius:999px;font-size:14px;color:#737373;}
.it.on{color:#171717;}
.pill{position:absolute;top:4px;bottom:4px;border-radius:999px;background:#ffffff;transition:left 250ms cubic-bezier(.22,1,.36,1),width 250ms cubic-bezier(.22,1,.36,1);}
</style>
</head>
<body>
<div class="nav" id="nav"><div class="pill" id="pill"></div><button class="it" type="button">首页</button><button class="it" type="button">产品</button><button class="it" type="button">定价</button><button class="it" type="button">文档</button><button class="it" type="button">社区</button></div>
<script>
var items=document.querySelectorAll('.it');var pill=document.getElementById('pill');function move(el){pill.style.left=el.offsetLeft+'px';pill.style.width=el.offsetWidth+'px';}items.forEach(function(t){t.addEventListener('click',function(){items.forEach(function(x){x.classList.remove('on');});t.classList.add('on');move(t);});});items[0].classList.add('on');move(items[0]);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-dot-indicator',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '导航圆点指示器',
    titleEn: 'Nav Dot Indicator',
    description: '点击圆点切换页面，选中圆点拉长为 24px 胶囊并变深，页面标题同步切换。',
    demoComponent: NavDotIndicator,
    promptZh:
      '点击圆点时，选中圆点宽度以 spring(stiffness:500, damping:30) 在约 220ms 内从 8px 拉长为 24px 胶囊并变为 #171717，其余圆点缩回 8px 浅灰；上方页面标题同步切换为对应名称。',
    promptEn:
      'On tap, the selected dot stretches from 8px to a 24px pill via spring(stiffness:500, damping:30) in ~220ms and turns #171717, while the others shrink back to 8px light gray; the page title above switches to match.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.view{display:grid;place-items:center;width:300px;height:96px;border-radius:12px;background:#fff;font-size:14px;font-weight:500;color:#404040;box-shadow:0 4px 16px rgba(0,0,0,.08);margin-bottom:16px;}
.dots{display:flex;gap:8px;}
.dt{width:8px;height:8px;border:0;border-radius:999px;background:#d4d4d4;cursor:pointer;padding:0;transition:width 250ms cubic-bezier(.22,1,.36,1),background 200ms ease;}
.dt.on{width:24px;background:#171717;}
</style>
</head>
<body>
<div><div class="view" id="view">概览页面</div><div class="dots" id="dots"><button class="dt" type="button" aria-label="概览"></button><button class="dt" type="button" aria-label="数据"></button><button class="dt" type="button" aria-label="报表"></button><button class="dt" type="button" aria-label="设置"></button></div></div>
<script>
var dots=document.querySelectorAll('.dt');var view=document.getElementById('view');var names=["概览", "数据", "报表", "设置"];dots.forEach(function(d,i){d.addEventListener('click',function(){dots.forEach(function(x){x.classList.remove('on');});d.classList.add('on');view.textContent=names[i]+'页面';});});dots[0].classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'vertical-tabs',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '垂直标签页',
    titleEn: 'Vertical Tabs',
    description: '点击左侧竖排标签，白色背景块滑动跟随，右侧内容区淡入切换为对应列表。',
    demoComponent: VerticalTabs,
    promptZh:
      '点击左侧竖排标签时，白色背景块以 spring(stiffness:400, damping:30) 在约 220ms 内滑到选中标签；右侧内容区在 180ms 内从 opacity(0)、右移 8px 淡入切换为对应列表。',
    promptEn:
      'On tap, the white background block slides to the selected vertical tab via spring(stiffness:400, damping:30) in ~220ms; the right panel fades in from opacity(0) and 8px to the right over 180ms, showing the matching list.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:flex;gap:12px;justify-content:center;align-items:stretch;min-height:100vh;margin:0;padding:24px;background:#f5f5f4;font-family:system-ui;box-sizing:border-box;}
.side{display:flex;flex-direction:column;gap:4px;width:96px;border-radius:12px;background:rgba(0,0,0,.06);padding:4px;}
.vt{border:0;border-radius:8px;background:none;padding:8px 12px;font-size:14px;text-align:left;color:#737373;cursor:pointer;}
.vt.on{background:#fff;font-weight:600;color:#171717;box-shadow:0 1px 4px rgba(0,0,0,.1);}
.panel{width:200px;border-radius:12px;background:#fff;padding:12px;box-shadow:0 4px 16px rgba(0,0,0,.08);}
.item{border-radius:8px;background:#fafafa;padding:8px 12px;font-size:13px;color:#525252;margin-bottom:8px;}
</style>
</head>
<body>
<div class="side" id="side"><button class="vt" type="button">全部</button><button class="vt" type="button">收藏</button><button class="vt" type="button">最近</button></div><div class="panel" id="panel"></div>
<script>
var data=[["效果 A", "效果 B", "效果 C"], ["效果 A", "效果 C"], ["效果 B"]];var btns=document.querySelectorAll('.vt');var panel=document.getElementById('panel');function render(i){panel.innerHTML='';data[i].forEach(function(n){var d=document.createElement('div');d.className='item';d.textContent=n;panel.appendChild(d);});}btns.forEach(function(b,i){b.addEventListener('click',function(){btns.forEach(function(x){x.classList.remove('on');});b.classList.add('on');render(i);});});btns[0].classList.add('on');render(0);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'mega-menu-nav',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '巨型菜单导航',
    titleEn: 'Mega Menu Nav',
    description: '悬停或点击“产品”展开三列巨型菜单面板，移出或再点收起，选中项显示在下方。',
    demoComponent: MegaMenuNav,
    promptZh:
      '悬停或点击“产品”时，三列巨型菜单面板在 200ms 内以 ease-out 从 opacity(0)、上移 8px、scale(0.98) 展开到原位；鼠标移出面板或再点击时收起；点击菜单项后下方显示已选项。',
    promptEn:
      'On hover or tap of Products, the three-column mega menu expands from opacity(0), 8px above and scale(0.98) to its resting state in 200ms with ease-out; it collapses when the pointer leaves or on a second tap; choosing an item shows it below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.col{display:flex;flex-direction:column;align-items:center;}
.nav{display:flex;gap:24px;border-radius:999px;background:#171717;color:#fff;padding:10px 24px;font-size:14px;}
.nav button{border:0;background:none;color:#fff;font-size:14px;cursor:pointer;}
.panel{display:none;grid-template-columns:repeat(3,1fr);gap:16px;width:380px;margin-top:8px;border-radius:16px;background:#fff;padding:16px;box-shadow:0 24px 60px rgba(0,0,0,.2);animation:pop 200ms ease-out;}
.panel.open{display:grid;}
@keyframes pop{from{opacity:0;transform:translateY(-8px) scale(.98);}to{opacity:1;transform:translateY(0) scale(1);}}
.ct{margin:0 0 8px;font-size:11px;font-weight:600;color:#a3a3a3;}
.ci{display:block;width:100%;border:0;background:none;padding:6px 8px;border-radius:8px;font-size:14px;text-align:left;color:#404040;cursor:pointer;}
.ci:hover{background:#f5f5f5;}
.res{margin-top:12px;font-size:13px;color:#737373;}
</style>
</head>
<body>
<div class="col"><nav class="nav"><button type="button">首页</button><button id="mg" type="button">产品 ▾</button><button type="button">定价</button></nav><div class="panel" id="panel"><div><p class="ct">产品</p><button class="ci" type="button">工作台</button><button class="ci" type="button">组件库</button><button class="ci" type="button">模板</button></div><div><p class="ct">资源</p><button class="ci" type="button">文档</button><button class="ci" type="button">教程</button><button class="ci" type="button">示例</button></div><div><p class="ct">支持</p><button class="ci" type="button">帮助中心</button><button class="ci" type="button">社区</button><button class="ci" type="button">联系我们</button></div></div><p class="res" id="res">悬停或点击“产品”展开巨型菜单</p></div>
<script>
var panel=document.getElementById('panel');var res=document.getElementById('res');document.getElementById('mg').addEventListener('click',function(){panel.classList.toggle('open');});document.getElementById('mg').addEventListener('mouseenter',function(){panel.classList.add('open');});panel.addEventListener('mouseleave',function(){panel.classList.remove('open');});document.querySelectorAll('.ci').forEach(function(b){b.addEventListener('click',function(){res.textContent='已选：'+b.textContent;panel.classList.remove('open');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'sticky-nav-hide',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '滚动隐藏导航',
    titleEn: 'Sticky Nav Hide',
    description: '容器内向下滚动时顶栏上滑隐藏，向上滚动时滑回出现，滚动超过 60px 才触发。',
    demoComponent: StickyNavHide,
    promptZh:
      '容器内向下滚动且滚动距离超过 60px 时，顶栏在 250ms 内以 ease-out 上滑 translateY(-100%) 隐藏；向上滚动时在同样时长内滑回原位；滚动距离小于 60px 时顶栏保持显示。',
    promptEn:
      'When scrolling down past 60px inside the container, the top bar slides up with translateY(-100%) in 250ms with ease-out; scrolling up slides it back over the same duration; below 60px the bar stays visible.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{margin:0;min-height:100vh;background:#f5f5f4;font-family:system-ui;}
.box{position:relative;height:100vh;max-width:480px;margin:0 auto;background:#fff;overflow:hidden;}
header{position:absolute;left:0;right:0;top:0;height:44px;display:flex;align-items:center;justify-content:space-between;background:#171717;color:#fff;padding:0 16px;font-size:14px;transition:transform 250ms ease-out;z-index:2;}
header.hide{transform:translateY(-100%);}
.scroll{height:100%;overflow-y:auto;padding:56px 16px 12px;font-size:13px;line-height:1.9;color:#525252;box-sizing:border-box;}
</style>
</head>
<body>
<div class="box"><header id="hd"><b>◆ 导航</b><span>向下滚隐藏</span></header><div class="scroll" id="sc"><p>第 1 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 2 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 3 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 4 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 5 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 6 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 7 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 8 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 9 行 · 向下滚动顶栏滑走，向上滚动滑回</p><p>第 10 行 · 向下滚动顶栏滑走，向上滚动滑回</p></div></div>
<script>
var sc=document.getElementById('sc');var hd=document.getElementById('hd');var last=0;sc.addEventListener('scroll',function(){var y=sc.scrollTop;hd.classList.toggle('hide',y>last&&y>60);last=y;});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'segmented-nav',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '分段导航',
    titleEn: 'Segmented Nav',
    description: '点击分段选项，白色滑块以弹簧滑到选中段，下方数值随之淡入变化。',
    demoComponent: SegmentedNav,
    promptZh:
      '点击分段选项时，白色滑块以 spring(stiffness:500, damping:35) 在约 250ms 内滑到选中段并贴合宽度；下方数值在 180ms 内从 opacity(0)、下移 6px 淡入更新为对应时段的数据。',
    promptEn:
      'On tap, the white thumb slides to the selected segment via spring(stiffness:500, damping:35) in ~250ms, matching its width; the value below fades in from opacity(0) and 6px below over 180ms with the matching period data.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.seg{position:relative;display:flex;padding:4px;border-radius:999px;background:rgba(0,0,0,.12);}
.it{position:relative;z-index:1;border:0;background:none;padding:8px 24px;border-radius:999px;font-size:14px;color:#737373;cursor:pointer;}
.it.on{color:#171717;}
.thumb{position:absolute;top:4px;bottom:4px;border-radius:999px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.15);transition:left 250ms cubic-bezier(.22,1,.36,1),width 250ms cubic-bezier(.22,1,.36,1);}
.val{margin-top:16px;font-size:14px;color:#525252;text-align:center;}
</style>
</head>
<body>
<div><div class="seg" id="seg"><div class="thumb" id="thumb"></div><button class="it" type="button">日</button><button class="it" type="button">周</button><button class="it" type="button">月</button></div><p class="val" id="val">今日新增 128</p></div>
<script>
var items=document.querySelectorAll('.it');var thumb=document.getElementById('thumb');var val=document.getElementById('val');var values=["今日新增 128", "本周新增 842", "本月新增 3,214"];function move(el){thumb.style.left=el.offsetLeft+'px';thumb.style.width=el.offsetWidth+'px';}items.forEach(function(t,i){t.addEventListener('click',function(){items.forEach(function(x){x.classList.remove('on');});t.classList.add('on');move(t);val.textContent=values[i];});});items[0].classList.add('on');move(items[0]);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'icon-nav-rail',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '图标导航轨',
    titleEn: 'Icon Nav Rail',
    description: '点击竖排图标轨切换选中项，左侧出现彩色指示条，悬停浮现文字标签。',
    demoComponent: IconNavRail,
    promptZh:
      '点击图标时，选中项背景变亮，左侧 4px 彩色指示条以 layout 动画滑到该项；悬停图标时文字标签在 150ms 内从左移 4px、opacity(0) 浮现到图标右侧；点击切换当前页面名称。',
    promptEn:
      'On tap, the selected icon brightens and a 4px accent bar slides to it via a layout animation; hovering an icon reveals its text label from 4px left and opacity(0) within 150ms; the current page name updates below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.rail{display:flex;flex-direction:column;gap:4px;border-radius:16px;background:#171717;padding:8px;}
.cell{position:relative;}
.ic{position:relative;width:44px;height:44px;border:0;border-radius:12px;background:none;color:#a3a3a3;font-size:18px;cursor:pointer;}
.ic:hover{background:rgba(255,255,255,.08);color:#fff;}
.ic.on{background:rgba(255,255,255,.15);color:#fff;}
.tip{position:absolute;left:calc(100% + 8px);top:50%;transform:translateY(-50%) translateX(-4px);white-space:nowrap;border-radius:8px;background:#171717;color:#fff;padding:4px 8px;font-size:12px;opacity:0;pointer-events:none;transition:opacity 150ms ease,transform 150ms ease;}
.cell:hover .tip{opacity:1;transform:translateY(-50%) translateX(0);}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="rail" id="rail"><div class="cell"><button class="ic" type="button" data-n="首页">⌂</button><span class="tip">首页</span></div><div class="cell"><button class="ic" type="button" data-n="工作台">▦</button><span class="tip">工作台</span></div><div class="cell"><button class="ic" type="button" data-n="消息">✉</button><span class="tip">消息</span></div><div class="cell"><button class="ic" type="button" data-n="设置">⚙</button><span class="tip">设置</span></div></div><p class="res" id="res">当前：首页</p></div>
<script>
var btns=document.querySelectorAll('.ic');var res=document.getElementById('res');btns.forEach(function(b){b.addEventListener('click',function(){btns.forEach(function(x){x.classList.remove('on');});b.classList.add('on');res.textContent='当前：'+b.getAttribute('data-n');});});btns[0].classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-badge-dot',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '导航角标点',
    titleEn: 'Nav Badge Dot',
    description: '未读导航项右上角有红色圆点，点击该项后圆点消失表示已读，选中项变深。',
    demoComponent: NavBadgeDot,
    promptZh:
      '点击带红色圆点的导航项时，红点以缩放动画消失表示已读，同时该项背景变为 #171717、文字变白；未点击的未读项红点保持显示，已读项不再出现红点。',
    promptEn:
      'Tapping a nav item with a red dot makes the dot disappear with a scale animation to mark it read, while the item turns #171717 with white text; unread items keep their dot until tapped.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;gap:8px;border-radius:16px;background:#fff;padding:8px;box-shadow:0 8px 24px rgba(0,0,0,.12);}
.tab{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;border:0;border-radius:12px;background:none;padding:8px 16px;font-size:12px;color:#737373;cursor:pointer;}
.tab.on{background:#171717;color:#fff;}
.tab .ic{font-size:18px;line-height:1;}
.dot{position:absolute;top:6px;right:10px;width:10px;height:10px;border-radius:50%;background:#ef4444;border:2px solid #fff;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><nav class="bar"><button class="tab" type="button"><span class="ic">⌂</span>首页</button><button class="tab" type="button"><span class="ic">✉</span>消息<span class="dot"></span></button><button class="tab" type="button"><span class="ic">◉</span>通知<span class="dot"></span></button><button class="tab" type="button"><span class="ic">⚙</span>设置</button></nav><p class="res">点击带红点的导航项，红点消失表示已读</p></div>
<script>
var tabs=document.querySelectorAll('.tab');tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');var d=t.querySelector('.dot');if(d)d.remove();});});tabs[0].classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dropdown-nav-menu',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '下拉导航菜单',
    titleEn: 'Dropdown Nav Menu',
    description: '点击“更多”展开下拉菜单，选中一项后菜单收起并在下方显示已选项。',
    demoComponent: DropdownNavMenu,
    promptZh:
      '点击“更多”时，下拉菜单在 180ms 内从 opacity(0)、上移 6px、scale(0.96) 展开到原位；点击菜单项后菜单收起，下方文字更新为已选项；箭头随展开收起上下翻转。',
    promptEn:
      'On tap, the dropdown expands from opacity(0), 6px above and scale(0.96) in 180ms; choosing an item collapses the menu and updates the text below; the chevron flips with the open state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.wrap{position:relative;}
.trg{border:0;border-radius:999px;background:#171717;color:#fff;padding:10px 18px;font-size:14px;}
.menu{position:absolute;top:calc(100% + 8px);left:0;width:180px;margin:0;padding:4px;list-style:none;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.2);display:none;}
.menu.open{display:block;animation:pop 180ms ease-out;}
@keyframes pop{from{opacity:0;transform:translateY(-6px) scale(.96);}to{opacity:1;transform:translateY(0) scale(1);}}
.mi{display:block;width:100%;border:0;background:none;padding:9px 12px;border-radius:8px;font-size:14px;text-align:left;}
.mi:hover{background:#f5f5f5;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div class="wrap"><button class="trg" id="trg" type="button">更多 ▾</button><ul class="menu" id="menu"><li><button class="mi" type="button">模板中心</button></li><li><button class="mi" type="button">插件市场</button></li><li><button class="mi" type="button">API 文档</button></li><li><button class="mi" type="button">更新日志</button></li></ul><p class="res" id="res">点击展开下拉菜单</p></div>
<script>
var menu=document.getElementById('menu');var trg=document.getElementById('trg');var res=document.getElementById('res');trg.addEventListener('click',function(){menu.classList.toggle('open');});document.querySelectorAll('.mi').forEach(function(b){b.addEventListener('click',function(){res.textContent='已选：'+b.textContent;menu.classList.remove('open');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'closable-tabs',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '可关闭标签页',
    titleEn: 'Closable Tabs',
    description: '点击 × 关闭标签，关闭时标签收缩淡出；全部关完后出现恢复全部标签按钮。',
    demoComponent: ClosableTabs,
    promptZh:
      '点击标签上的 × 时，该标签在 200ms 内从 scale(1) 缩小到 scale(0.8) 并淡出、宽度收为 0 后移除；关闭当前选中标签时自动选中第一个剩余标签；全部关闭后出现恢复按钮，点击恢复全部标签。',
    promptEn:
      'Clicking the × on a tab shrinks it from scale(1) to scale(0.8) and fades it out over 200ms, collapsing its width to 0 before removal; closing the active tab selects the first remaining tab; when all are closed a restore button appears.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;gap:4px;border-radius:12px;background:rgba(0,0,0,.06);padding:4px;}
.tab{display:flex;align-items:center;gap:6px;border-radius:8px;background:none;padding:6px 10px;font-size:14px;color:#737373;transition:opacity 200ms ease,transform 200ms ease;}
.tab.on{background:#fff;font-weight:600;color:#171717;box-shadow:0 1px 4px rgba(0,0,0,.1);}
.tn{border:0;background:none;font-size:14px;color:inherit;cursor:pointer;padding:0;}
.x{border:0;border-radius:50%;background:none;padding:0 4px;font-size:12px;color:#a3a3a3;cursor:pointer;}
.x:hover{background:#e5e5e5;color:#171717;}
.restore{display:none;margin-top:12px;border:0;border-radius:8px;background:#171717;color:#fff;padding:8px 16px;font-size:14px;cursor:pointer;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="bar" id="bar"><span class="tab on0"><button class="tn" type="button">首页</button><button class="x" type="button" aria-label="关闭">×</button></span><span class="tab on0"><button class="tn" type="button">工作台</button><button class="x" type="button" aria-label="关闭">×</button></span><span class="tab on0"><button class="tn" type="button">报表</button><button class="x" type="button" aria-label="关闭">×</button></span><span class="tab on0"><button class="tn" type="button">设置</button><button class="x" type="button" aria-label="关闭">×</button></span></div><button class="restore" id="rs" type="button">恢复全部标签</button><p class="res" id="res">当前标签：首页</p></div>
<script>
var bar=document.getElementById('bar');var res=document.getElementById('res');var rs=document.getElementById('rs');var all=['首页','工作台','报表','设置'];function bind(){document.querySelectorAll('.tab').forEach(function(t){t.querySelector('.tn').addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on');});t.classList.add('on');res.textContent='当前标签：'+t.querySelector('.tn').textContent;});t.querySelector('.x').addEventListener('click',function(){var wasOn=t.classList.contains('on');t.remove();if(!document.querySelector('.tab')){rs.style.display='inline-block';res.textContent='标签已全部关闭';}else if(wasOn){var f=document.querySelector('.tab');f.classList.add('on');res.textContent='当前标签：'+f.querySelector('.tn').textContent;}});});}rs.addEventListener('click',function(){bar.innerHTML='';all.forEach(function(n){var s=document.createElement('span');s.className='tab';s.innerHTML='<button class="tn" type="button">'+n+'</button><button class="x" type="button">×</button>';bar.appendChild(s);});rs.style.display='none';bind();var f=document.querySelector('.tab');f.classList.add('on');res.textContent='当前标签：首页';});bind();document.querySelector('.tab').classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'wizard-nav',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '向导导航',
    titleEn: 'Wizard Nav',
    description: '上一步/下一步切换向导步骤，顶部蓝色进度条填充，步骤圆点依次点亮变 ✓。',
    demoComponent: WizardNav,
    promptZh:
      '点击下一步或上一步时，当前步骤在 350ms 内以 ease-in-out 前进或后退一格，顶部蓝色进度条按 (step+1)/3 的比例填充；已完成步骤圆点变蓝并显示 ✓，当前步骤圆点变深；首步禁用上一步、末步禁用下一步。',
    promptEn:
      'Clicking Next or Previous moves one step in 350ms with ease-in-out, and the blue progress bar fills to (step+1)/3; completed steps turn blue with a ✓ and the current step darkens; Previous is disabled on the first step and Next on the last.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.wz{width:320px;text-align:center;}
.row{display:flex;gap:8px;justify-content:space-between;}
.st{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;border:0;background:none;font-size:11px;color:#737373;cursor:pointer;}
.d{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#e5e5e5;color:#737373;font-size:12px;font-weight:700;transition:background 200ms ease,color 200ms ease;}
.st.done .d{background:#0284c7;color:#fff;}
.st.now .d{background:#171717;color:#fff;}
.st.now{color:#171717;font-weight:600;}
.prog{height:6px;border-radius:999px;background:#e5e5e5;margin:16px 0;overflow:hidden;}
.fill{height:100%;background:#0284c7;width:33%;transition:width 350ms ease-in-out;}
.btns{display:flex;gap:8px;justify-content:center;}
.btns button{border:1px solid #e5e5e5;border-radius:8px;background:#fff;padding:8px 16px;font-size:14px;cursor:pointer;}
.btns button.pri{background:#171717;color:#fff;border-color:#171717;}
.btns button:disabled{opacity:.4;}
</style>
</head>
<body>
<div class="wz"><div class="row" id="row"><button class="st" type="button"><span class="d">1</span>基本信息</button><button class="st" type="button"><span class="d">2</span>选择方案</button><button class="st" type="button"><span class="d">3</span>确认提交</button></div><div class="prog"><div class="fill" id="fill"></div></div><div class="btns"><button id="prev" type="button">上一步</button><button class="pri" id="next" type="button">下一步</button></div></div>
<script>
var steps=document.querySelectorAll('.st');var fill=document.getElementById('fill');var cur=0;function go(i){cur=Math.min(steps.length-1,Math.max(0,i));steps.forEach(function(s,j){s.classList.toggle('done',j<cur);s.classList.toggle('now',j===cur);s.querySelector('.d').textContent=j<cur?'✓':String(j+1);});fill.style.width=((cur+1)/steps.length)*100+'%';document.getElementById('prev').disabled=cur===0;document.getElementById('next').disabled=cur===steps.length-1;}steps.forEach(function(s,i){s.addEventListener('click',function(){go(i);});});document.getElementById('prev').addEventListener('click',function(){go(cur-1);});document.getElementById('next').addEventListener('click',function(){go(cur+1);});go(0);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'scroll-spy-nav',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '滚动侦测导航',
    titleEn: 'Scroll Spy Nav',
    description: '滚动内容区时左侧导航自动高亮当前章节，点击章节平滑滚动定位到对应位置。',
    demoComponent: ScrollSpyNav,
    promptZh:
      '滚动内容区时，根据各章节 offsetTop 与 scrollTop 的比较实时计算当前章节，左侧导航项在 150ms 内切换为深色高亮；点击章节时调用 scrollTo({ behavior: "smooth" }) 平滑滚动到对应位置。',
    promptEn:
      'While scrolling, the current section is computed live from each section offsetTop versus scrollTop, and the left nav highlights it in dark within 150ms; clicking a section calls scrollTo({ behavior: "smooth" }) to glide to it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:flex;gap:12px;justify-content:center;align-items:flex-start;min-height:100vh;margin:0;padding:24px;background:#f5f5f4;font-family:system-ui;box-sizing:border-box;}
.side{display:flex;flex-direction:column;gap:4px;width:80px;}
.nl{border:0;border-radius:8px;background:none;padding:8px;font-size:13px;color:#737373;text-align:left;cursor:pointer;}
.nl.on{background:#171717;color:#fff;font-weight:600;}
.box{width:300px;height:280px;overflow-y:auto;border-radius:12px;background:#fff;padding:12px;box-sizing:border-box;box-shadow:0 8px 30px rgba(0,0,0,.12);}
.sec{margin-bottom:12px;border-radius:8px;background:#fafafa;padding:12px;font-size:13px;color:#525252;line-height:1.8;}
</style>
</head>
<body>
<div class="side" id="side"><button class="nl" type="button">介绍</button><button class="nl" type="button">功能</button><button class="nl" type="button">价格</button><button class="nl" type="button">问答</button></div><div class="box" id="box"><div class="sec"><b>介绍</b><p>产品介绍：轻量、快速、易上手。</p><p>补充内容行 · 补充内容行</p></div><div class="sec"><b>功能</b><p>核心功能：导航、筛选、搜索与收藏。</p><p>补充内容行 · 补充内容行</p></div><div class="sec"><b>价格</b><p>价格方案：免费版与专业版任选。</p><p>补充内容行 · 补充内容行</p></div><div class="sec"><b>问答</b><p>常见问题：支持随时取消订阅。</p><p>补充内容行 · 补充内容行</p></div></div>
<script>
var box=document.getElementById('box');var links=document.querySelectorAll('.nl');var secs=document.querySelectorAll('.sec');box.addEventListener('scroll',function(){var best=0;secs.forEach(function(s,i){if(s.offsetTop-box.scrollTop<=20)best=i;});links.forEach(function(l,j){l.classList.toggle('on',j===best);});});links.forEach(function(l,i){l.addEventListener('click',function(){box.scrollTo({top:secs[i].offsetTop,behavior:'smooth'});});});links[0].classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-avatar-menu',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '导航头像菜单',
    titleEn: 'Nav Avatar Menu',
    description: '点击导航栏头像展开下拉菜单，菜单项悬停高亮，选中后在下方显示操作结果。',
    demoComponent: NavAvatarMenu,
    promptZh:
      '点击头像时，下拉菜单在 180ms 内从 opacity(0)、上移 6px、scale(0.96) 展开到原位；头像带 2px 白色描边，点击时以 0.9 倍按压反馈；点击菜单项后菜单收起，下方显示已选操作。',
    promptEn:
      'On tap, the avatar menu expands from opacity(0), 6px above and scale(0.96) in 180ms; the avatar has a 2px white ring and presses to 0.9x on tap; choosing an item collapses the menu and shows the action below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.wrap{position:relative;}
.trg{border:0;border-radius:999px;background:#171717;color:#fff;padding:10px 18px;font-size:14px;}
.menu{position:absolute;top:calc(100% + 8px);left:0;width:180px;margin:0;padding:4px;list-style:none;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.2);display:none;}
.menu.open{display:block;animation:pop 180ms ease-out;}
@keyframes pop{from{opacity:0;transform:translateY(-6px) scale(.96);}to{opacity:1;transform:translateY(0) scale(1);}}
.mi{display:block;width:100%;border:0;background:none;padding:9px 12px;border-radius:8px;font-size:14px;text-align:left;}
.mi:hover{background:#f5f5f5;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div class="wrap"><button class="trg" id="trg" type="button">枫 ▾</button><ul class="menu" id="menu"><li><button class="mi" type="button">个人资料</button></li><li><button class="mi" type="button">我的收藏</button></li><li><button class="mi" type="button">账号设置</button></li><li><button class="mi" type="button">退出登录</button></li></ul><p class="res" id="res">点击展开下拉菜单</p></div>
<script>
var menu=document.getElementById('menu');var trg=document.getElementById('trg');var res=document.getElementById('res');trg.addEventListener('click',function(){menu.classList.toggle('open');});document.querySelectorAll('.mi').forEach(function(b){b.addEventListener('click',function(){res.textContent='已选：'+b.textContent;menu.classList.remove('open');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-overflow-menu',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '标签溢出菜单',
    titleEn: 'Tab Overflow Menu',
    description: '标签放不下时多余的收进“＋”菜单，点击菜单项切换选中并在按钮上显示该项。',
    demoComponent: TabOverflowMenu,
    promptZh:
      '标签超出宽度时，多余标签收进“＋”菜单；点击“＋”展开菜单，菜单在 180ms 内从 opacity(0)、上移 6px、scale(0.96) 展开；点击菜单项切换选中，白色背景块以 spring(stiffness:500, damping:35) 滑到可见标签，按钮上显示所选频道名。',
    promptEn:
      'When tabs overflow, the extras move into a ＋ menu; tapping ＋ expands it from opacity(0), 6px above and scale(0.96) in 180ms; choosing an item selects it, slides the white background via spring(stiffness:500, damping:35), and shows its name on the button.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{position:relative;display:flex;align-items:center;gap:4px;width:340px;border-radius:999px;background:rgba(0,0,0,.08);padding:4px;}
.tab{flex:1;border:0;border-radius:999px;background:none;padding:8px 0;font-size:14px;color:#525252;cursor:pointer;}
.tab.on{background:#fff;font-weight:600;color:#171717;box-shadow:0 1px 4px rgba(0,0,0,.1);}
.more{border:0;border-radius:999px;background:none;padding:8px 12px;font-size:14px;color:#525252;cursor:pointer;}
.more.hot{font-weight:600;color:#171717;}
.menu{position:absolute;right:0;top:calc(100% + 8px);width:120px;margin:0;padding:4px;list-style:none;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.2);display:none;}
.menu.open{display:block;animation:pop 180ms ease-out;}
@keyframes pop{from{opacity:0;transform:translateY(-6px);}to{opacity:1;transform:translateY(0);}}
.mi{display:block;width:100%;border:0;background:none;padding:8px 12px;border-radius:8px;font-size:14px;text-align:left;cursor:pointer;}
.mi:hover{background:#f5f5f5;}
.mi.on{font-weight:600;color:#0284c7;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="bar" id="bar"><button class="tab" type="button">推荐</button><button class="tab" type="button">视频</button><button class="tab" type="button">文章</button><button class="tab" type="button">直播</button><button class="more" id="more" type="button">＋</button><ul class="menu" id="menu"><li><button class="mi" type="button">专栏</button></li><li><button class="mi" type="button">播客</button></li><li><button class="mi" type="button">活动</button></li><li><button class="mi" type="button">榜单</button></li></ul></div><p class="res" id="res">当前频道：推荐</p></div>
<script>
var tabs=document.querySelectorAll('.tab');var menu=document.getElementById('menu');var more=document.getElementById('more');var res=document.getElementById('res');function pick(name,fromMenu){tabs.forEach(function(x){x.classList.remove('on');});document.querySelectorAll('.mi').forEach(function(x){x.classList.toggle('on',x.textContent===name);});more.classList.toggle('hot',fromMenu);more.textContent=fromMenu?('＋ '+name):'＋';res.textContent='当前频道：'+name;}tabs.forEach(function(t){t.addEventListener('click',function(){t.classList.add('on');pick(t.textContent,false);});});more.addEventListener('click',function(){menu.classList.toggle('open');});document.querySelectorAll('.mi').forEach(function(b){b.addEventListener('click',function(){pick(b.textContent,true);menu.classList.remove('open');});});tabs[0].classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tabs-drag-reorder',
    componentCategory: '导航与标签',
    interactionType: '拖拽/滑动',
    titleZh: '标签拖拽排序',
    titleEn: 'Tabs Drag Reorder',
    description: '按住标签横向拖动可重新排序，拖起的标签放大并带阴影，松手落位并显示新顺序。',
    demoComponent: TabsDragReorder,
    promptZh:
      '按住标签拖动时，该标签放大到 1.1 倍并带 0 8px 20px 阴影跟随指针，目标位置实时让位；松手后标签以 spring 回落到新位置，下方文字更新为拖拽后的顺序。',
    promptEn:
      'While dragging a tab, it scales to 1.1x with a 0 8px 20px shadow following the pointer, and siblings make room live; on release it springs into its new spot and the text below shows the new order.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;gap:6px;border-radius:999px;background:rgba(0,0,0,.08);padding:6px;}
.chip{border-radius:999px;background:#fff;padding:8px 18px;font-size:14px;color:#404040;cursor:grab;box-shadow:0 1px 4px rgba(0,0,0,.1);transition:transform 150ms ease,box-shadow 150ms ease;user-select:none;}
.chip.drag{transform:scale(1.1);box-shadow:0 8px 20px rgba(0,0,0,.25);opacity:.9;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="bar" id="bar"><div class="chip" draggable="true">首页</div><div class="chip" draggable="true">发现</div><div class="chip" draggable="true">消息</div><div class="chip" draggable="true">我的</div></div><p class="res" id="res">按住标签左右拖动排序</p></div>
<script>
var bar=document.getElementById('bar');var dragEl=null;bar.addEventListener('dragstart',function(e){dragEl=e.target;e.target.classList.add('drag');});bar.addEventListener('dragend',function(){if(dragEl)dragEl.classList.remove('drag');dragEl=null;document.getElementById('res').textContent='当前顺序：'+Array.from(bar.children).map(function(c){return c.textContent;}).join(' › ');});bar.addEventListener('dragover',function(e){e.preventDefault();var t=e.target.closest('.chip');if(t&&t!==dragEl){var r=t.getBoundingClientRect();var after=(e.clientX-r.left)>r.width/2;bar.insertBefore(dragEl,after?t.nextSibling:t);}});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-notification-bell',
    componentCategory: '导航与标签',
    interactionType: '按压/点击反馈',
    titleZh: '导航通知铃',
    titleEn: 'Nav Notification Bell',
    description: '点击铃铛弹出通知列表，未读条目带蓝点，点“全部已读”后角标清零。',
    demoComponent: NavNotificationBell,
    promptZh:
      '点击铃铛时，通知面板在 180ms 内从 opacity(0)、上移 6px、scale(0.96) 展开，铃铛按压时缩小到 0.85 倍并旋转 -8°；点击单条通知或“全部已读”后蓝点消失，角标数字同步减少到 0 并隐藏。',
    promptEn:
      'On tap, the notification panel expands from opacity(0), 6px above and scale(0.96) in 180ms, and the bell presses to 0.85x with a -8° tilt; tapping a notification or Mark all read clears its blue dot and the badge count drops to 0 and hides.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;align-items:center;justify-content:space-between;width:340px;border-radius:12px;background:#171717;color:#fff;padding:10px 16px;}
.bell{position:relative;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;transition:transform 120ms ease;}
.bell:active{transform:scale(.85) rotate(-8deg);}
.cnt{position:absolute;top:-2px;right:-2px;min-width:16px;height:16px;border-radius:999px;background:#ef4444;color:#fff;font-size:10px;line-height:16px;text-align:center;font-weight:700;}
.panel{position:absolute;right:0;top:calc(100% + 8px);width:260px;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.2);overflow:hidden;display:none;color:#404040;}
.panel.open{display:block;animation:pop 180ms ease-out;}
@keyframes pop{from{opacity:0;transform:translateY(-6px) scale(.96);}to{opacity:1;transform:translateY(0) scale(1);}}
.ph{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:1px solid #f5f5f5;font-weight:600;color:#171717;font-size:14px;}
.ph button{border:0;background:none;color:#0284c7;font-size:12px;cursor:pointer;}
.note{display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;padding:10px 12px;font-size:13px;text-align:left;color:#525252;cursor:pointer;}
.note:hover{background:#fafafa;}
.note .dot{flex:none;width:8px;height:8px;border-radius:50%;background:#0ea5e9;}
.note.read{color:#a3a3a3;}
.note.read .dot{background:transparent;}
.wrap{position:relative;}
</style>
</head>
<body>
<div><div class="bar"><b>◆ 导航</b><div class="wrap"><button class="bell" id="bell" type="button">♪<span class="cnt" id="cnt">3</span></button><div class="panel" id="panel"><div class="ph"><span>通知</span><button id="all" type="button">全部已读</button></div><button class="note" type="button"><span class="dot"></span>小明 评论了你的文章</button><button class="note" type="button"><span class="dot"></span>系统：本周报表已生成</button><button class="note" type="button"><span class="dot"></span>小红 点赞了你的作品</button></div></div></div><p style="margin-top:12px;font-size:13px;color:#737373;text-align:center">点击铃铛查看通知</p></div>
<script>
var panel=document.getElementById('panel');var cnt=document.getElementById('cnt');function refresh(){var n=document.querySelectorAll('.note:not(.read)').length;cnt.textContent=n;cnt.style.display=n?'block':'none';}document.getElementById('bell').addEventListener('click',function(){panel.classList.toggle('open');});document.querySelectorAll('.note').forEach(function(n){n.addEventListener('click',function(){n.classList.add('read');refresh();});});document.getElementById('all').addEventListener('click',function(){document.querySelectorAll('.note').forEach(function(n){n.classList.add('read');});refresh();});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-shortcut-hint',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '导航快捷键提示',
    titleEn: 'Nav Shortcut Hint',
    description: '悬停导航项时右上角浮现键盘快捷键，按数字键 1–4 也可直接切换导航项。',
    demoComponent: NavShortcutHint,
    promptZh:
      '鼠标悬停导航项时，白色快捷键徽标在 150ms 内从上移 4px、scale(0.9)、opacity(0) 浮现到该项右上角；点击导航栏获得焦点后按数字键 1–4 可直接切换到对应导航项。',
    promptEn:
      'On hover, the white shortcut badge appears above the top-right corner of the item from 4px below, scale(0.9) and opacity(0) within 150ms; after focusing the nav bar, pressing keys 1–4 jumps straight to the matching item.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{display:flex;gap:8px;border-radius:16px;background:#171717;padding:8px;}
.lk{position:relative;border:0;border-radius:12px;background:none;color:#a3a3a3;padding:8px 16px;font-size:14px;cursor:pointer;}
.lk:hover{background:rgba(255,255,255,.08);color:#fff;}
.lk.on{background:rgba(255,255,255,.15);color:#fff;font-weight:600;}
.lk kbd{position:absolute;top:-8px;right:2px;border:1px solid #d4d4d4;border-radius:4px;background:#fff;color:#404040;padding:1px 5px;font-size:10px;font-weight:700;opacity:0;transform:translateY(4px) scale(.9);transition:opacity 150ms ease,transform 150ms ease;}
.lk:hover kbd{opacity:1;transform:translateY(0) scale(1);}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><nav class="nav" id="nav" tabindex="0"><button class="lk" type="button">首页<kbd>1</kbd></button><button class="lk" type="button">搜索<kbd>2</kbd></button><button class="lk" type="button">收藏<kbd>3</kbd></button><button class="lk" type="button">设置<kbd>4</kbd></button></nav><p class="res" id="res">悬停显示快捷键 · 点击导航栏后按 1–4 切换</p></div>
<script>
var links=document.querySelectorAll('.lk');var res=document.getElementById('res');function pick(i){links.forEach(function(x,j){x.classList.toggle('on',j===i);});res.textContent='当前：'+links[i].textContent.replace(/[0-9]/g,'').trim();}links.forEach(function(l,i){l.addEventListener('click',function(){pick(i);});});document.getElementById('nav').addEventListener('keydown',function(e){var n=Number(e.key)-1;if(n>=0&&n<links.length)pick(n);});pick(0);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slide-drawer-nav',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '侧滑抽屉导航',
    titleEn: 'Slide Drawer Nav',
    description: '点击汉堡按钮，左侧抽屉从屏幕外以弹簧滑入，遮罩淡入，点击遮罩或链接关闭。',
    demoComponent: SlideDrawerNav,
    promptZh:
      '点击汉堡按钮时，左侧抽屉以 spring(stiffness:350, damping:32) 在约 300ms 内从 translateX(-100%) 滑入，黑色遮罩在 200ms 内淡入到 40% 不透明度；点击遮罩、关闭按钮或抽屉内链接时抽屉滑出、遮罩淡出。',
    promptEn:
      'On tap, the left drawer slides in from translateX(-100%) via spring(stiffness:350, damping:32) in ~300ms, while the black backdrop fades to 40% opacity over 200ms; tapping the backdrop, the close button, or a drawer link slides it out.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{margin:0;min-height:100vh;background:#f5f5f4;font-family:system-ui;}
.stage{position:relative;height:100vh;overflow:hidden;display:grid;place-items:center;}
.open-btn{border:0;border-radius:8px;background:#171717;color:#fff;padding:10px 18px;font-size:14px;cursor:pointer;}
.ov{position:absolute;inset:0;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity 200ms ease;}
.ov.show{opacity:1;pointer-events:auto;}
.drawer{position:absolute;top:0;bottom:0;left:0;width:200px;background:#fff;padding:12px;box-shadow:0 0 40px rgba(0,0,0,.3);transform:translateX(-100%);transition:transform 300ms cubic-bezier(.22,1,.36,1);box-sizing:border-box;}
.drawer.show{transform:translateX(0);}
.dl{display:block;width:100%;border:0;border-radius:8px;background:none;padding:10px 12px;font-size:14px;text-align:left;color:#525252;cursor:pointer;}
.dl:hover{background:#f5f5f5;}
.dl.on{background:#171717;color:#fff;font-weight:600;}
.res{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);font-size:13px;color:#737373;}
</style>
</head>
<body>
<div class="stage"><button class="open-btn" id="ob" type="button">☰ 打开导航抽屉</button><div class="ov" id="ov"></div><aside class="drawer" id="dr"><b style="display:block;padding:8px;font-size:14px">◆ 导航</b><button class="dl" type="button">首页</button><button class="dl" type="button">工作台</button><button class="dl" type="button">消息</button><button class="dl" type="button">我的</button></aside><p class="res" id="res">当前页面：首页</p></div>
<script>
var dr=document.getElementById('dr');var ov=document.getElementById('ov');var res=document.getElementById('res');function setOpen(v){dr.classList.toggle('show',v);ov.classList.toggle('show',v);}document.getElementById('ob').addEventListener('click',function(){setOpen(true);});ov.addEventListener('click',function(){setOpen(false);});document.querySelectorAll('.dl').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.dl').forEach(function(x){x.classList.remove('on');});b.classList.add('on');res.textContent='当前页面：'+b.textContent;setOpen(false);});});document.querySelector('.dl').classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-logo-spin',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '导航标志旋转',
    titleEn: 'Nav Logo Spin',
    description: '悬停标志时菱形标志在 500ms 内旋转 360°，点击导航项标志也转一圈并切换选中。',
    demoComponent: NavLogoSpin,
    promptZh:
      '鼠标悬停标志时，菱形标志在 500ms 内以 ease-in-out 旋转 360°；点击导航项时标志同样旋转一圈，同时该项文字加粗并加下划线表示选中。',
    promptEn:
      'On hover, the diamond logo rotates 360° in 500ms with ease-in-out; clicking a nav item spins the logo one full turn as well, and the item turns bold with an underline to mark it selected.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;align-items:center;justify-content:space-between;width:340px;border-radius:12px;background:#fff;padding:10px 16px;box-shadow:0 4px 16px rgba(0,0,0,.1);}
.logo{width:36px;height:36px;border:0;border-radius:8px;background:#171717;color:#fff;font-size:18px;cursor:pointer;transition:transform 500ms ease-in-out;}
.logo:hover{transform:rotate(360deg);}
.lk{border:0;background:none;font-size:14px;color:#737373;cursor:pointer;margin-left:16px;}
.lk:hover{color:#171717;}
.lk.on{font-weight:600;color:#171717;text-decoration:underline;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="bar"><button class="logo" id="logo" type="button">◆</button><nav><button class="lk" type="button">首页</button><button class="lk" type="button">产品</button><button class="lk" type="button">关于</button></nav></div><p class="res" id="res">悬停标志旋转 360° · 当前：首页</p></div>
<script>
var logo=document.getElementById('logo');var res=document.getElementById('res');var deg=0;logo.addEventListener('click',function(){deg+=360;logo.style.transform='rotate('+deg+'deg)';});document.querySelectorAll('.lk').forEach(function(l){l.addEventListener('click',function(){document.querySelectorAll('.lk').forEach(function(x){x.classList.remove('on');});l.classList.add('on');deg+=360;logo.style.transform='rotate('+deg+'deg)';res.textContent='悬停标志旋转 360° · 当前：'+l.textContent;});});document.querySelector('.lk').classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-count-badge',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '标签计数角标',
    titleEn: 'Tab Count Badge',
    description: '每个标签带数量角标，点击切换标签，点“＋1”给当前标签计数加一并弹跳。',
    demoComponent: TabCountBadge,
    promptZh:
      '点击标签切换选中项，选中标签背景变为 #171717、文字变白；点击“＋1”按钮时，当前标签的计数角标数字加一并以 1.4 倍缩放弹回原位表示更新。',
    promptEn:
      'Tapping a tab selects it with a #171717 background and white text; tapping the ＋1 button increments the active tab count badge, which pops from scale(1.4) back to 1 to show the update.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;gap:4px;border-radius:999px;background:rgba(0,0,0,.08);padding:4px;}
.tab{border:0;border-radius:999px;background:none;padding:8px 16px;font-size:14px;color:#525252;cursor:pointer;}
.tab.on{background:#171717;color:#fff;font-weight:600;}
.ct{margin-left:6px;border-radius:999px;background:rgba(0,0,0,.12);padding:2px 6px;font-size:10px;font-weight:700;}
.tab.on .ct{background:rgba(255,255,255,.2);}
.add{margin-top:12px;border:1px solid #e5e5e5;border-radius:8px;background:#fff;padding:8px 14px;font-size:13px;color:#525252;cursor:pointer;}
.add:active{transform:scale(.95);}
</style>
</head>
<body>
<div style="text-align:center"><div class="bar"><button class="tab" type="button">全部<span class="ct">12</span></button><button class="tab" type="button">未读<span class="ct">5</span></button><button class="tab" type="button">收藏<span class="ct">3</span></button></div><button class="add" id="add" type="button">＋1 给当前标签加一条</button></div>
<script>
var tabs=document.querySelectorAll('.tab');var cur=0;tabs.forEach(function(t,i){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');cur=i;});});document.getElementById('add').addEventListener('click',function(){var c=tabs[cur].querySelector('.ct');c.textContent=Number(c.textContent)+1;});tabs[0].classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'breadcrumb-collapse',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '面包屑折叠',
    titleEn: 'Breadcrumb Collapse',
    description: '层级过多时中间折叠成省略号，点击展开浮层列出被隐藏的层级并可跳转。',
    demoComponent: BreadcrumbCollapse,
    promptZh:
      '层级超过 4 级时中间层级折叠成省略号按钮；点击省略号时浮层在 180ms 内从 opacity(0)、上移 6px、scale(0.96) 展开，列出被隐藏的层级；点击某一项后浮层收起，该项显示在面包屑中间位置。',
    promptEn:
      'When the path exceeds 4 levels, the middle levels collapse into an ellipsis button; tapping it opens a floating layer from opacity(0), 6px above and scale(0.96) in 180ms, listing the hidden levels; choosing one collapses the layer and shows it mid-crumb.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.crumbs{position:relative;display:flex;align-items:center;gap:4px;padding:6px 8px;border-radius:999px;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.1);font-size:14px;}
.crumbs button{border:0;background:none;padding:6px 10px;border-radius:999px;font-size:14px;color:#737373;cursor:pointer;}
.crumbs button:hover{background:#f5f5f5;}
.cur{padding:6px 10px;font-weight:600;color:#171717;}
.sep{color:#d4d4d4;}
.menu{position:absolute;left:60px;top:calc(100% + 8px);width:170px;margin:0;padding:4px;list-style:none;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.2);display:none;}
.menu.open{display:block;animation:pop 180ms ease-out;}
@keyframes pop{from{opacity:0;transform:translateY(-6px);}to{opacity:1;transform:translateY(0);}}
.mi{display:block;width:100%;border:0;background:none;padding:8px 12px;border-radius:8px;font-size:14px;text-align:left;cursor:pointer;}
.mi:hover{background:#f5f5f5;}
.mi.on{font-weight:600;color:#0284c7;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><nav class="crumbs"><button type="button">首页</button><span class="sep">›</span><button id="dots" type="button" style="font-weight:700;letter-spacing:2px">…</button><span class="sep">›</span><span id="mid" style="padding:6px 10px;color:#737373">2026 年上半年</span><span class="sep">›</span><span class="cur">12 月报表</span><ul class="menu" id="menu"><li><button class="mi" type="button">2024 年</button></li><li><button class="mi" type="button">2025 年</button></li><li><button class="mi" type="button">2026 年上半年</button></li><li><button class="mi" type="button">2026 年第三季度</button></li></ul></nav><p class="res">点击 … 查看被折叠的层级</p></div>
<script>
var menu=document.getElementById('menu');var mid=document.getElementById('mid');document.getElementById('dots').addEventListener('click',function(){menu.classList.toggle('open');});document.querySelectorAll('.mi').forEach(function(b){b.addEventListener('click',function(){mid.textContent=b.textContent;document.querySelectorAll('.mi').forEach(function(x){x.classList.toggle('on',x===b);});menu.classList.remove('open');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-language-switch',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '导航语言切换',
    titleEn: 'Nav Language Switch',
    description: '点击语言按钮展开下拉，切换语言后导航文字即时变为对应语言并高亮当前语言。',
    demoComponent: NavLanguageSwitch,
    promptZh:
      '点击语言按钮时，下拉菜单在 180ms 内从 opacity(0)、上移 6px、scale(0.96) 展开；选择语言后导航文字即时切换为中文、英文或日文，当前语言在菜单中以 #0284c7 加粗高亮。',
    promptEn:
      'On tap, the language menu expands from opacity(0), 6px above and scale(0.96) in 180ms; choosing a language instantly switches the nav labels to Chinese, English, or Japanese, with the current language bolded in #0284c7.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;align-items:center;justify-content:space-between;width:340px;border-radius:12px;background:#171717;color:#fff;padding:10px 16px;}
.bar nav button{border:0;background:none;color:#fff;font-size:14px;cursor:pointer;margin-right:14px;}
.wrap{position:relative;}
.trg{border:0;border-radius:999px;background:rgba(255,255,255,.1);color:#fff;padding:6px 12px;font-size:12px;cursor:pointer;}
.menu{position:absolute;right:0;top:calc(100% + 8px);width:120px;margin:0;padding:4px;list-style:none;border-radius:12px;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.2);display:none;}
.menu.open{display:block;animation:pop 180ms ease-out;}
@keyframes pop{from{opacity:0;transform:translateY(-6px);}to{opacity:1;transform:translateY(0);}}
.mi{display:block;width:100%;border:0;background:none;padding:8px 12px;border-radius:8px;font-size:14px;text-align:left;color:#404040;cursor:pointer;}
.mi:hover{background:#f5f5f5;}
.mi.on{font-weight:600;color:#0284c7;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="bar"><nav id="nav"><button type="button">首页</button><button type="button">产品</button><button type="button">关于</button></nav><div class="wrap"><button class="trg" id="trg" type="button">◍ 中文 ▾</button><ul class="menu" id="menu"><li><button class="mi" type="button" data-i="0">中文</button></li><li><button class="mi" type="button" data-i="1">English</button></li><li><button class="mi" type="button" data-i="2">日本語</button></li></ul></div></div><p class="res" id="res">当前语言：中文</p></div>
<script>
var data=[["首页", "产品", "关于"], ["Home", "Products", "About"], ["ホーム", "製品", "会社概要"]];var names=["中文", "English", "日本語"];var menu=document.getElementById('menu');var trg=document.getElementById('trg');var nav=document.getElementById('nav');var res=document.getElementById('res');trg.addEventListener('click',function(){menu.classList.toggle('open');});document.querySelectorAll('.mi').forEach(function(b){b.addEventListener('click',function(){var i=Number(b.getAttribute('data-i'));nav.innerHTML='';data[i].forEach(function(t){var btn=document.createElement('button');btn.type='button';btn.textContent=t;nav.appendChild(btn);});trg.textContent='◍ '+names[i]+' ▾';res.textContent='当前语言：'+names[i];document.querySelectorAll('.mi').forEach(function(x){x.classList.toggle('on',x===b);});menu.classList.remove('open');});});document.querySelector('.mi').classList.add('on');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'vertical-stepper',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '垂直步骤器',
    titleEn: 'Vertical Stepper',
    description: '点击步骤竖向跳转，左侧竖线填充到当前步，已完成步骤显示 ✓，当前步放大。',
    demoComponent: VerticalStepper,
    promptZh:
      '点击步骤时，左侧竖线在 350ms 内以 ease-in-out 填充到当前步骤高度；已完成步骤圆点变绿并显示 ✓，当前步骤圆点以 spring(stiffness:400, damping:20) 放大到 1.15 倍，未到达步骤保持灰色。',
    promptEn:
      'On tap, the vertical line fills to the current step in 350ms with ease-in-out; completed steps turn green with a ✓, the current step scales to 1.15 via spring(stiffness:400, damping:20), and upcoming steps stay gray.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.steps{position:relative;display:flex;flex-direction:column;gap:18px;}
.track{position:absolute;left:15px;top:16px;bottom:16px;width:2px;background:#e5e5e5;}
.fill{position:absolute;left:15px;top:16px;width:2px;background:#22c55e;height:0;transition:height 350ms ease-in-out;}
.step{position:relative;z-index:1;display:flex;align-items:center;gap:12px;border:0;background:none;cursor:pointer;font-size:14px;color:#737373;}
.dot{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#e5e5e5;color:#737373;font-size:12px;font-weight:700;box-shadow:0 0 0 4px #f5f5f4;transition:background 200ms ease,transform 200ms ease;}
.step.done .dot{background:#22c55e;color:#fff;}
.step.now .dot{background:#171717;color:#fff;transform:scale(1.15);}
.step.now .lb{color:#171717;font-weight:600;}
</style>
</head>
<body>
<div class="steps" id="steps"><div class="track"></div><div class="fill" id="fill"></div><button class="step" type="button"><span class="dot">1</span><span class="lb">填写信息</span></button><button class="step" type="button"><span class="dot">2</span><span class="lb">确认订单</span></button><button class="step" type="button"><span class="dot">3</span><span class="lb">在线支付</span></button><button class="step" type="button"><span class="dot">4</span><span class="lb">完成</span></button></div>
<script>
var steps=document.querySelectorAll('.step');var fill=document.getElementById('fill');function go(i){steps.forEach(function(s,j){s.classList.toggle('done',j<i);s.classList.toggle('now',j===i);s.querySelector('.dot').textContent=j<i?'✓':String(j+1);});var box=document.getElementById('steps');fill.style.height=(i/(steps.length-1))*(box.offsetHeight-32)+'px';}steps.forEach(function(s,i){s.addEventListener('click',function(){go(i);});});go(1);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-hover-tip',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '导航悬停提示',
    titleEn: 'Nav Hover Tip',
    description: '悬停导航图标时上方浮现文字气泡，150ms 内淡入上浮，移出消失，点击切换选中。',
    demoComponent: NavHoverTip,
    promptZh:
      '鼠标悬停导航图标时，文字气泡在 150ms 内从 opacity(0)、下移 4px、scale(0.95) 淡入上浮到图标上方；鼠标移出时气泡淡出消失；点击图标切换选中项，背景变亮。',
    promptEn:
      'On hover, the tooltip fades in above the icon from opacity(0), 4px below and scale(0.95) within 150ms; it fades out when the pointer leaves; clicking the icon selects it with a brighter background.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{display:flex;gap:8px;border-radius:16px;background:#171717;padding:8px;}
.cell{position:relative;}
.ic{width:44px;height:44px;border:0;border-radius:12px;background:none;color:#a3a3a3;font-size:18px;cursor:pointer;}
.ic:hover{background:rgba(255,255,255,.08);color:#fff;}
.tip{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(4px) scale(.95);white-space:nowrap;border-radius:8px;background:#171717;color:#fff;padding:6px 10px;font-size:12px;opacity:0;pointer-events:none;transition:opacity 150ms ease,transform 150ms ease;box-shadow:0 8px 20px rgba(0,0,0,.3);}
.cell:hover .tip{opacity:1;transform:translateX(-50%) translateY(0) scale(1);}
</style>
</head>
<body>
<div class="nav"><div class="cell"><button class="ic" type="button">⌂</button><span class="tip">回到首页</span></div><div class="cell"><button class="ic" type="button">⌕</button><span class="tip">搜索全部内容</span></div><div class="cell"><button class="ic" type="button">✉</button><span class="tip">查看未读消息</span></div><div class="cell"><button class="ic" type="button">⚙</button><span class="tip">打开设置面板</span></div></div>
<script>
document.querySelectorAll('.ic').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.ic').forEach(function(x){x.style.background='';x.style.color='';});b.style.background='rgba(255,255,255,.15)';b.style.color='#fff';});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'sticky-tab-bar',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '粘性标签栏',
    titleEn: 'Sticky Tab Bar',
    description: '滚动内容区时标签栏粘在容器顶部不滚动，点击切换标签并显示对应频道内容。',
    demoComponent: StickyTabBar,
    promptZh:
      '滚动内容区时，标签栏以 position:sticky 粘在容器顶部不随内容滚动；点击标签时白色背景块以 spring(stiffness:500, damping:35) 滑到选中项，下方内容标题同步切换为对应频道。',
    promptEn:
      'While scrolling, the tab bar stays pinned to the top of the container via position:sticky; tapping a tab slides the white background to it via spring(stiffness:500, damping:35) and switches the content heading to that channel.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.box{width:340px;height:260px;border-radius:12px;background:#fff;box-shadow:0 8px 30px rgba(0,0,0,.12);overflow:hidden;}
.bar{position:sticky;top:0;display:flex;gap:4px;padding:8px;background:rgba(255,255,255,.95);border-bottom:1px solid #f5f5f5;z-index:2;}
.tab{border:0;border-radius:999px;background:none;padding:6px 16px;font-size:14px;color:#737373;cursor:pointer;}
.tab.on{background:#f5f5f5;font-weight:600;color:#171717;}
.scroll{height:calc(100% - 49px);overflow-y:auto;padding:12px 16px;font-size:13px;line-height:1.9;color:#525252;}
</style>
</head>
<body>
<div class="box"><div class="scroll" id="sc"><div class="bar" id="bar"><button class="tab" type="button">推荐</button><button class="tab" type="button">视频</button><button class="tab" type="button">文章</button></div><p id="cur" style="font-weight:600;color:#171717"></p><p>内容第 1 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 2 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 3 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 4 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 5 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 6 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 7 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 8 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 9 行 · 向下滚动，标签栏会粘在顶部不动</p><p>内容第 10 行 · 向下滚动，标签栏会粘在顶部不动</p></div></div>
<script>
var tabs=document.querySelectorAll('.tab');var cur=document.getElementById('cur');function setCur(t){cur.textContent='当前频道：'+t;}tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');setCur(t.textContent);});});tabs[0].classList.add('on');setCur(tabs[0].textContent);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-theme-toggle',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '导航主题切换',
    titleEn: 'Nav Theme Toggle',
    description: '点击月亮/太阳开关，迷你导航在 300ms 内从浅色平滑过渡到深色，滑块滑动换标。',
    demoComponent: NavThemeToggle,
    promptZh:
      '点击开关时，滑块以 spring(stiffness:500, damping:30) 在约 250ms 内从左侧滑到右侧，图标从 ☀ 换成 ☾；迷你导航背景色与文字色在 300ms 内平滑过渡为深色 #171717 与白色。',
    promptEn:
      'On tap, the knob slides from left to right via spring(stiffness:500, damping:30) in ~250ms and the icon changes from ☀ to ☾; the mini nav background and text cross-fade to dark #171717 and white over 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;align-items:center;justify-content:space-between;width:340px;border-radius:12px;background:#fff;color:#171717;padding:12px 16px;box-shadow:0 4px 16px rgba(0,0,0,.1);transition:background 300ms ease,color 300ms ease;}
.bar.dark{background:#171717;color:#fff;}
.tg{position:relative;width:48px;height:28px;border:0;border-radius:999px;background:#d4d4d4;cursor:pointer;transition:background 300ms ease;}
.tg.on{background:#0ea5e9;}
.knob{position:absolute;top:2px;left:2px;width:24px;height:24px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:12px;box-shadow:0 1px 4px rgba(0,0,0,.2);transition:left 300ms cubic-bezier(.22,1,.36,1);}
.tg.on .knob{left:22px;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="bar" id="bar"><b>◆ 导航</b><span id="mode" style="font-size:12px;color:#737373">浅色模式</span><button class="tg" id="tg" type="button" aria-label="切换主题"><span class="knob" id="knob">☀</span></button></div><p class="res">点击开关切换导航主题</p></div>
<script>
var bar=document.getElementById('bar');var tg=document.getElementById('tg');var mode=document.getElementById('mode');var knob=document.getElementById('knob');tg.addEventListener('click',function(){var dark=bar.classList.toggle('dark');tg.classList.toggle('on',dark);mode.textContent=dark?'深色模式':'浅色模式';knob.textContent=dark?'☾':'☀';});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'magnetic-nav',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '磁吸导航',
    titleEn: 'Magnetic Nav',
    description: '悬停导航项时该项被光标轻微吸附平移，离开后 300ms 回弹原位，点击切换选中态。',
    demoComponent: MagneticNav,
    promptZh:
      '悬停导航项时，该项按指针与项中心横向偏移的 0.3 倍实时平移吸附；指针离开导航区后，全部项在 300ms 内以 cubic-bezier(0.22,1,0.36,1) 回弹原位；点击切换选中态，选中项背景变白、文字变深。',
    promptEn:
      'On hover, a nav item translates toward the pointer by 0.3x the horizontal offset from its center in real time; when the pointer leaves the nav, all items spring back within 300ms with cubic-bezier(0.22,1,0.36,1); clicking switches the selected state with a white background and dark text.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{display:flex;gap:4px;padding:6px;border-radius:999px;background:#171717;box-shadow:0 12px 30px rgba(0,0,0,.3);}
.it{border:0;border-radius:999px;background:none;padding:8px 20px;font:500 14px/1 system-ui;color:#a3a3a3;cursor:pointer;transition:transform 300ms cubic-bezier(.22,1,.36,1),background 200ms ease,color 200ms ease;}
.it:hover{color:#fff;}
.it.on{background:#fff;color:#171717;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="nav" id="nav"><button class="it on" type="button">首页</button><button class="it" type="button">发现</button><button class="it" type="button">消息</button><button class="it" type="button">我的</button></div><p class="res">悬停导航项，感受磁吸跟随</p></div>
<script>
var items=document.querySelectorAll('.it');var nav=document.getElementById('nav');
items.forEach(function(t){t.addEventListener('mousemove',function(e){var r=t.getBoundingClientRect();var dx=e.clientX-(r.left+r.width/2);t.style.transform='translateX('+(dx*0.3)+'px)';});t.addEventListener('click',function(){items.forEach(function(x){x.classList.remove('on');});t.classList.add('on');});});
nav.addEventListener('mouseleave',function(){items.forEach(function(t){t.style.transform='translateX(0px)';});});
</script>
</body>
</html>`,
    sourceUrl: 'https://codefronts.com/navigation/css-navigation-menu-designs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'gooey-tab-bar',
    componentCategory: '导航与标签',
    interactionType: '形变/变形',
    titleZh: '液态胶囊标签页',
    titleEn: 'Gooey Tab Bar',
    description: 'SVG goo 滤镜让选中胶囊像液滴一样拉伸滑向新标签，后面拖着一颗小液滴。',
    demoComponent: GooeyTabBar,
    promptZh:
      '点击标签时，主胶囊在 600ms 内以 cubic-bezier(0.22,1,0.36,1) 滑到选中标签并贴合其宽度，SVG goo 滤镜（feGaussianBlur stdDeviation 6 + feColorMatrix 阈值）让胶囊边缘像液滴一样拉伸变形；一颗小液滴以 90ms 延迟跟随，合并回主胶囊；标签文字在 300ms 内变色。',
    promptEn:
      'On tap, the main pill slides to the selected tab and matches its width in 600ms with cubic-bezier(0.22,1,0.36,1); an SVG goo filter (feGaussianBlur stdDeviation 6 plus a feColorMatrix threshold) stretches its edges like a liquid drop; a small trailing droplet follows with a 90ms delay and merges back; labels recolor within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.tabs{position:relative;display:flex;padding:4px;border-radius:999px;background:#e5e5e5;}
.tab{position:relative;z-index:1;border:0;background:none;padding:8px 20px;border-radius:999px;font:500 14px/1 system-ui;color:#737373;cursor:pointer;transition:color 300ms ease;}
.tab.on{color:#fff;}
.blob{position:absolute;top:4px;bottom:4px;border-radius:999px;background:#171717;filter:url(#goo);transition:left 600ms cubic-bezier(.22,1,.36,1),width 600ms cubic-bezier(.22,1,.36,1);}
.drop{position:absolute;top:50%;width:24px;height:24px;margin-top:-12px;border-radius:50%;background:#171717;filter:url(#goo);transition:left 600ms cubic-bezier(.22,1,.36,1) 90ms;}
</style>
</head>
<body>
<svg width="0" height="0"><defs><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10"/></filter></defs></svg>
<div class="tabs" id="tabs"><div class="blob" id="blob"></div><div class="drop" id="drop"></div><button class="tab on" type="button">推荐</button><button class="tab" type="button">视频</button><button class="tab" type="button">文章</button><button class="tab" type="button">直播</button></div>
<script>
var tabs=document.querySelectorAll('.tab');var blob=document.getElementById('blob');var drop=document.getElementById('drop');
function move(el){blob.style.left=el.offsetLeft+'px';blob.style.width=el.offsetWidth+'px';drop.style.left=(el.offsetLeft+el.offsetWidth/2-12)+'px';}
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');move(t);});});
move(tabs[0]);
</script>
</body>
</html>`,
    sourceUrl: 'https://goodhandover.co.uk/web-effects/gooey-tabs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'arc-menu-nav',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '弧形菜单导航',
    titleEn: 'Arc Menu Nav',
    description: '点击主按钮旋转 45°，四个子按钮沿 90° 扇形依次弹出，再点收回中心。',
    demoComponent: ArcMenuNav,
    promptZh:
      '点击主按钮时，主按钮在 280ms 内旋转 45°，四个子按钮沿 -90° 到 45° 的扇形、半径 96px 依次弹出，间隔 50ms，每个从 scale(0.5)、opacity(0) 以 cubic-bezier(0.22,1,0.36,1) 放大淡入；再点击主按钮按相反顺序收回中心。',
    promptEn:
      'On tap, the main button rotates 45° in 280ms, and four child buttons fan out along a 90° arc (from -90° to 45°) at a 96px radius, staggered by 50ms, each growing from scale(0.5) and opacity(0) with cubic-bezier(0.22,1,0.36,1); tapping again collapses them back to the center in reverse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.stage{position:relative;width:280px;height:180px;}
.main{position:absolute;left:50%;bottom:0;width:56px;height:56px;margin-left:-28px;border:0;border-radius:50%;background:#171717;color:#fff;font-size:24px;cursor:pointer;box-shadow:0 12px 24px rgba(0,0,0,.3);transition:transform 280ms cubic-bezier(.22,1,.36,1);}
.stage.open .main{transform:rotate(45deg);}
.sub{position:absolute;left:50%;bottom:4px;width:48px;height:48px;margin-left:-24px;border:0;border-radius:50%;background:#fff;font-size:18px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.15);opacity:0;transform:translate(0,0) scale(.5);transition:transform 280ms cubic-bezier(.22,1,.36,1),opacity 280ms ease;}
</style>
</head>
<body>
<div class="stage" id="stage">
<button class="sub" type="button" data-a="-90" data-d="0">✎</button>
<button class="sub" type="button" data-a="-45" data-d="50">◍</button>
<button class="sub" type="button" data-a="0" data-d="100">♪</button>
<button class="sub" type="button" data-a="45" data-d="150">◎</button>
<button class="main" id="main" type="button">＋</button>
</div>
<script>
var stage=document.getElementById('stage');var subs=document.querySelectorAll('.sub');
function layout(open){subs.forEach(function(s){var a=parseFloat(s.getAttribute('data-a'))*Math.PI/180;var r=96;if(open){s.style.opacity='1';s.style.transform='translate('+(Math.cos(a)*r)+'px,'+(Math.sin(a)*r)+'px) scale(1)';s.style.transitionDelay=s.getAttribute('data-d')+'ms';}else{s.style.opacity='0';s.style.transform='translate(0,0) scale(.5)';s.style.transitionDelay='0ms';}});}
document.getElementById('main').addEventListener('click',function(){var open=stage.classList.toggle('open');layout(open);});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-icon-morph',
    componentCategory: '导航与标签',
    interactionType: '形变/变形',
    titleZh: '图标形变标签页',
    titleEn: 'Tab Icon Morph',
    description: '选中标签的图标在 300ms 内从线框描边翻转为实心填充并放大 1.15 倍。',
    demoComponent: TabIconMorph,
    promptZh:
      '点击标签时，选中标签的图标在 300ms 内以 cubic-bezier(0.34,1.56,0.64,1) 从描边圆环翻转为实心填充圆并放大到 1.15 倍，标签底色变白并出现阴影；未选中图标恢复描边、缩小回 1 倍、变灰。',
    promptEn:
      'On tap, the selected tab icon morphs from an outlined ring to a filled circle in 300ms with cubic-bezier(0.34,1.56,0.64,1), scaling to 1.15x, while the tab gains a white background and shadow; unselected icons return to outline, scale 1x and gray.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.tabs{display:flex;gap:6px;padding:6px;border-radius:16px;background:#e5e5e5;}
.tab{display:flex;flex-direction:column;align-items:center;gap:4px;width:76px;border:0;border-radius:12px;background:none;padding:10px 0;font:500 12px/1 system-ui;color:#a3a3a3;cursor:pointer;transition:background 300ms ease,color 300ms ease;}
.tab.on{background:#fff;color:#171717;box-shadow:0 2px 8px rgba(0,0,0,.1);}
.ic{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;font-size:18px;box-shadow:inset 0 0 0 1px #d4d4d4;transition:transform 300ms cubic-bezier(.34,1.56,.64,1),background 300ms ease,color 300ms ease,box-shadow 300ms ease;}
.tab.on .ic{transform:scale(1.15);background:#171717;color:#fff;box-shadow:none;}
</style>
</head>
<body>
<div class="tabs"><button class="tab on" type="button"><span class="ic">⌂</span>首页</button><button class="tab" type="button"><span class="ic">▦</span>发现</button><button class="tab" type="button"><span class="ic">✉</span>消息</button><button class="tab" type="button"><span class="ic">◉</span>我的</button></div>
<script>
var tabs=document.querySelectorAll('.tab');tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'accordion-side-nav',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '手风琴侧边导航',
    titleEn: 'Accordion Side Nav',
    description: '点击分组标题展开子菜单，grid 行高 300ms 平滑撑开，箭头旋转 90°，只开一组。',
    demoComponent: AccordionSideNav,
    promptZh:
      '点击分组标题时，子菜单通过 grid-template-rows 从 0fr 到 1fr 在 300ms 内以 ease-in-out 平滑撑开，透明度同步从 0 到 1；标题右侧箭头在 300ms 内旋转 90°；同一时间只允许一个分组展开，点击已展开的分组收起。',
    promptEn:
      'On tap, the submenu expands smoothly as grid-template-rows goes from 0fr to 1fr in 300ms with ease-in-out, with opacity fading from 0 to 1; the chevron rotates 90° within 300ms; only one group stays open at a time, and tapping the open group collapses it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{width:224px;border-radius:16px;background:#171717;color:#fff;padding:8px;font-size:14px;}
.hd{display:flex;justify-content:space-between;width:100%;border:0;border-radius:8px;background:none;color:#fff;padding:10px 12px;font:500 14px/1 system-ui;cursor:pointer;text-align:left;}
.hd:hover{background:rgba(255,255,255,.1);}
.arw{color:#a3a3a3;transition:transform 300ms ease;}
.open .arw{transform:rotate(90deg);}
.sub{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows 300ms ease-in-out,opacity 300ms ease;}
.open .sub{grid-template-rows:1fr;opacity:1;}
.sub>div{overflow:hidden;}
.mi{display:block;width:100%;border:0;border-radius:8px;background:none;color:rgba(255,255,255,.6);padding:8px 12px 8px 28px;font:400 14px/1 system-ui;text-align:left;cursor:pointer;}
.mi:hover{background:rgba(255,255,255,.1);color:#fff;}
</style>
</head>
<body>
<nav class="nav">
<div class="gp open"><button class="hd" type="button">工作台<span class="arw">›</span></button><div class="sub"><div><button class="mi" type="button">总览</button><button class="mi" type="button">我的项目</button><button class="mi" type="button">收藏夹</button></div></div></div>
<div class="gp"><button class="hd" type="button">内容库<span class="arw">›</span></button><div class="sub"><div><button class="mi" type="button">文章</button><button class="mi" type="button">视频</button><button class="mi" type="button">图片</button></div></div></div>
<div class="gp"><button class="hd" type="button">设置<span class="arw">›</span></button><div class="sub"><div><button class="mi" type="button">账号</button><button class="mi" type="button">通知</button><button class="mi" type="button">外观</button></div></div></div>
</nav>
<script>
var gps=document.querySelectorAll('.gp');gps.forEach(function(g){g.querySelector('.hd').addEventListener('click',function(){var was=g.classList.contains('open');gps.forEach(function(x){x.classList.remove('open');});if(!was)g.classList.add('open');});});
</script>
</body>
</html>`,
    sourceUrl: 'https://codefronts.com/navigation/css-navigation-menu-designs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-ripple',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '波纹标签页',
    titleEn: 'Tab Ripple',
    description: '点击标签时在点击点扩散出一圈涟漪，600ms 放大淡出，同时切换选中态。',
    demoComponent: TabRipple,
    promptZh:
      '点击标签时，在点击坐标处生成一个 96px 的圆形涟漪，600ms 内以 ease-out 从 scale(0)、透明度 0.35 放大到覆盖整个标签并淡出到 0，动画结束后从 DOM 移除；同时选中态切换，选中标签背景变深、文字变白。',
    promptEn:
      'On tap, a 96px circular ripple spawns at the tap point and expands over 600ms with ease-out from scale(0) at 0.35 opacity until it covers the tab and fades to 0, then it is removed from the DOM; the selected state switches at the same time, with a dark background and white text.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.tabs{display:flex;gap:4px;padding:4px;border-radius:999px;background:#e5e5e5;}
.tab{position:relative;overflow:hidden;border:0;border-radius:999px;background:none;padding:8px 20px;font:500 14px/1 system-ui;color:#737373;cursor:pointer;transition:background 200ms ease,color 200ms ease;}
.tab.on{background:#171717;color:#fff;}
.rp{position:absolute;width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,.4);pointer-events:none;animation:rp 600ms ease-out forwards;}
@keyframes rp{from{transform:translate(-50%,-50%) scale(0);opacity:.35;}to{transform:translate(-50%,-50%) scale(1);opacity:0;}}
</style>
</head>
<body>
<div class="tabs"><button class="tab on" type="button">推荐</button><button class="tab" type="button">视频</button><button class="tab" type="button">文章</button><button class="tab" type="button">直播</button></div>
<script>
var tabs=document.querySelectorAll('.tab');tabs.forEach(function(t){t.addEventListener('click',function(e){var r=t.getBoundingClientRect();var s=document.createElement('span');s.className='rp';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';t.appendChild(s);setTimeout(function(){s.remove();},600);tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-underline-grow',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '下划线生长导航',
    titleEn: 'Underline Grow Nav',
    description: '悬停导航项时 2px 下划线从中心向两侧生长，点击固定到选中项。',
    demoComponent: NavUnderlineGrow,
    promptZh:
      '悬停导航项时，2px 蓝色下划线以 transform-origin:center 从 scaleX(0) 在 250ms 内以 cubic-bezier(0.22,1,0.36,1) 生长到 scaleX(1)，向两侧对称展开；点击把该项设为选中，下划线固定在该项下方，文字加粗变深。',
    promptEn:
      'On hover, the 2px blue underline grows from scaleX(0) to scaleX(1) in 250ms with cubic-bezier(0.22,1,0.36,1), expanding symmetrically from the center; clicking pins the underline under that item and turns its label bold and dark.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{display:flex;gap:28px;border-bottom:1px solid #e5e5e5;}
.lk{position:relative;border:0;background:none;padding:6px 2px 10px;font:400 14px/1 system-ui;color:#737373;cursor:pointer;transition:color 200ms ease;}
.lk:hover{color:#171717;}
.lk.on{font-weight:600;color:#171717;}
.lk::after{content:'';position:absolute;left:0;bottom:-1px;width:100%;height:2px;border-radius:999px;background:#0ea5e9;transform:scaleX(0);transform-origin:center;transition:transform 250ms cubic-bezier(.22,1,.36,1);}
.lk:hover::after,.lk.on::after{transform:scaleX(1);}
</style>
</head>
<body>
<nav class="nav"><button class="lk on" type="button">首页</button><button class="lk" type="button">产品</button><button class="lk" type="button">定价</button><button class="lk" type="button">关于</button></nav>
<script>
var lks=document.querySelectorAll('.lk');lks.forEach(function(l){l.addEventListener('click',function(){lks.forEach(function(x){x.classList.remove('on');});l.classList.add('on');});});
</script>
</body>
</html>`,
    sourceUrl: 'https://codefronts.com/navigation/css-navigation-menu-designs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'side-icon-tooltip',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '侧边图标提示导航',
    titleEn: 'Side Icon Tooltip Nav',
    description: '悬停图标轨上的图标时，提示气泡 200ms 从左侧滑入淡入，图标放大变深。',
    demoComponent: SideIconTooltip,
    promptZh:
      '悬停图标轨上的图标时，图标在 200ms 内放大到 1.1 倍并变白，右侧提示气泡同时从左侧 8px 处滑入、透明度从 0 到 1，用时 200ms；指针离开后气泡反向滑出淡出，图标恢复原大。',
    promptEn:
      'On hover, the icon scales to 1.1x and turns white within 200ms, while a tooltip bubble slides in from 8px to the left and fades from opacity 0 to 1 over the same 200ms; when the pointer leaves, the bubble slides back out and the icon returns to normal size.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:flex;gap:16px;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.rail{display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:16px;background:#171717;}
.it{position:relative;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:12px;background:none;color:#a3a3a3;font-size:18px;cursor:pointer;transition:transform 200ms ease,background 200ms ease,color 200ms ease;}
.it:hover{transform:scale(1.1);background:rgba(255,255,255,.1);color:#fff;}
.it.on{background:#fff;color:#171717;}
.tip{position:absolute;left:calc(100% + 12px);top:50%;transform:translate(-8px,-50%);opacity:0;pointer-events:none;padding:6px 10px;border-radius:8px;background:#171717;color:#fff;font-size:12px;white-space:nowrap;transition:transform 200ms ease,opacity 200ms ease;}
.it:hover .tip{transform:translate(0,-50%);opacity:1;}
.cur{font-size:14px;color:#525252;}
</style>
</head>
<body>
<nav class="rail"><button class="it on" type="button">⌂<span class="tip">首页</span></button><button class="it" type="button">▦<span class="tip">工作台</span></button><button class="it" type="button">✎<span class="tip">草稿箱</span></button><button class="it" type="button">⚙<span class="tip">设置</span></button></nav><p class="cur" id="cur">当前：首页</p>
<script>
var its=document.querySelectorAll('.it');var cur=document.getElementById('cur');its.forEach(function(t){t.addEventListener('click',function(){its.forEach(function(x){x.classList.remove('on');});t.classList.add('on');cur.textContent='当前：'+t.querySelector('.tip').textContent;});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-close-shrink',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '标签页关闭动画',
    titleEn: 'Tab Close Shrink',
    description: '点击 × 后标签在 300ms 内宽度收至 0 并淡出，动画结束后再移除，可恢复。',
    demoComponent: TabCloseShrink,
    promptZh:
      '点击标签上的 × 后，该标签在 300ms 内以 ease-in-out 把 max-width 收至 0、内边距收至 0、透明度降为 0，动画结束 300ms 后再从列表中移除；点击“恢复”把全部标签加回来；点击标签名切换选中态。',
    promptEn:
      'Clicking the × on a tab collapses its max-width to 0, its padding to 0 and its opacity to 0 over 300ms with ease-in-out, and the tab is removed from the list once the animation ends; a Restore button brings all tabs back; clicking a tab name switches the selection.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.bar{display:flex;gap:4px;padding:6px;border-radius:12px;background:#e5e5e5;}
.tab{display:flex;align-items:center;max-width:160px;overflow:hidden;white-space:nowrap;border-radius:8px;background:#fff;padding:6px 12px;font:400 14px/1 system-ui;box-shadow:0 1px 4px rgba(0,0,0,.1);transition:max-width 300ms ease-in-out,padding 300ms ease-in-out,opacity 300ms ease;}
.tab.gone{max-width:0;padding:6px 0;opacity:0;}
.x{border:0;background:none;margin-left:6px;color:#a3a3a3;font-size:14px;cursor:pointer;}
.x:hover{color:#171717;}
.add{border:0;border-radius:8px;background:none;padding:6px 12px;font:400 14px/1 system-ui;color:#0284c7;cursor:pointer;}
</style>
</head>
<body>
<div class="bar" id="bar"><span class="tab">首页<button class="x" type="button">×</button></span><span class="tab">工作台<button class="x" type="button">×</button></span><span class="tab">草稿箱<button class="x" type="button">×</button></span><button class="add" id="add" type="button">＋ 恢复</button></div>
<script>
var bar=document.getElementById('bar');function bind(){document.querySelectorAll('.x').forEach(function(b){b.onclick=function(){var t=b.parentElement;t.classList.add('gone');setTimeout(function(){t.remove();},300);};});}
bind();document.getElementById('add').addEventListener('click',function(){['首页','工作台','草稿箱'].forEach(function(n){var s=document.createElement('span');s.className='tab';s.innerHTML=n+'<button class="x" type="button">×</button>';bar.insertBefore(s,document.getElementById('add'));});bind();});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-fade-switch',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '标签页淡入切换',
    titleEn: 'Tab Fade Switch',
    description: '切换标签时旧内容 150ms 淡出，新内容 300ms 从下方 8px 上浮淡入。',
    demoComponent: TabFadeSwitch,
    promptZh:
      '点击标签时，旧内容在 150ms 内淡出，新内容随后在 300ms 内以 cubic-bezier(0.22,1,0.36,1) 从下方 8px 上浮并淡入到原位；选中标签背景变深、文字变白，内容面板同步切换为对应频道文案。',
    promptEn:
      'On tap, the old content fades out in 150ms, then the new content rises from 8px below and fades in over 300ms with cubic-bezier(0.22,1,0.36,1); the selected tab turns dark with white text and the panel switches to that channel copy.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.wrap{width:288px;}
.tabs{display:flex;gap:4px;padding:4px;border-radius:999px;background:#e5e5e5;}
.tab{flex:1;border:0;border-radius:999px;background:none;padding:8px 0;font:500 14px/1 system-ui;color:#737373;cursor:pointer;transition:background 200ms ease,color 200ms ease;}
.tab.on{background:#171717;color:#fff;}
.panel{margin-top:12px;border-radius:12px;background:#fff;padding:16px;font-size:14px;line-height:1.7;color:#525252;box-shadow:0 2px 8px rgba(0,0,0,.08);}
.fade{animation:fade 300ms cubic-bezier(.22,1,.36,1) both;}
@keyframes fade{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
</style>
</head>
<body>
<div class="wrap"><div class="tabs"><button class="tab on" type="button">推荐</button><button class="tab" type="button">视频</button><button class="tab" type="button">文章</button></div><div class="panel fade" id="panel">为你推荐的热门内容，基于最近的浏览偏好生成。</div></div>
<script>
var texts=['为你推荐的热门内容，基于最近的浏览偏好生成。','最新上传的视频合集，支持倍速与画中画播放。','深度长文与专栏更新，每周三、周五定时推送。'];
var tabs=document.querySelectorAll('.tab');var panel=document.getElementById('panel');
tabs.forEach(function(t,i){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');panel.classList.remove('fade');void panel.offsetWidth;panel.textContent=texts[i];panel.classList.add('fade');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dots-pagination',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '圆点分页导航',
    titleEn: 'Dots Pagination',
    description: '点击圆点时选中点 300ms 从 8px 圆点拉伸为 24px 胶囊并变深，左右箭头逐页切换。',
    demoComponent: DotsPagination,
    promptZh:
      '点击圆点时，选中圆点在 300ms 内以 cubic-bezier(0.22,1,0.36,1) 从 8px 宽拉伸为 24px 胶囊并从 #d4d4d4 变深为 #171717，其余圆点保持 8px 灰色；左右箭头逐页切换，到头时箭头以 200ms 淡化到 40% 透明度并禁用。',
    promptEn:
      'On tap, the selected dot stretches from 8px wide to a 24px pill in 300ms with cubic-bezier(0.22,1,0.36,1), darkening from #d4d4d4 to #171717, while the others stay 8px gray; arrow buttons step one page at a time and fade to 40% opacity and disable at the ends within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.row{display:flex;align-items:center;gap:12px;}
.arw{width:32px;height:32px;border:0;border-radius:50%;background:#fff;color:#525252;font-size:16px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.1);transition:opacity 200ms ease;}
.arw:disabled{opacity:.4;cursor:default;}
.dot{height:8px;width:8px;border:0;border-radius:999px;background:#d4d4d4;cursor:pointer;padding:0;transition:width 300ms cubic-bezier(.22,1,.36,1),background 300ms ease;}
.dot.on{width:24px;background:#171717;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="row"><button class="arw" id="prev" type="button">‹</button><button class="dot on" type="button" aria-label="第 1 页"></button><button class="dot" type="button" aria-label="第 2 页"></button><button class="dot" type="button" aria-label="第 3 页"></button><button class="dot" type="button" aria-label="第 4 页"></button><button class="dot" type="button" aria-label="第 5 页"></button><button class="arw" id="next" type="button">›</button></div><p class="res" id="res">第 1 / 5 页</p></div>
<script>
var dots=document.querySelectorAll('.dot');var res=document.getElementById('res');var page=1;var total=5;
function go(n){page=Math.max(1,Math.min(total,n));dots.forEach(function(d,i){d.classList.toggle('on',i===page-1);});document.getElementById('prev').disabled=page===1;document.getElementById('next').disabled=page===total;res.textContent='第 '+page+' / '+total+' 页';}
dots.forEach(function(d,i){d.addEventListener('click',function(){go(i+1);});});
document.getElementById('prev').addEventListener('click',function(){go(page-1);});
document.getElementById('next').addEventListener('click',function(){go(page+1);});
go(1);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dock-magnify-nav',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '放大图标导航',
    titleEn: 'Dock Magnify Nav',
    description: 'macOS Dock 式放大：指针靠近时图标按距离放大，中心处放大到 1.6 倍。',
    demoComponent: DockMagnifyNav,
    promptZh:
      '指针在 Dock 上移动时，每个图标按指针到图标中心的距离实时缩放：距离 0 时放大到 1.6 倍，80px 外恢复 1 倍，中间按线性插值过渡，缩放过渡 120ms linear；指针离开 Dock 后全部图标恢复 1 倍。',
    promptEn:
      'As the pointer moves across the dock, each icon scales in real time by its distance to the pointer: 1.6x at distance 0, back to 1x beyond 80px, linearly interpolated in between, with a 120ms linear scale transition; leaving the dock restores all icons to 1x.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.dock{display:flex;align-items:flex-end;gap:8px;padding:12px 16px 8px;border-radius:24px;background:rgba(23,23,23,.9);box-shadow:0 16px 40px rgba(0,0,0,.3);}
.ic{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:16px;background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;transition:transform 120ms linear,background 150ms ease;}
.ic:hover{background:rgba(255,255,255,.2);}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="dock" id="dock"><button class="ic" type="button">⌂</button><button class="ic" type="button">▦</button><button class="ic" type="button">✉</button><button class="ic" type="button">◍</button><button class="ic" type="button">⚙</button></div><p class="res">把鼠标滑过图标，看它们随距离放大</p></div>
<script>
var dock=document.getElementById('dock');var ics=document.querySelectorAll('.ic');
dock.addEventListener('mousemove',function(e){ics.forEach(function(ic){var r=ic.getBoundingClientRect();var d=Math.abs(e.clientX-(r.left+r.width/2));var t=Math.max(0,1-d/80);ic.style.transform='scale('+(1+0.6*t)+')';});});
dock.addEventListener('mouseleave',function(){ics.forEach(function(ic){ic.style.transform='scale(1)';});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'breadcrumb-ellipsis',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '面包屑省略导航',
    titleEn: 'Breadcrumb Ellipsis Nav',
    description: '中间层级折叠为 …，点击后被隐藏的层级 200ms 依次淡入展开，再点收回。',
    demoComponent: BreadcrumbEllipsis,
    promptZh:
      '面包屑中间层级折叠为 … 按钮；点击后被隐藏的两个层级在 200ms 内依次淡入展开，间隔 60ms，宽度从 0 平滑撑开；再点 … 收回；点击任意层级把它设为当前层级并加粗显示。',
    promptEn:
      'The middle breadcrumb levels collapse into a … button; tapping it reveals the two hidden levels one by one over 200ms, staggered by 60ms, expanding smoothly from width 0; tapping … again collapses them; clicking any level makes it the current level in bold.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.cr{display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:999px;background:#fff;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.1);}
.lk{border:0;background:none;padding:0;font:400 14px/1 system-ui;color:#737373;cursor:pointer;white-space:nowrap;}
.lk:hover{color:#171717;}
.sep{color:#d4d4d4;}
.ell{border:0;border-radius:6px;background:#f5f5f5;padding:2px 8px;font:500 14px/1 system-ui;color:#404040;cursor:pointer;}
.hid{max-width:0;overflow:hidden;opacity:0;display:flex;align-items:center;gap:6px;transition:max-width 200ms ease,opacity 200ms ease;}
.open .hid{max-width:96px;opacity:1;}
.cur{font-weight:600;color:#171717;}
</style>
</head>
<body>
<nav class="cr" id="cr"><button class="lk" type="button">首页</button><span class="sep">›</span><button class="ell" id="ell" type="button">…</button><span class="hid"><button class="lk" type="button">2024 年</button><span class="sep">›</span></span><span class="hid"><button class="lk" type="button">2025 年</button><span class="sep">›</span></span><button class="lk" type="button">2026 年</button><span class="sep">›</span><span class="cur" id="cur">上半年汇总</span></nav>
<script>
var cr=document.getElementById('cr');var cur=document.getElementById('cur');
document.getElementById('ell').addEventListener('click',function(){cr.classList.toggle('open');});
document.querySelectorAll('.lk').forEach(function(l){l.addEventListener('click',function(){cur.textContent=l.textContent;});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'glass-pill-nav',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '毛玻璃导航',
    titleEn: 'Glass Pill Nav',
    description: '半透明毛玻璃胶囊浮在渐变光斑上，悬停 150ms 提亮，选中项纯白底。',
    demoComponent: GlassPillNav,
    promptZh:
      '导航胶囊用 backdrop-blur(16px) + 白色 55% 底色浮在蓝紫粉渐变光斑上；悬停未选中项时背景在 150ms 内提亮到白色 80%、文字变深；点击切换选中态，选中项变为纯白底加阴影。',
    promptEn:
      'The nav pill floats over blue-violet-pink gradient blobs with backdrop-blur(16px) and a 55% white fill; hovering an unselected item brightens it to 80% white and darkens its text within 150ms; tapping switches the selection to a solid white background with shadow.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:linear-gradient(135deg,#bae6fd,#ddd6fe,#fecdd3);font-family:system-ui;}
.nav{display:flex;gap:4px;padding:4px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.55);box-shadow:0 12px 30px rgba(0,0,0,.15);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);}
.it{border:0;border-radius:999px;background:none;padding:8px 20px;font:500 14px/1 system-ui;color:#525252;cursor:pointer;transition:background 150ms ease,color 150ms ease;}
.it:hover{background:rgba(255,255,255,.8);color:#171717;}
.it.on{background:#fff;color:#171717;box-shadow:0 2px 8px rgba(0,0,0,.1);}
</style>
</head>
<body>
<nav class="nav"><button class="it on" type="button">首页</button><button class="it" type="button">发现</button><button class="it" type="button">消息</button><button class="it" type="button">我的</button></nav>
<script>
var its=document.querySelectorAll('.it');its.forEach(function(t){t.addEventListener('click',function(){its.forEach(function(x){x.classList.remove('on');});t.classList.add('on');});});
</script>
</body>
</html>`,
    sourceUrl: 'https://codefronts.com/navigation/css-navigation-menu-designs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-drag-scroll',
    componentCategory: '导航与标签',
    interactionType: '拖拽/滑动',
    titleZh: '标签页拖拽滚动',
    titleEn: 'Tab Drag Scroll',
    description: '按住横向拖动标签条滚动，松开后按 0.92 摩擦系数惯性滑行约 400ms 减速停下。',
    demoComponent: TabDragScroll,
    promptZh:
      '按住标签条横向拖动时内容跟随手指滚动，光标变为 grabbing；松开后按每帧 0.92 的摩擦系数惯性滑行约 400ms 减速停下；拖动距离小于 6px 时视为点击，正常切换选中态；拖动中禁止文字选中。',
    promptEn:
      'Dragging the tab strip horizontally scrolls it with the pointer and switches the cursor to grabbing; on release it glides with inertia, decaying by a 0.92 friction factor per frame for about 400ms; a drag under 6px counts as a tap and switches the selection; text selection is disabled while dragging.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.sc{display:flex;gap:4px;width:320px;overflow-x:auto;padding:4px;border-radius:999px;background:#e5e5e5;cursor:grab;scrollbar-width:none;}
.sc.grabbing{cursor:grabbing;user-select:none;}
.it{flex:none;border:0;border-radius:999px;background:none;padding:8px 16px;font:500 14px/1 system-ui;color:#737373;cursor:pointer;}
.it.on{background:#171717;color:#fff;}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="sc" id="sc"><button class="it on" type="button">推荐</button><button class="it" type="button">视频</button><button class="it" type="button">文章</button><button class="it" type="button">直播</button><button class="it" type="button">专栏</button><button class="it" type="button">播客</button><button class="it" type="button">活动</button><button class="it" type="button">榜单</button></div><p class="res" id="res">当前频道：推荐 · 按住拖动滚动</p></div>
<script>
var sc=document.getElementById('sc');var res=document.getElementById('res');var down=false,startX=0,startLeft=0,moved=0,vx=0,lastX=0,raf=0;
sc.addEventListener('pointerdown',function(e){cancelAnimationFrame(raf);down=true;startX=e.clientX;startLeft=sc.scrollLeft;moved=0;vx=0;lastX=e.clientX;sc.classList.add('grabbing');sc.setPointerCapture(e.pointerId);});
sc.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-startX;moved=Math.max(moved,Math.abs(dx));vx=e.clientX-lastX;lastX=e.clientX;sc.scrollLeft=startLeft-dx;});
function up(){down=false;sc.classList.remove('grabbing');if(Math.abs(vx)<1)return;var v=vx;var step=function(){v*=0.92;sc.scrollLeft-=v;if(Math.abs(v)>0.5)raf=requestAnimationFrame(step);};raf=requestAnimationFrame(step);}
sc.addEventListener('pointerup',up);sc.addEventListener('pointerleave',up);
document.querySelectorAll('.it').forEach(function(t){t.addEventListener('click',function(){if(moved<6){document.querySelectorAll('.it').forEach(function(x){x.classList.remove('on');});t.classList.add('on');res.textContent='当前频道：'+t.textContent+' · 按住拖动滚动';}});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-swipe-gesture',
    componentCategory: '导航与标签',
    interactionType: '拖拽/滑动',
    titleZh: '标签页手势滑动',
    titleEn: 'Tab Swipe Gesture',
    description: '在内容区左右滑动切换标签：滑动超过 60px 触发，新内容 300ms 横向滑入。',
    demoComponent: TabSwipeGesture,
    promptZh:
      '在内容区向左或向右滑动超过 60px 时切换到相邻标签，新内容在 300ms 内以 cubic-bezier(0.22,1,0.36,1) 从滑动方向的 24px 外横向滑入并淡入；滑动不足 60px 时回弹原位；也可直接点击标签切换，下方圆点指示同步伸缩。',
    promptEn:
      'Swiping left or right over 60px in the content area switches to the adjacent tab; the new content slides in from 24px in the swipe direction and fades in over 300ms with cubic-bezier(0.22,1,0.36,1); a shorter swipe springs back; tapping a tab also switches, with the dot indicator below stretching in sync.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.wrap{width:288px;}
.tabs{display:flex;gap:4px;padding:4px;border-radius:999px;background:#e5e5e5;}
.tab{flex:1;border:0;border-radius:999px;background:none;padding:8px 0;font:500 14px/1 system-ui;color:#737373;cursor:pointer;}
.tab.on{background:#171717;color:#fff;}
.view{margin-top:12px;display:grid;place-items:center;height:96px;border-radius:12px;font-size:14px;font-weight:500;touch-action:none;user-select:none;overflow:hidden;}
.slide{animation:sl 300ms cubic-bezier(.22,1,.36,1) both;}
@keyframes sl{from{opacity:0;transform:translateX(var(--from,24px));}to{opacity:1;transform:translateX(0);}}
.dots{display:flex;justify-content:center;gap:6px;margin-top:8px;}
.dt{height:6px;width:6px;border-radius:999px;background:#d4d4d4;transition:width 300ms ease,background 300ms ease;}
.dt.on{width:20px;background:#171717;}
</style>
</head>
<body>
<div class="wrap"><div class="tabs"><button class="tab on" type="button">推荐</button><button class="tab" type="button">视频</button><button class="tab" type="button">文章</button></div><div class="view" id="view" style="background:#e0f2fe;color:#0369a1"><span class="slide" id="txt">推荐内容 · 左右滑动切换</span></div><div class="dots"><span class="dt on"></span><span class="dt"></span><span class="dt"></span></div></div>
<script>
var data=[{t:'推荐内容 · 左右滑动切换',bg:'#e0f2fe',c:'#0369a1'},{t:'视频内容 · 左右滑动切换',bg:'#ede9fe',c:'#6d28d9'},{t:'文章内容 · 左右滑动切换',bg:'#ffe4e6',c:'#be123c'}];
var tabs=document.querySelectorAll('.tab');var dots=document.querySelectorAll('.dt');var view=document.getElementById('view');var txt=document.getElementById('txt');var cur=0;var sx=null;
function go(n,dir){if(n<0||n>=data.length||n===cur)return;cur=n;tabs.forEach(function(x,i){x.classList.toggle('on',i===cur);});dots.forEach(function(x,i){x.classList.toggle('on',i===cur);});view.style.background=data[cur].bg;view.style.color=data[cur].c;txt.classList.remove('slide');void txt.offsetWidth;txt.style.setProperty('--from',(dir*24)+'px');txt.textContent=data[cur].t;txt.classList.add('slide');}
tabs.forEach(function(t,i){t.addEventListener('click',function(){go(i,i>cur?1:-1);});});
view.addEventListener('pointerdown',function(e){sx=e.clientX;});
view.addEventListener('pointerup',function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(dx<-60)go(cur+1,1);else if(dx>60)go(cur-1,-1);});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'nav-icon-bounce',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '导航图标弹跳',
    titleEn: 'Nav Icon Bounce',
    description: '悬停导航项时图标 400ms 内做一次弹跳：上跳 6px 后回落带小幅二次回弹。',
    demoComponent: NavIconBounce,
    promptZh:
      '悬停导航项时，图标在 400ms 内以 cubic-bezier(0.34,1.56,0.64,1) 做一次弹跳：0% 原位、40% 上跳 6px、70% 回落到 1px、100% 回到原位；每次悬停重新触发一次，点击切换选中态，选中项背景变白。',
    promptEn:
      'On hover, the nav icon bounces once in 400ms with cubic-bezier(0.34,1.56,0.64,1): 0% at rest, 40% up 6px, 70% back down to 1px, 100% at rest; the bounce retriggers on every hover; clicking switches the selection to a white background.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.nav{display:flex;gap:4px;padding:6px;border-radius:999px;background:#171717;}
.it{display:flex;flex-direction:column;align-items:center;gap:4px;width:80px;border:0;border-radius:999px;background:none;padding:10px 0;font:500 12px/1 system-ui;color:#a3a3a3;cursor:pointer;transition:background 200ms ease,color 200ms ease;}
.it:hover{color:#fff;}
.it.on{background:#fff;color:#171717;}
.ic{font-size:18px;line-height:1;}
.it:hover .ic{animation:bn 400ms cubic-bezier(.34,1.56,.64,1);}
@keyframes bn{0%{transform:translateY(0);}40%{transform:translateY(-6px);}70%{transform:translateY(1px);}100%{transform:translateY(0);}}
</style>
</head>
<body>
<nav class="nav"><button class="it on" type="button"><span class="ic">⌂</span>首页</button><button class="it" type="button"><span class="ic">▦</span>发现</button><button class="it" type="button"><span class="ic">✉</span>消息</button><button class="it" type="button"><span class="ic">◉</span>我的</button></nav>
<script>
var its=document.querySelectorAll('.it');its.forEach(function(t){t.addEventListener('click',function(){its.forEach(function(x){x.classList.remove('on');});t.classList.add('on');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-badge-bounce',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '角标弹跳导航',
    titleEn: 'Tab Badge Bounce',
    description: '新消息到达时红色角标数字 +1，同时 300ms 回弹放大 1.4 倍再回落；点消息清除。',
    demoComponent: TabBadgeBounce,
    promptZh:
      '点击“模拟一条新消息”后，消息标签右上角的红色角标数字 +1，同时以 300ms 回弹曲线 cubic-bezier(0.34,1.56,0.64,1) 做一次放大：0% 为 1 倍、40% 放大到 1.4 倍、100% 回到 1 倍；点击“消息”标签后角标清零消失。',
    promptEn:
      'Tapping "simulate a new message" increments the red badge on the Messages tab by 1 and pops it with a 300ms spring curve cubic-bezier(0.34,1.56,0.64,1): 1x at 0%, 1.4x at 40%, back to 1x at 100%; tapping the Messages tab clears the badge to zero.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.tabs{display:flex;gap:4px;padding:4px;border-radius:999px;background:#e5e5e5;}
.tab{position:relative;border:0;border-radius:999px;background:none;padding:8px 20px;font:500 14px/1 system-ui;color:#737373;cursor:pointer;}
.tab.on{background:#171717;color:#fff;}
.bd{position:absolute;top:-4px;right:-4px;display:grid;place-items:center;min-width:20px;height:20px;padding:0 4px;border-radius:999px;background:#ef4444;color:#fff;font-size:10px;font-weight:700;}
.bd.pop{animation:pop 300ms cubic-bezier(.34,1.56,.64,1);}
@keyframes pop{0%{transform:scale(1);}40%{transform:scale(1.4);}100%{transform:scale(1);}}
.add{margin-top:12px;border:0;border-radius:999px;background:#fff;padding:6px 16px;font:500 12px/1 system-ui;color:#404040;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.1);}
.add:active{transform:scale(.95);}
.res{margin-top:12px;font-size:13px;color:#737373;text-align:center;}
</style>
</head>
<body>
<div><div class="tabs"><button class="tab on" type="button">首页</button><button class="tab" type="button">发现</button><button class="tab" type="button" id="msg">消息<span class="bd" id="bd">3</span></button><button class="tab" type="button">我的</button></div><div style="text-align:center"><button class="add" id="add" type="button">＋ 模拟一条新消息</button></div><p class="res">角标 +1 时 300ms 弹跳放大 1.4 倍 · 点“消息”清除</p></div>
<script>
var bd=document.getElementById('bd');var count=3;
document.getElementById('add').addEventListener('click',function(){count++;bd.textContent=count;bd.style.display='grid';bd.classList.remove('pop');void bd.offsetWidth;bd.classList.add('pop');});
document.getElementById('msg').addEventListener('click',function(){count=0;bd.style.display='none';});
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on');});t.classList.add('on');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-hover-preview',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '标签页悬浮预览',
    titleEn: 'Tab Hover Preview',
    description: '悬停标签 200ms 后上方浮出预览卡片：从下方 6px 上浮淡入，显示频道简介。',
    demoComponent: TabHoverPreview,
    promptZh:
      '悬停标签 200ms 后，上方浮出预览卡片：从下方 6px 上浮、透明度从 0 到 1，用时 200ms，卡片带深色底与小三角箭头，显示该频道的标题与简介；指针移开后卡片在 150ms 内淡出下沉；点击标签切换选中态。',
    promptEn:
      'After hovering a tab for 200ms, a preview card floats above it: rising from 6px below and fading from opacity 0 to 1 over 200ms, with a dark background, a small arrow and the channel title plus summary; moving away fades it out over 150ms; clicking the tab switches the selection.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.tabs{display:flex;gap:4px;padding:4px;border-radius:999px;background:#e5e5e5;}
.wrap{position:relative;}
.tab{border:0;border-radius:999px;background:none;padding:8px 20px;font:500 14px/1 system-ui;color:#737373;cursor:pointer;transition:background 200ms ease,color 200ms ease;}
.tab.on{background:#171717;color:#fff;}
.card{position:absolute;bottom:calc(100% + 8px);left:50%;width:176px;transform:translate(-50%,6px);opacity:0;pointer-events:none;padding:12px;border-radius:12px;background:#171717;color:#fff;box-shadow:0 12px 30px rgba(0,0,0,.3);transition:transform 200ms ease,opacity 200ms ease;transition-delay:0ms;}
.wrap:hover .card{transform:translate(-50%,0);opacity:1;transition-delay:200ms;}
.card b{display:block;font-size:12px;}
.card span{font-size:11px;line-height:1.6;color:rgba(255,255,255,.7);}
.card::after{content:'';position:absolute;top:100%;left:50%;margin-left:-6px;border:6px solid transparent;border-top-color:#171717;}
</style>
</head>
<body>
<div class="tabs">
<div class="wrap"><button class="tab on" type="button">推荐</button><div class="card"><b>今日推荐</b><span>12 篇热门文章 · 3 个新视频</span></div></div>
<div class="wrap"><button class="tab" type="button">视频</button><div class="card"><b>视频频道</b><span>48 个新上传 · 最长 42 分钟</span></div></div>
<div class="wrap"><button class="tab" type="button">文章</button><div class="card"><b>文章频道</b><span>深度专栏更新 · 每周三、五</span></div></div>
<div class="wrap"><button class="tab" type="button">直播</button><div class="card"><b>正在直播</b><span>2 场进行中 · 1.2 万人观看</span></div></div>
</div>
<script>
var tabs=document.querySelectorAll('.tab');tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');});t.classList.add('on');});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'scroll-linked-tabs',
    componentCategory: '导航与标签',
    interactionType: '拖拽/滑动',
    titleZh: '滚动联动标签页',
    titleEn: 'Scroll Linked Tabs',
    description: '滚动下方内容区时顶部标签指示随当前可见章节滑动切换，点击标签平滑滚动定位。',
    demoComponent: ScrollLinkedTabs,
    promptZh:
      '滚动下方内容区时，根据当前可见章节（章节顶部距容器顶部 ≤60px）切换顶部标签，选中标签下方 2px 蓝色指示线即时出现；点击标签时调用 scrollTo({ behavior: "smooth" })，约 400ms 平滑滚动到对应章节顶部。',
    promptEn:
      'While scrolling the content area, the top tabs switch with the currently visible section (section top within 60px of the container top), and a 2px blue indicator appears under the active tab; tapping a tab calls scrollTo({ behavior: "smooth" }) and glides to that section in about 400ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
body{display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f5f4;font-family:system-ui;}
.box{width:320px;border-radius:12px;background:#fff;box-shadow:0 8px 30px rgba(0,0,0,.12);overflow:hidden;}
.bar{display:flex;gap:4px;padding:6px;border-bottom:1px solid #f5f5f5;}
.tab{position:relative;flex:1;border:0;border-radius:8px;background:none;padding:8px 0;font:500 14px/1 system-ui;color:#a3a3a3;cursor:pointer;}
.tab.on{color:#171717;}
.tab.on::after{content:'';position:absolute;left:12px;right:12px;bottom:0;height:2px;border-radius:999px;background:#0ea5e9;}
.scroll{height:144px;overflow-y:auto;padding:8px 16px;font-size:13px;line-height:1.9;color:#525252;scroll-behavior:smooth;}
.sec b{color:#171717;}
</style>
</head>
<body>
<div class="box"><div class="bar"><button class="tab on" type="button">概览</button><button class="tab" type="button">详情</button><button class="tab" type="button">评价</button></div><div class="scroll" id="sc"><div class="sec" id="s0"><b>概览</b><p>概览第 1 行 · 向下滚动，标签指示会联动切换</p><p>概览第 2 行 · 向下滚动，标签指示会联动切换</p><p>概览第 3 行 · 向下滚动，标签指示会联动切换</p></div><div class="sec" id="s1"><b>详情</b><p>详情第 1 行 · 向下滚动，标签指示会联动切换</p><p>详情第 2 行 · 向下滚动，标签指示会联动切换</p><p>详情第 3 行 · 向下滚动，标签指示会联动切换</p></div><div class="sec" id="s2"><b>评价</b><p>评价第 1 行 · 向下滚动，标签指示会联动切换</p><p>评价第 2 行 · 向下滚动，标签指示会联动切换</p><p>评价第 3 行 · 向下滚动，标签指示会联动切换</p></div></div></div>
<script>
var sc=document.getElementById('sc');var tabs=document.querySelectorAll('.tab');var secs=[document.getElementById('s0'),document.getElementById('s1'),document.getElementById('s2')];
function setOn(i){tabs.forEach(function(t,j){t.classList.toggle('on',j===i);});}
sc.addEventListener('scroll',function(){var idx=0;secs.forEach(function(s,i){if(s.offsetTop-sc.scrollTop<=60)idx=i;});setOn(idx);});
tabs.forEach(function(t,i){t.addEventListener('click',function(){sc.scrollTo({top:secs[i].offsetTop,behavior:'smooth'});setOn(i);});});
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
