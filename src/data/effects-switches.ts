import LiquidSlider from '../demos/switches/LiquidSlider';
import SegmentedCapsule from '../demos/switches/SegmentedCapsule';
import DampingKnob from '../demos/switches/DampingKnob';
import IosSwitch from '../demos/switches/IosSwitch';
import CheckboxDraw from '../demos/switches/CheckboxDraw';
import RadioRipple from '../demos/switches/RadioRipple';
import StarRating from '../demos/switches/StarRating';
import SegmentedControl from '../demos/switches/SegmentedControl';
import ColorSwatchPicker from '../demos/switches/ColorSwatchPicker';
import DayNightToggle from '../demos/switches/DayNightToggle';
import VolumeSlider from '../demos/switches/VolumeSlider';
import ChipMultiSelect from '../demos/switches/ChipMultiSelect';
import RangeSlider from '../demos/switches/RangeSlider';
import BrightnessSlider from '../demos/switches/BrightnessSlider';
import LinkedToggles from '../demos/switches/LinkedToggles';
import RadioCards from '../demos/switches/RadioCards';
import MultiSelectDropdown from '../demos/switches/MultiSelectDropdown';
import RatingSlider from '../demos/switches/RatingSlider';
import Stepper from '../demos/switches/Stepper';
import OpacitySlider from '../demos/switches/OpacitySlider';
import FontSizeSlider from '../demos/switches/FontSizeSlider';
import LabeledSwitch from '../demos/switches/LabeledSwitch';
import SlideToConfirm from '../demos/switches/SlideToConfirm';
import ThemeSwitcher from '../demos/switches/ThemeSwitcher';
import ToggleGroup from '../demos/switches/ToggleGroup';
import FlipSwitch from '../demos/switches/FlipSwitch';
import SwipeToggle from '../demos/switches/SwipeToggle';
import CheckboxGroup from '../demos/switches/CheckboxGroup';
import DropdownSelect from '../demos/switches/DropdownSelect';
import SizeSelector from '../demos/switches/SizeSelector';
import QuantityStepper from '../demos/switches/QuantityStepper';
import HueSlider from '../demos/switches/HueSlider';
import TemperatureSlider from '../demos/switches/TemperatureSlider';
import HeartRating from '../demos/switches/HeartRating';
import RadioPills from '../demos/switches/RadioPills';
import ToggleList from '../demos/switches/ToggleList';
import FaceRating from '../demos/switches/FaceRating';
import ProgressSlider from '../demos/switches/ProgressSlider';
import ToggleButton from '../demos/switches/ToggleButton';
import ColorWheelPicker from '../demos/switches/ColorWheelPicker';
import TimeSelector from '../demos/switches/TimeSelector';
import GridPicker from '../demos/switches/GridPicker';
import LikeDislike from '../demos/switches/LikeDislike';
import SegmentedTabs from '../demos/switches/SegmentedTabs';
import DurationPicker from '../demos/switches/DurationPicker';
import ModeSwitcher from '../demos/switches/ModeSwitcher';
import LockToggle from '../demos/switches/LockToggle';
import ContrastSlider from '../demos/switches/ContrastSlider';
import PaymentSelector from '../demos/switches/PaymentSelector';
import RotaryDetentSwitch from '../demos/switches/RotaryDetentSwitch';
import DialRadioSelector from '../demos/switches/DialRadioSelector';
import TriStateSwitch from '../demos/switches/TriStateSwitch';
import RockerSwitch from '../demos/switches/RockerSwitch';
import PullCordSwitch from '../demos/switches/PullCordSwitch';
import ToggleLatchSwitch from '../demos/switches/ToggleLatchSwitch';
import WheelPicker from '../demos/switches/WheelPicker';
import JellyRadio from '../demos/switches/JellyRadio';
import RubberSegmented from '../demos/switches/RubberSegmented';
import SquishSwitch from '../demos/switches/SquishSwitch';
import BellToggle from '../demos/switches/BellToggle';
import CheckIconPillToggle from '../demos/switches/CheckIconPillToggle';
import SlideThrowLever from '../demos/switches/SlideThrowLever';
import MasterSwitchCascade from '../demos/switches/MasterSwitchCascade';
import AbacusBeadSegments from '../demos/switches/AbacusBeadSegments';
import FlapBoardSelect from '../demos/switches/FlapBoardSelect';
import AddMorphStepper from '../demos/switches/AddMorphStepper';
import GlassKeyBank from '../demos/switches/GlassKeyBank';
import RotaryVolumeKnob from '../demos/switches/RotaryVolumeKnob';
import BristleSlider from '../demos/switches/BristleSlider';
import type { Effect } from '../types';

/**
 * 开关与选择器分类效果（12 条）
 * 与 src/data/effects.ts 结构一致，字段缺一不可
 */
export const effectsSwitches: Effect[] = [
  {
    id: 'liquid-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '液态滑块',
    titleEn: 'Liquid Slider',
    description: '拖动时旋钮横向拉伸 1.5 倍、纵向压扁 0.85，像水滴一样被拉长，松手后弹簧回弹成圆形。',
    demoComponent: LiquidSlider,
    promptZh:
      '拖动滑块时，旋钮在拖拽中 scaleX 拉伸到 1.5、scaleY 压扁到 0.85，松手时用 spring(stiffness:400, damping:18) 在 250ms 内回弹到圆形；填充条宽度与旋钮位置实时跟随指针，数值 0–100。',
    promptEn:
      'While dragging, the knob stretches to scaleX(1.5) and squashes to scaleY(0.85) like a liquid drop; on release it springs back to a circle via spring(stiffness:400, damping:18) within 250ms; the fill bar and knob position follow the pointer in real time, value 0–100.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .track { position: relative; height: 12px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 62%; border-radius: 999px; background: #0ea5e9; }
  .knob { position: absolute; left: 62%; top: 50%; width: 28px; height: 28px; margin: -14px 0 0 -14px; border-radius: 50%; background: #0ea5e9; box-shadow: 0 4px 12px rgba(14,165,233,.4); transition: transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scaleX(1.5) scaleY(.85); }
  .val { margin-top: 16px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
    <div class="val" id="val">当前 62%</div>
  </div>
<script>
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var val = document.getElementById('val');
  var dragging = false;
  function setVal(clientX) {
    var r = track.getBoundingClientRect();
    var v = Math.max(0, Math.min(100, Math.round((clientX - r.left) / r.width * 100)));
    fill.style.width = v + '%';
    knob.style.left = v + '%';
    val.textContent = '当前 ' + v + '%';
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'segmented-capsule',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '分段胶囊',
    titleEn: 'Segmented Capsule',
    description: '三个选项排成胶囊组，点击后深色胶囊指示器弹簧滑动到选中项，文字颜色同步反白。',
    demoComponent: SegmentedCapsule,
    promptZh:
      '点击任一选项时，深色胶囊指示器用 spring(stiffness:500, damping:35) 在约 300ms 内滑动到选中项下方；选中项文字在 150ms 内由 #525252 变为白色，未选中项保持灰色。',
    promptEn:
      'On tap, the dark capsule indicator slides to the selected option via spring(stiffness:500, damping:35) in about 300ms; the selected label turns from #525252 to white within 150ms while unselected labels stay gray.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .group { position: relative; display: flex; padding: 4px; border-radius: 999px; background: #e5e5e5; }
  .pill { position: absolute; top: 4px; bottom: 4px; width: calc((100% - 8px) / 3); border-radius: 999px; background: #171717; box-shadow: 0 2px 8px rgba(0,0,0,.25); transition: transform 300ms cubic-bezier(.34,1.56,.64,1); }
  .opt { position: relative; z-index: 1; border: 0; background: none; padding: 8px 20px; font: 500 14px/1 system-ui; color: #525252; cursor: pointer; transition: color 150ms ease; }
  .opt.on { color: #fff; }
</style>
</head>
<body>
  <div class="group" id="group">
    <div class="pill" id="pill"></div>
    <button class="opt on" type="button">全部</button>
    <button class="opt" type="button">进行中</button>
    <button class="opt" type="button">已完成</button>
  </div>
<script>
  var pill = document.getElementById('pill');
  var opts = document.querySelectorAll('.opt');
  opts.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      pill.style.transform = 'translateX(' + (i * 100) + '%)';
      opts.forEach(function (o) { o.classList.remove('on'); });
      btn.classList.add('on');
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
    id: 'damping-knob',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '阻尼旋钮',
    titleEn: 'Damping Knob',
    description: '上下拖动旋转圆形旋钮，角度从 -135° 到 135°，外圈 11 个刻度随数值点亮，松手弹簧回落。',
    demoComponent: DampingKnob,
    promptZh:
      '上下拖动旋钮时，旋转角度按 -135° 到 135° 对应数值 0–100，每向上拖 2px 数值 +1；松手后用 spring(stiffness:260, damping:22) 回落；外圈 11 个刻度中低于当前值的点亮为 #0ea5e9，其余为 #d4d4d4。',
    promptEn:
      'Drag the knob vertically to rotate it from -135° to 135°, mapping to values 0–100 (+1 per 2px upward); on release it settles via spring(stiffness:260, damping:22); of the 11 outer ticks, those below the current value light up in #0ea5e9 and the rest stay #d4d4d4.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .dial { position: relative; width: 128px; height: 128px; margin: 0 auto; }
  .knob { position: absolute; inset: 16px; border-radius: 50%; background: #fff; box-shadow: 0 8px 24px rgba(0,0,0,.15); cursor: grab; touch-action: none; transition: transform 180ms cubic-bezier(.34,1.4,.64,1); }
  .knob::after { content: ''; position: absolute; left: 50%; top: 8px; width: 4px; height: 16px; margin-left: -2px; border-radius: 4px; background: #0ea5e9; }
  .tick { position: absolute; left: 50%; top: 50%; width: 2px; height: 8px; margin: -4px 0 0 -1px; border-radius: 2px; background: #d4d4d4; }
  .tick.lit { background: #0ea5e9; }
  .val { margin-top: 12px; font-size: 18px; font-weight: 700; color: #171717; }
  .hint { font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="dial" id="dial"><div class="knob" id="knob"></div></div>
    <div class="val" id="val">40</div>
    <div class="hint">上下拖动旋转</div>
  </div>
<script>
  var dial = document.getElementById('dial');
  var knob = document.getElementById('knob');
  var val = document.getElementById('val');
  var value = 40, startY = 0, startV = 0, dragging = false;
  for (var i = 0; i < 11; i++) {
    var t = document.createElement('span');
    t.className = 'tick';
    t.style.transform = 'rotate(' + (-135 + i * 27) + 'deg) translateY(-58px)';
    dial.appendChild(t);
  }
  function render() {
    knob.style.transform = 'rotate(' + (-135 + value / 100 * 270) + 'deg)';
    val.textContent = value;
    var ticks = dial.querySelectorAll('.tick');
    ticks.forEach(function (el, i) { el.classList.toggle('lit', i / 10 <= value / 100); });
  }
  knob.addEventListener('pointerdown', function (e) { dragging = true; startY = e.clientY; startV = value; knob.setPointerCapture(e.pointerId); });
  knob.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    value = Math.max(0, Math.min(100, Math.round(startV + (startY - e.clientY) * 0.5)));
    render();
  });
  knob.addEventListener('pointerup', function () { dragging = false; });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'ios-switch',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: 'iOS 风格开关',
    titleEn: 'iOS Switch',
    description: '标准 iOS 开关：点击后白色滑块弹簧滑动 24px，轨道在 200ms 内由浅灰变为绿色。',
    demoComponent: IosSwitch,
    promptZh:
      '点击开关时，白色滑块用 spring(stiffness:500, damping:32) 在约 220ms 内横向滑动 24px；轨道背景色在 200ms 内从 #e5e5ea 过渡到 #34c759，关闭时反向回到灰色。',
    promptEn:
      'On tap, the white knob slides 24px via spring(stiffness:500, damping:32) in about 220ms; the track color transitions from #e5e5ea to #34c759 within 200ms, reversing to gray when turned off.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .switch { width: 56px; height: 32px; border: 0; border-radius: 999px; background: #e5e5ea; padding: 2px; cursor: pointer; transition: background 200ms ease; }
  .switch[aria-checked="true"] { background: #34c759; }
  .knob { display: block; width: 28px; height: 28px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.3); transition: transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .switch[aria-checked="true"] .knob { transform: translateX(24px); }
  .state { margin-top: 12px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="switch" id="sw" type="button" role="switch" aria-checked="false"><span class="knob"></span></button>
    <div class="state" id="state">Wi-Fi 已关闭</div>
  </div>
<script>
  var sw = document.getElementById('sw');
  var state = document.getElementById('state');
  sw.addEventListener('click', function () {
    var on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', on);
    state.textContent = on ? 'Wi-Fi 已开启' : 'Wi-Fi 已关闭';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'checkbox-draw',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '勾选描边复选框',
    titleEn: 'Checkbox Draw',
    description: '点击后蓝色对勾沿 SVG 路径在 0.35s 内一笔描绘出来，边框与底色同步变蓝。',
    demoComponent: CheckboxDraw,
    promptZh:
      '点击复选框时，对勾沿 SVG 路径用 stroke-dashoffset 在 0.35s 内以 ease-out 一笔描绘出来；同时边框色在 200ms 内由 #d4d4d4 变为 #0ea5e9，底色变为 #e0f2fe；取消勾选时对勾反向擦除。',
    promptEn:
      'On tap, the check mark draws itself along its SVG path via stroke-dashoffset in 0.35s with ease-out; meanwhile the border turns from #d4d4d4 to #0ea5e9 and the background to #e0f2fe within 200ms; unchecking erases the stroke in reverse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; align-items: center; gap: 12px; cursor: pointer; font: 500 14px/1 system-ui; color: #404040; }
  .box { width: 32px; height: 32px; border: 2px solid #d4d4d4; border-radius: 8px; background: #fff; transition: border-color 200ms ease, background 200ms ease; }
  .row.on .box { border-color: #0ea5e9; background: #e0f2fe; }
  .check { stroke: #0284c7; stroke-width: 3; fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 30; stroke-dashoffset: 30; transition: stroke-dashoffset 350ms ease-out; }
  .row.on .check { stroke-dashoffset: 0; }
</style>
</head>
<body>
  <div class="row" id="row">
    <span class="box"><svg width="28" height="28" viewBox="0 0 24 24"><path class="check" d="M4 12.5 L9.5 18 L20 6.5" /></svg></span>
    我已阅读并同意服务条款
  </div>
<script>
  var row = document.getElementById('row');
  row.addEventListener('click', function () { row.classList.toggle('on'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'radio-ripple',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '单选波纹',
    titleEn: 'Radio Ripple',
    description: '点击选项时蓝色波纹环从圆点处扩散 0.5s 后淡出，圆心同时弹出填充点。',
    demoComponent: RadioRipple,
    promptZh:
      '点击选项时，波纹环从圆点处在 0.5s 内由 scale(0.2) 扩散到 scale(2.2)，透明度由 0.7 衰减到 0；圆心填充点用 spring(stiffness:500, damping:25) 弹出；选中项边框与底色同步变为蓝色系。',
    promptEn:
      'On tap, a ripple ring expands from the radio dot from scale(0.2) to scale(2.2) over 0.5s while fading from opacity 0.7 to 0; the center dot pops in via spring(stiffness:500, damping:25); the selected option border and background turn blue in sync.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .list { display: flex; flex-direction: column; gap: 12px; width: 224px; }
  .opt { position: relative; display: flex; align-items: center; gap: 12px; padding: 12px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font: 500 14px/1 system-ui; color: #404040; cursor: pointer; overflow: hidden; }
  .opt.on { border-color: #0ea5e9; background: #f0f9ff; }
  .dot { position: relative; width: 20px; height: 20px; border: 2px solid #d4d4d4; border-radius: 50%; flex: none; }
  .opt.on .dot { border-color: #0ea5e9; }
  .dot::after { content: ''; position: absolute; inset: 3px; border-radius: 50%; background: #0ea5e9; transform: scale(0); transition: transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .opt.on .dot::after { transform: scale(1); }
  .ripple { position: absolute; left: 16px; top: 50%; width: 40px; height: 40px; margin: -20px 0 0 -20px; border: 2px solid #38bdf8; border-radius: 50%; pointer-events: none; animation: rip .5s ease-out forwards; }
  @keyframes rip { from { transform: scale(.2); opacity: .7; } to { transform: scale(2.2); opacity: 0; } }
</style>
</head>
<body>
  <div class="list" id="list">
    <div class="opt on"><span class="dot"></span>标准配送</div>
    <div class="opt"><span class="dot"></span>次日达</div>
    <div class="opt"><span class="dot"></span>门店自提</div>
  </div>
<script>
  var list = document.getElementById('list');
  list.querySelectorAll('.opt').forEach(function (opt) {
    opt.addEventListener('click', function () {
      list.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('on'); });
      opt.classList.add('on');
      var r = document.createElement('span');
      r.className = 'ripple';
      opt.appendChild(r);
      setTimeout(function () { r.remove(); }, 500);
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
    id: 'star-rating',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '星级评分',
    titleEn: 'Star Rating',
    description: '五颗星横向排列，点击后星星填充为琥珀色并弹跳 1.35 倍，悬停可预览到该星的填充。',
    demoComponent: StarRating,
    promptZh:
      '点击第 n 颗星时，前 n 颗星在 0.35s 内填充为 #f59e0b，被点击的星星做 scale(1 → 1.35 → 1) 并旋转 -12° 回正的弹跳；悬停时实时预览到该星为止的填充，移出后回到已选评分。',
    promptEn:
      'On tapping the nth star, the first n stars fill with #f59e0b within 0.35s and the tapped star bounces with scale(1 → 1.35 → 1) plus a -12° rotation back to 0; hovering previews the fill up to that star, and leaving restores the selected rating.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stars { display: flex; gap: 4px; }
  .star { border: 0; background: none; font-size: 40px; line-height: 1; color: #d4d4d4; cursor: pointer; padding: 0; transition: color 150ms ease, transform 350ms cubic-bezier(.34,1.56,.64,1); }
  .star.lit { color: #f59e0b; }
  .star.pop { animation: pop .35s ease; }
  @keyframes pop { 0% { transform: scale(1) rotate(0); } 40% { transform: scale(1.35) rotate(-12deg); } 100% { transform: scale(1) rotate(0); } }
  .label { margin-top: 12px; text-align: center; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="stars" id="stars">
      <button class="star" type="button">★</button>
      <button class="star" type="button">★</button>
      <button class="star" type="button">★</button>
      <button class="star" type="button">★</button>
      <button class="star" type="button">★</button>
    </div>
    <div class="label" id="label">当前评分 4 / 5</div>
  </div>
<script>
  var stars = document.querySelectorAll('.star');
  var label = document.getElementById('label');
  var rating = 4;
  function paint(n) {
    stars.forEach(function (s, i) { s.classList.toggle('lit', i < n); });
  }
  function select(n, pop) {
    rating = n;
    paint(n);
    label.textContent = '当前评分 ' + n + ' / 5';
    if (pop) {
      var s = stars[n - 1];
      s.classList.remove('pop');
      void s.offsetWidth;
      s.classList.add('pop');
    }
  }
  stars.forEach(function (s, i) {
    s.addEventListener('click', function () { select(i + 1, true); });
    s.addEventListener('mouseenter', function () { paint(i + 1); });
    s.addEventListener('mouseleave', function () { paint(rating); });
  });
  paint(rating);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'segmented-control',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '分段控制器',
    titleEn: 'Segmented Control',
    description: 'iOS 风格分段控制器：白色滑块指示器在灰色底座内弹簧滑动，选中项文字由灰变黑。',
    demoComponent: SegmentedControl,
    promptZh:
      '点击选项时，白色滑块指示器用 spring(stiffness:500, damping:35) 在约 300ms 内滑动到选中项；选中项文字颜色在 150ms 内由 #737373 变为 #171717，未选中项保持灰色；底座为圆角 12px 的浅灰容器。',
    promptEn:
      'On tap, the white slider indicator glides to the selected option via spring(stiffness:500, damping:35) in about 300ms; the selected label turns from #737373 to #171717 within 150ms while others stay gray; the base is a light-gray container with 12px rounded corners.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .group { position: relative; display: flex; padding: 4px; border-radius: 12px; background: #e5e5e5; box-shadow: inset 0 1px 3px rgba(0,0,0,.08); }
  .ind { position: absolute; top: 4px; bottom: 4px; width: calc((100% - 8px) / 4); border-radius: 8px; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.15); transition: transform 300ms cubic-bezier(.34,1.56,.64,1); }
  .opt { position: relative; z-index: 1; border: 0; background: none; padding: 8px 16px; font: 500 14px/1 system-ui; color: #737373; cursor: pointer; transition: color 150ms ease; }
  .opt.on { color: #171717; }
</style>
</head>
<body>
  <div class="group" id="group">
    <div class="ind" id="ind"></div>
    <button class="opt on" type="button">☀ 日</button>
    <button class="opt" type="button">◷ 周</button>
    <button class="opt" type="button">☾ 月</button>
    <button class="opt" type="button">✦ 年</button>
  </div>
<script>
  var ind = document.getElementById('ind');
  var opts = document.querySelectorAll('.opt');
  opts.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      ind.style.transform = 'translateX(' + (i * 100) + '%)';
      opts.forEach(function (o) { o.classList.remove('on'); });
      btn.classList.add('on');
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
    id: 'color-swatch-picker',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '颜色选择器',
    titleEn: 'Color Swatch Picker',
    description: '六个圆形色块一字排开，点击后选中块放大 1.25 倍并出现双层描边环，下方预览条同步换色。',
    demoComponent: ColorSwatchPicker,
    promptZh:
      '点击色块时，选中块用 spring(stiffness:400, damping:20) 在约 250ms 内放大到 1.25 倍并出现 2px 白环 + 4px 本色描边环，其余色块缩回 1.0；下方预览条在 300ms 内过渡到选中颜色，并显示色名与色值。',
    promptEn:
      'On tap, the selected swatch scales to 1.25 via spring(stiffness:400, damping:20) in about 250ms with a 2px white ring plus a 4px ring in its own color, while others shrink back to 1.0; the preview bar below transitions to the chosen color within 300ms and shows its name and hex value.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; gap: 12px; justify-content: center; }
  .sw { width: 36px; height: 36px; border: 0; border-radius: 50%; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.2); transition: transform 250ms cubic-bezier(.34,1.56,.64,1), box-shadow 200ms ease; }
  .sw.on { transform: scale(1.25); box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--c); }
  .bar { width: 224px; height: 8px; margin: 20px auto 0; border-radius: 999px; background: #0ea5e9; transition: background 300ms ease; }
  .name { margin-top: 12px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row" id="row"></div>
    <div class="bar" id="bar"></div>
    <div class="name" id="name">天空蓝 #0ea5e9</div>
  </div>
<script>
  var colors = [
    ['珊瑚红', '#f43f5e'], ['琥珀黄', '#f59e0b'], ['草绿', '#22c55e'],
    ['天空蓝', '#0ea5e9'], ['紫罗兰', '#8b5cf6'], ['石墨黑', '#262626']
  ];
  var row = document.getElementById('row');
  var bar = document.getElementById('bar');
  var name = document.getElementById('name');
  colors.forEach(function (c, i) {
    var b = document.createElement('button');
    b.className = 'sw' + (i === 3 ? ' on' : '');
    b.type = 'button';
    b.style.background = c[1];
    b.style.setProperty('--c', c[1]);
    b.setAttribute('aria-label', c[0]);
    b.addEventListener('click', function () {
      row.querySelectorAll('.sw').forEach(function (s) { s.classList.remove('on'); });
      b.classList.add('on');
      bar.style.background = c[1];
      name.textContent = c[0] + ' ' + c[1];
    });
    row.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'day-night-toggle',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '日夜切换开关',
    titleEn: 'Day Night Toggle',
    description: '点击后太阳旋转下沉、月亮从上方旋转升起，星星依次淡入，背景在 400ms 内由天蓝渐变为深夜紫。',
    demoComponent: DayNightToggle,
    promptZh:
      '点击开关时，太阳用 spring(stiffness:200, damping:20) 向右平移 56px 并下沉 28px、旋转 180° 后淡出，月亮同时从上方 -28px 处旋转入场；两颗星星在 0.4s 内依次淡入；背景色在 500ms 内由 #7dd3fc 渐变为 #1e1b4b。',
    promptEn:
      'On tap, the sun slides 56px right and sinks 28px while rotating 180° and fading out via spring(stiffness:200, damping:20), as the moon rotates in from -28px above; two stars fade in over 0.4s in sequence; the background shifts from #7dd3fc to #1e1b4b within 500ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .toggle { position: relative; width: 112px; height: 56px; border: 0; border-radius: 999px; background: #7dd3fc; cursor: pointer; overflow: hidden; transition: background 500ms ease; }
  .toggle.night { background: #1e1b4b; }
  .sun, .moon { position: absolute; left: 8px; top: 8px; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; font-size: 18px; transition: transform 400ms cubic-bezier(.34,1.4,.64,1), opacity 300ms ease; }
  .sun { background: #fcd34d; box-shadow: 0 0 16px rgba(252,211,77,.7); }
  .moon { background: #f1f5f9; color: #312e81; transform: translate(56px, -28px) rotate(-180deg); opacity: 0; }
  .toggle.night .sun { transform: translate(56px, 28px) rotate(180deg); opacity: 0; }
  .toggle.night .moon { transform: translate(56px, 0) rotate(0); opacity: 1; }
  .star { position: absolute; color: #fff; font-size: 14px; opacity: 0; transition: opacity 400ms ease; }
  .toggle.night .star { opacity: 1; }
  .s1 { left: 10px; top: 8px; }
  .s2 { right: 16px; top: 8px; transition-delay: 100ms; }
  .label { margin-top: 12px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="toggle" id="toggle" type="button" role="switch" aria-checked="false">
      <span class="star s1">✦</span><span class="star s2">✦</span>
      <span class="sun">☀</span><span class="moon">☾</span>
    </button>
    <div class="label" id="label">当前：白天</div>
  </div>
<script>
  var t = document.getElementById('toggle');
  var label = document.getElementById('label');
  t.addEventListener('click', function () {
    var night = !t.classList.contains('night');
    t.classList.toggle('night', night);
    t.setAttribute('aria-checked', night);
    label.textContent = night ? '当前：夜晚' : '当前：白天';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'volume-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '音量滑块',
    titleEn: 'Volume Slider',
    description: '拖动滑块调音量，上方 12 根波形柱高度随音量同步起伏，点击喇叭可静音并一键恢复。',
    demoComponent: VolumeSlider,
    promptZh:
      '拖动滑块时音量 0–100 实时变化，旋钮用 spring(stiffness:400, damping:20) 在拖拽中放大到 1.3；上方 12 根波形柱高度按 4px + 音量 × 32px × 各柱系数（0.5–1）弹簧起伏；点击喇叭静音，波形归零，再点恢复原音量。',
    promptEn:
      'While dragging, the volume changes live from 0–100 and the knob scales to 1.3 via spring(stiffness:400, damping:20); the 12 waveform bars above rise and fall with height 4px + volume × 32px × each bar factor (0.5–1); tapping the speaker mutes (bars collapse to zero) and tapping again restores the previous volume.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .bars { display: flex; align-items: flex-end; justify-content: center; gap: 4px; height: 40px; margin-bottom: 16px; }
  .bar { width: 6px; border-radius: 999px; background: #0ea5e9; transition: height 200ms ease; }
  .row { display: flex; align-items: center; gap: 12px; }
  .mute { border: 0; background: none; font-size: 20px; cursor: pointer; }
  .track { position: relative; flex: 1; height: 10px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 60%; border-radius: 999px; background: #0ea5e9; }
  .knob { position: absolute; left: 60%; top: 50%; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.3); }
  .pct { width: 40px; text-align: right; font-size: 12px; font-weight: 600; color: #525252; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="bars" id="bars"></div>
    <div class="row">
      <button class="mute" id="mute" type="button">♪</button>
      <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
      <span class="pct" id="pct">60%</span>
    </div>
  </div>
<script>
  var factors = [0.5, 0.9, 0.7, 1, 0.6, 0.85, 0.75, 0.95, 0.55, 0.8, 0.65, 1];
  var barsEl = document.getElementById('bars');
  var bars = [];
  factors.forEach(function (f) {
    var b = document.createElement('span');
    b.className = 'bar';
    barsEl.appendChild(b);
    bars.push(b);
  });
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var pct = document.getElementById('pct');
  var mute = document.getElementById('mute');
  var volume = 60, muted = false, dragging = false;
  function render() {
    var shown = muted ? 0 : volume;
    fill.style.width = shown + '%';
    knob.style.left = shown + '%';
    pct.textContent = shown + '%';
    mute.textContent = shown === 0 ? '✕' : '♪';
    bars.forEach(function (b, i) { b.style.height = (4 + shown / 100 * 32 * factors[i]) + 'px'; });
  }
  function setVal(clientX) {
    var r = track.getBoundingClientRect();
    volume = Math.max(0, Math.min(100, Math.round((clientX - r.left) / r.width * 100)));
    if (volume > 0) muted = false;
    render();
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
  mute.addEventListener('click', function () { muted = !muted; render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'chip-multi-select',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '多选芯片组',
    titleEn: 'Multi-Select Chips',
    description: '六枚标签芯片可多选，点击后填充为蓝色并弹出 ✓，带 1.05 倍弹簧缩放，再点取消。',
    demoComponent: ChipMultiSelect,
    promptZh:
      '点击芯片时，选中态在 200ms 内填充为 #0ea5e9、文字变白并弹出 ✓，同时用 spring(stiffness:400, damping:22) 缩放到 1.05；再次点击取消选中，恢复白底灰边；下方实时显示已选数量与名单。',
    promptEn:
      'On tap, a chip fills with #0ea5e9 within 200ms, its text turns white, a ✓ pops in, and it scales to 1.05 via spring(stiffness:400, damping:22); tapping again deselects it back to white with a gray border; the count and list of selected chips update live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
  .chip { border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; padding: 6px 14px; font: 500 14px/1 system-ui; color: #404040; cursor: pointer; transition: background 200ms ease, color 200ms ease, border-color 200ms ease, transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .chip.on { border-color: #0ea5e9; background: #0ea5e9; color: #fff; transform: scale(1.05); }
  .count { margin-top: 16px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="chips" id="chips"></div>
    <div class="count" id="count"></div>
  </div>
<script>
  var labels = ['设计', '开发', '产品', '运营', '市场', '数据'];
  var chipsEl = document.getElementById('chips');
  var count = document.getElementById('count');
  var selected = ['设计', '开发'];
  function render() {
    count.textContent = '已选 ' + selected.length + ' 个：' + (selected.length ? selected.join('、') : '无');
  }
  labels.forEach(function (label) {
    var b = document.createElement('button');
    b.className = 'chip' + (selected.indexOf(label) >= 0 ? ' on' : '');
    b.type = 'button';
    b.textContent = (selected.indexOf(label) >= 0 ? '✓ ' : '') + label;
    b.addEventListener('click', function () {
      var i = selected.indexOf(label);
      if (i >= 0) selected.splice(i, 1); else selected.push(label);
      b.classList.toggle('on', i < 0);
      b.textContent = (i < 0 ? '✓ ' : '') + label;
      render();
    });
    chipsEl.appendChild(b);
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
    id: 'range-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '价格区间滑块',
    titleEn: 'Range Slider',
    description: '双旋钮拖动选取价格区间，最小与最大旋钮之间保持 10 的间距，选中区间高亮填充。',
    demoComponent: RangeSlider,
    promptZh:
      '拖动任一旋钮时，数值按指针横坐标实时换算为 0–100，最小值与最大值之间强制保持至少 10 的间距；选中区间填充条宽度与位置实时跟随，旋钮在拖拽中用 spring(stiffness:500, damping:22) 放大到 1.25，松手后 200ms 内缩回 1.0。',
    promptEn:
      'Dragging either knob maps the pointer x to 0–100 in real time, with a minimum gap of 10 enforced between min and max; the selected range fill follows live, and the dragged knob scales to 1.25 via spring(stiffness:500, damping:22), shrinking back to 1.0 within 200ms on release.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .track { position: relative; height: 8px; border-radius: 999px; background: #e5e5e5; }
  .range { position: absolute; top: 0; bottom: 0; left: 25%; width: 50%; border-radius: 999px; background: #0ea5e9; }
  .knob { position: absolute; top: 50%; width: 24px; height: 24px; margin: -12px 0 0 -12px; border: 2px solid #0ea5e9; border-radius: 50%; background: #fff; cursor: grab; touch-action: none; transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .knob.drag { transform: scale(1.25); }
  .val { margin-top: 16px; font-size: 14px; font-weight: 600; color: #171717; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="track" id="track"><div class="range" id="range"></div>
      <div class="knob" id="kmin" style="left:25%"></div><div class="knob" id="kmax" style="left:75%"></div></div>
    <div class="val" id="val">¥250 — ¥750</div>
  </div>
<script>
  var track = document.getElementById('track');
  var range = document.getElementById('range');
  var kmin = document.getElementById('kmin');
  var kmax = document.getElementById('kmax');
  var val = document.getElementById('val');
  var min = 25, max = 75, drag = null;
  function render() {
    range.style.left = min + '%'; range.style.width = (max - min) + '%';
    kmin.style.left = min + '%'; kmax.style.left = max + '%';
    val.textContent = '¥' + (min * 10) + ' — ¥' + (max * 10);
  }
  function fromX(x) {
    var r = track.getBoundingClientRect();
    return Math.max(0, Math.min(100, Math.round((x - r.left) / r.width * 100)));
  }
  function bind(knob, which) {
    knob.addEventListener('pointerdown', function (e) { drag = which; knob.classList.add('drag'); knob.setPointerCapture(e.pointerId); });
    knob.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var v = fromX(e.clientX);
      if (drag === 'min') min = Math.min(v, max - 10); else max = Math.max(v, min + 10);
      render();
    });
    knob.addEventListener('pointerup', function () { drag = null; knob.classList.remove('drag'); });
  }
  bind(kmin, 'min'); bind(kmax, 'max');
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'brightness-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '亮度调节滑块',
    titleEn: 'Brightness Slider',
    description: '拖动滑块调亮度，上方预览卡片背景实时由暗变亮，太阳图标随亮度旋转放大。',
    demoComponent: BrightnessSlider,
    promptZh:
      '拖动滑块时亮度 0–100 实时变化，上方预览卡片背景色按 rgb(30+亮度×2) 在 150ms 内平滑过渡；太阳图标随亮度旋转 0–180° 并从 0.7 放大到 1.2；旋钮在拖拽中用 spring(stiffness:500, damping:22) 放大到 1.25。',
    promptEn:
      'While dragging, brightness changes live from 0–100 and the preview card background shifts smoothly via rgb(30+brightness×2) within 150ms; the sun icon rotates 0–180° and scales from 0.7 to 1.2 with brightness; the knob scales to 1.25 via spring(stiffness:500, damping:22) while dragging.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .card { height: 64px; border-radius: 16px; display: grid; place-items: center; background: rgb(170,170,190); transition: background 150ms ease; }
  .sun { font-size: 26px; color: #fcd34d; transition: transform 150ms ease; }
  .track { position: relative; height: 8px; margin-top: 20px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 70%; border-radius: 999px; background: #f59e0b; }
  .knob { position: absolute; left: 70%; top: 50%; width: 24px; height: 24px; margin: -12px 0 0 -12px; border: 2px solid #f59e0b; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.2); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.25); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card" id="card"><span class="sun" id="sun">☀</span></div>
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
    <div class="val" id="val">亮度 70%</div>
  </div>
<script>
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var val = document.getElementById('val');
  var card = document.getElementById('card');
  var sun = document.getElementById('sun');
  var dragging = false;
  function setVal(x) {
    var r = track.getBoundingClientRect();
    var v = Math.max(0, Math.min(100, Math.round((x - r.left) / r.width * 100)));
    fill.style.width = v + '%'; knob.style.left = v + '%';
    val.textContent = '亮度 ' + v + '%';
    var g = 30 + v * 2;
    card.style.background = 'rgb(' + g + ',' + g + ',' + Math.round(40 + v * 1.8) + ')';
    sun.style.transform = 'rotate(' + (v * 1.8) + 'deg) scale(' + (0.7 + v / 200) + ')';
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'linked-toggles',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '开关联动',
    titleEn: 'Linked Toggles',
    description: '主开关控制全部子开关，打开时子开关依次弹入并自动开启，关闭时依次收起变灰。',
    demoComponent: LinkedToggles,
    promptZh:
      '点击主开关时，两个子开关依次延迟 80ms、160ms 用 spring(stiffness:400, damping:26) 从 x:-12、透明度 0.35 弹入并同步开启；关闭主开关时子开关反向收起并变灰；子开关可单独切换，不影响主开关状态。',
    promptEn:
      'Tapping the master toggle makes the two child toggles slide in one after another with 80ms and 160ms delays via spring(stiffness:400, damping:26) from x:-12 and opacity 0.35, turning on in sync; turning the master off collapses them back to gray; each child can still be toggled independently.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 240px; display: flex; flex-direction: column; gap: 8px; }
  .row { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-radius: 12px; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.08); font: 500 14px/1 system-ui; color: #404040; cursor: pointer; transition: transform 250ms cubic-bezier(.34,1.4,.64,1), opacity 250ms ease, background 200ms ease; }
  .row.master { font-weight: 700; }
  .row.master.on { background: #0ea5e9; color: #fff; }
  .row.sub { opacity: .35; transform: translateX(-12px) scale(.96); pointer-events: none; }
  .row.sub.show { opacity: 1; transform: none; pointer-events: auto; }
  .row.sub.show:nth-child(2) { transition-delay: 80ms; }
  .row.sub.show:nth-child(3) { transition-delay: 160ms; }
  .sw { position: relative; width: 36px; height: 20px; border-radius: 999px; background: #e5e5e5; flex: none; }
  .sw::after { content: ''; position: absolute; left: 2px; top: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.3); transition: transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .row.on .sw { background: #0ea5e9; }
  .row.on .sw::after { transform: translateX(16px); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row master" id="master">全部通知<span class="sw"></span></div>
    <div class="row sub" data-i="0">推送通知<span class="sw"></span></div>
    <div class="row sub" data-i="1">声音提醒<span class="sw"></span></div>
  </div>
<script>
  var master = document.getElementById('master');
  var subs = document.querySelectorAll('.sub');
  var state = [false, false];
  master.addEventListener('click', function () {
    var on = !master.classList.contains('on');
    master.classList.toggle('on', on);
    state = [on, on];
    subs.forEach(function (s, i) { s.classList.toggle('show', on); s.classList.toggle('on', on); });
  });
  subs.forEach(function (s, i) {
    s.addEventListener('click', function () {
      state[i] = !state[i];
      s.classList.toggle('on', state[i]);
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
    id: 'radio-cards',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '单选卡片组',
    titleEn: 'Radio Cards',
    description: '三张套餐卡片单选，点击后选中卡片边框变蓝、右上角弹出勾选徽章并整体上浮 4px。',
    demoComponent: RadioCards,
    promptZh:
      '点击卡片时，选中卡片用 spring(stiffness:400, damping:24) 在约 250ms 内上浮 4px 并放大 1.02，边框在 200ms 内由 #e5e5e5 变为 #0ea5e9，背景变为 #f0f9ff；右上角勾选徽章从 scale(0) 弹簧弹出；其余卡片同步恢复默认态。',
    promptEn:
      'On tap, the selected card lifts 4px and scales to 1.02 via spring(stiffness:400, damping:24) in about 250ms, its border turns from #e5e5e5 to #0ea5e9 within 200ms and its background to #f0f9ff; a check badge springs in from scale(0) at the top-right corner; the other cards return to their default state in sync.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 8px; width: 300px; }
  .card { position: relative; flex: 1; padding: 12px; border: 2px solid #e5e5e5; border-radius: 16px; background: #fff; cursor: pointer; transition: transform 250ms cubic-bezier(.34,1.4,.64,1), border-color 200ms ease, background 200ms ease; }
  .card.on { transform: translateY(-4px) scale(1.02); border-color: #0ea5e9; background: #f0f9ff; }
  .badge { position: absolute; top: -8px; right: -8px; width: 20px; height: 20px; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 11px; display: grid; place-items: center; transform: scale(0); transition: transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .card.on .badge { transform: scale(1); }
  .name { font-size: 12px; font-weight: 600; color: #171717; }
  .price { font-size: 16px; font-weight: 700; color: #171717; }
  .desc { font-size: 10px; color: #737373; }
</style>
</head>
<body>
  <div class="row" id="row">
    <div class="card"><span class="badge">✓</span><div class="name">基础版</div><div class="price">¥0</div><div class="desc">个人轻度使用</div></div>
    <div class="card on"><span class="badge">✓</span><div class="name">专业版</div><div class="price">¥29</div><div class="desc">团队协作首选</div></div>
    <div class="card"><span class="badge">✓</span><div class="name">旗舰版</div><div class="price">¥99</div><div class="desc">全部高级功能</div></div>
  </div>
<script>
  var cards = document.querySelectorAll('.card');
  cards.forEach(function (c) {
    c.addEventListener('click', function () {
      cards.forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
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
    id: 'multi-select-dropdown',
    componentCategory: '开关与选择器',
    interactionType: '展开/折叠',
    titleZh: '多选下拉',
    titleEn: 'Multi-Select Dropdown',
    description: '点击展开多选面板，选项带勾选框，选中项以芯片形式回填到输入框内。',
    demoComponent: MultiSelectDropdown,
    promptZh:
      '点击输入框时，下拉面板在 180ms 内从 y:-6、scale(0.98)、透明度 0 展开到完整尺寸，箭头同步旋转 180°；点击选项切换勾选，选中项以蓝色芯片回填到输入框内；再次点击输入框或选项外区域收起面板。',
    promptEn:
      'Tapping the field expands the dropdown within 180ms from y:-6, scale(0.98) and opacity 0 to full size while the arrow rotates 180°; tapping an option toggles its checkbox and the selection appears as a blue chip inside the field; tapping the field again or outside collapses the panel.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 260px; }
  .field { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-height: 44px; padding: 8px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; cursor: pointer; font: 500 14px/1 system-ui; }
  .chip { border-radius: 999px; background: #e0f2fe; color: #0369a1; padding: 4px 8px; font-size: 12px; }
  .arrow { margin-left: auto; transition: transform 200ms ease; color: #a3a3a3; }
  .wrap.open .arrow { transform: rotate(180deg); }
  .panel { position: absolute; left: 0; right: 0; top: calc(100% + 8px); border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 8px 24px rgba(0,0,0,.12); overflow: hidden; opacity: 0; transform: translateY(-6px) scale(.98); transform-origin: top; pointer-events: none; transition: opacity 180ms ease, transform 180ms ease; }
  .wrap.open .panel { opacity: 1; transform: none; pointer-events: auto; }
  .opt { display: flex; align-items: center; gap: 8px; width: 100%; border: 0; background: none; padding: 10px 12px; font: 500 14px/1 system-ui; color: #404040; cursor: pointer; text-align: left; }
  .opt:hover { background: #f0f9ff; }
  .box { width: 16px; height: 16px; border-radius: 4px; border: 1px solid #d4d4d4; display: grid; place-items: center; font-size: 10px; color: #fff; }
  .opt.on .box { border-color: #0ea5e9; background: #0ea5e9; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <div class="field" id="field"><span class="arrow">▾</span></div>
    <div class="panel" id="panel"></div>
  </div>
<script>
  var opts = ['设计', '开发', '产品', '运营', '市场', '数据'];
  var sel = ['设计', '开发'];
  var wrap = document.getElementById('wrap');
  var field = document.getElementById('field');
  var panel = document.getElementById('panel');
  function render() {
    field.querySelectorAll('.chip, .ph').forEach(function (n) { n.remove(); });
    if (!sel.length) {
      var ph = document.createElement('span');
      ph.className = 'ph'; ph.style.color = '#a3a3a3'; ph.textContent = '选择标签…';
      field.insertBefore(ph, field.querySelector('.arrow'));
    }
    sel.forEach(function (s) {
      var c = document.createElement('span');
      c.className = 'chip'; c.textContent = s;
      field.insertBefore(c, field.querySelector('.arrow'));
    });
    panel.innerHTML = '';
    opts.forEach(function (o) {
      var b = document.createElement('button');
      b.className = 'opt' + (sel.indexOf(o) >= 0 ? ' on' : '');
      b.type = 'button';
      b.innerHTML = '<span class="box">' + (sel.indexOf(o) >= 0 ? '✓' : '') + '</span>' + o;
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var i = sel.indexOf(o);
        if (i >= 0) sel.splice(i, 1); else sel.push(o);
        render();
      });
      panel.appendChild(b);
    });
  }
  field.addEventListener('click', function () { wrap.classList.toggle('open'); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rating-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '评分滑块',
    titleEn: 'Rating Slider',
    description: '拖动滑块 0–10 分打分，数值实时变化，11 个刻度随分数点亮，评价文字同步切换。',
    demoComponent: RatingSlider,
    promptZh:
      '拖动滑块时分数按 0–10 步进 1 实时变化，数值文字每次变化都从 scale(0.8)、透明度 0.5 用 spring(stiffness:500, damping:20) 弹回 1；11 个刻度中低于当前分数的点亮为 #f59e0b；评价文字按分数区间在很差、一般、不错、很好、极佳之间切换。',
    promptEn:
      'While dragging, the score changes live from 0–10 in steps of 1, and the number pops back from scale(0.8) and opacity 0.5 via spring(stiffness:500, damping:20) on every change; of the 11 ticks, those below the current score light up in #f59e0b; the label switches between terrible, average, good, great and excellent by score range.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .score { font-size: 32px; font-weight: 700; color: #f59e0b; }
  .score span { font-size: 14px; font-weight: 500; color: #737373; margin-left: 8px; }
  .track { position: relative; height: 8px; margin-top: 16px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 70%; border-radius: 999px; background: #f59e0b; }
  .tick { position: absolute; top: 50%; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: #d4d4d4; }
  .tick.lit { background: #f59e0b; }
  .knob { position: absolute; left: 70%; top: 50%; width: 24px; height: 24px; margin: -12px 0 0 -12px; border-radius: 50%; background: #f59e0b; box-shadow: 0 2px 6px rgba(0,0,0,.2); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.3); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="score" id="score">7.0<span>很好</span></div>
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
  </div>
<script>
  var labels = ['很差', '一般', '不错', '很好', '极佳'];
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var score = document.getElementById('score');
  var dragging = false, value = 7;
  for (var i = 0; i < 11; i++) {
    var t = document.createElement('span');
    t.className = 'tick'; t.style.left = (i * 10) + '%';
    track.appendChild(t);
  }
  function render() {
    fill.style.width = (value * 10) + '%'; knob.style.left = (value * 10) + '%';
    score.innerHTML = value.toFixed(1) + '<span>' + labels[Math.min(4, Math.floor(value / 2))] + '</span>';
    track.querySelectorAll('.tick').forEach(function (el, i) { el.classList.toggle('lit', i <= value); });
  }
  function setVal(x) {
    var r = track.getBoundingClientRect();
    value = Math.max(0, Math.min(10, Math.round((x - r.left) / r.width * 10)));
    render();
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'stepper',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '步进器',
    titleEn: 'Stepper',
    description: '点 +/− 时数字向上或向下滚动切换，到达 0 或 10 边界时按钮变灰并轻微抖动提示。',
    demoComponent: Stepper,
    promptZh:
      '点击 + 或 − 时，数字在 180ms 内沿点击方向滚动 16px 切换到新值，按钮按下时缩放 0.85；数值范围 0–10，到达边界时对应按钮变灰 30% 透明度，整组在 200ms 内左右抖动 x:[0,-4,4,-3,0] 提示不可再调。',
    promptEn:
      'On tapping + or −, the number rolls 16px in the tapped direction to the new value within 180ms and the button scales to 0.85 while pressed; the range is 0–10, and at a boundary the matching button fades to 30% opacity while the whole group shakes with x:[0,-4,4,-3,0] over 200ms to signal the limit.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stepper { display: flex; align-items: center; gap: 8px; padding: 4px; border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
  .stepper.shake { animation: shake .2s ease; }
  @keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 50% { transform: translateX(4px); } 75% { transform: translateX(-3px); } }
  .btn { width: 36px; height: 36px; border: 0; border-radius: 50%; font-size: 18px; font-weight: 700; cursor: pointer; transition: transform 120ms ease, opacity 150ms ease; }
  .btn:active { transform: scale(.85); }
  .btn.minus { background: #f5f5f5; color: #404040; }
  .btn.plus { background: #0ea5e9; color: #fff; }
  .btn:disabled { opacity: .3; cursor: default; }
  .num { width: 40px; text-align: center; font-size: 18px; font-weight: 700; color: #171717; }
</style>
</head>
<body>
  <div class="stepper" id="stepper">
    <button class="btn minus" id="minus" type="button">−</button>
    <span class="num" id="num">3</span>
    <button class="btn plus" id="plus" type="button">＋</button>
  </div>
<script>
  var stepper = document.getElementById('stepper');
  var minus = document.getElementById('minus');
  var plus = document.getElementById('plus');
  var num = document.getElementById('num');
  var v = 3;
  function render() {
    num.textContent = v;
    minus.disabled = v === 0;
    plus.disabled = v === 10;
  }
  function step(d) {
    var next = v + d;
    if (next < 0 || next > 10) {
      stepper.classList.remove('shake');
      void stepper.offsetWidth;
      stepper.classList.add('shake');
      return;
    }
    v = next;
    render();
  }
  minus.addEventListener('click', function () { step(-1); });
  plus.addEventListener('click', function () { step(1); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'opacity-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '透明度滑块',
    titleEn: 'Opacity Slider',
    description: '拖动时棋盘格背景上的蓝色色块透明度实时变化，百分比数字与填充条同步更新。',
    demoComponent: OpacitySlider,
    promptZh:
      '拖动滑块时透明度 0–100% 实时变化，棋盘格背景上的蓝色色块按透明度 = 数值% 实时渲染，填充条不透明度按 0.4 + 数值×0.6 同步变化；旋钮在拖拽中用 spring(stiffness:500, damping:22) 放大到 1.25，松手 200ms 内缩回。',
    promptEn:
      'While dragging, opacity changes live from 0–100%: the blue swatch over the checkerboard renders at opacity = value%, and the fill bar opacity follows 0.4 + value×0.6; the knob scales to 1.25 via spring(stiffness:500, damping:22) while dragging and shrinks back within 200ms on release.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .board { height: 56px; border-radius: 16px; overflow: hidden; border: 1px solid #e5e5e5;
    background-image: linear-gradient(45deg,#d4d4d4 25%,transparent 25%), linear-gradient(-45deg,#d4d4d4 25%,transparent 25%), linear-gradient(45deg,transparent 75%,#d4d4d4 75%), linear-gradient(-45deg,transparent 75%,#d4d4d4 75%);
    background-size: 16px 16px; background-position: 0 0, 0 8px, 8px -8px, -8px 0; }
  .swatch { height: 100%; display: grid; place-items: center; background: #0ea5e9; color: #fff; font-size: 14px; font-weight: 600; opacity: .6; }
  .track { position: relative; height: 8px; margin-top: 20px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 60%; border-radius: 999px; background: #0ea5e9; opacity: .76; }
  .knob { position: absolute; left: 60%; top: 50%; width: 24px; height: 24px; margin: -12px 0 0 -12px; border: 2px solid #0ea5e9; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.2); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.25); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="board"><div class="swatch" id="swatch">透明度 60%</div></div>
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
    <div class="val">拖动滑块，色块在棋盘格上实时变透明</div>
  </div>
<script>
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var swatch = document.getElementById('swatch');
  var dragging = false;
  function setVal(x) {
    var r = track.getBoundingClientRect();
    var v = Math.max(0, Math.min(100, Math.round((x - r.left) / r.width * 100)));
    fill.style.width = v + '%';
    fill.style.opacity = 0.4 + v / 100 * 0.6;
    knob.style.left = v + '%';
    swatch.style.opacity = v / 100;
    swatch.textContent = '透明度 ' + v + '%';
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'font-size-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '字号滑块',
    titleEn: 'Font Size Slider',
    description: '拖动时预览文字从 12px 平滑放大到 32px，两端 A− / A＋ 参照字标示范围。',
    demoComponent: FontSizeSlider,
    promptZh:
      '拖动滑块时字号按 12–32px 线性换算，预览文字用 spring(stiffness:300, damping:24) 平滑缩放；旋钮在拖拽中放大到 1.25；下方实时显示当前字号 px 值，左右两端分别用小 A 与大 A 标示范围。',
    promptEn:
      'While dragging, the font size maps linearly from 12px to 32px and the preview text scales smoothly via spring(stiffness:300, damping:24); the knob enlarges to 1.25 while dragging; the current size in px updates live below, with a small A and a large A marking the range at each end.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .preview { font-weight: 700; color: #171717; font-size: 18px; transition: font-size 120ms ease; }
  .row { display: flex; align-items: center; gap: 12px; margin-top: 20px; }
  .a-min { font-size: 12px; font-weight: 700; color: #a3a3a3; }
  .a-max { font-size: 18px; font-weight: 700; color: #a3a3a3; }
  .track { position: relative; flex: 1; height: 8px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 30%; border-radius: 999px; background: #8b5cf6; }
  .knob { position: absolute; left: 30%; top: 50%; width: 24px; height: 24px; margin: -12px 0 0 -12px; border: 2px solid #8b5cf6; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.2); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.25); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="preview" id="preview">预览文字 Aa</div>
    <div class="row">
      <span class="a-min">A</span>
      <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
      <span class="a-max">A</span>
    </div>
    <div class="val" id="val">字号 18px · 12–32px</div>
  </div>
<script>
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var preview = document.getElementById('preview');
  var val = document.getElementById('val');
  var dragging = false;
  function setVal(x) {
    var r = track.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (x - r.left) / r.width));
    var size = Math.round(12 + p * 20);
    fill.style.width = (p * 100) + '%'; knob.style.left = (p * 100) + '%';
    preview.style.fontSize = size + 'px';
    val.textContent = '字号 ' + size + 'px · 12–32px';
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'labeled-switch',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '带标签开关',
    titleEn: 'Labeled Switch',
    description: '开关两侧带「关 / 开」文字标签，开启时标签高亮、滑块带 ✓ 标记。',
    demoComponent: LabeledSwitch,
    promptZh:
      '点击开关时，滑块用 spring(stiffness:500, damping:30) 在约 220ms 内横向滑动 32px，轨道色在 200ms 内由 #d4d4d4 变为 #10b981；两侧「关 / 开」标签中当前状态的一侧放大 1.05 并高亮，另一侧变灰；开启后滑块内出现 ✓ 标记。',
    promptEn:
      'On tap, the knob slides 32px via spring(stiffness:500, damping:30) in about 220ms and the track turns from #d4d4d4 to #10b981 within 200ms; of the two side labels, the active one scales to 1.05 and highlights while the other fades to gray; a ✓ mark appears inside the knob when on.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; align-items: center; gap: 12px; }
  .label { font-size: 14px; font-weight: 500; color: #a3a3a3; transition: color 200ms ease, transform 200ms ease; }
  .label.active { color: #059669; transform: scale(1.05); }
  .label.active.off { color: #171717; }
  .switch { position: relative; width: 64px; height: 32px; border: 0; border-radius: 999px; background: #d4d4d4; padding: 4px; cursor: pointer; transition: background 200ms ease; }
  .switch[aria-checked="true"] { background: #10b981; }
  .knob { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); font-size: 11px; font-weight: 700; color: #059669; transition: transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .switch[aria-checked="true"] .knob { transform: translateX(32px); }
  .state { margin-top: 12px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row">
      <span class="label active off" id="offLabel">关闭</span>
      <button class="switch" id="sw" type="button" role="switch" aria-checked="false"><span class="knob" id="knob"></span></button>
      <span class="label" id="onLabel">开启</span>
    </div>
    <div class="state" id="state">自动续费已关闭</div>
  </div>
<script>
  var sw = document.getElementById('sw');
  var knob = document.getElementById('knob');
  var offLabel = document.getElementById('offLabel');
  var onLabel = document.getElementById('onLabel');
  var state = document.getElementById('state');
  sw.addEventListener('click', function () {
    var on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', on);
    knob.textContent = on ? '✓' : '';
    offLabel.classList.toggle('active', !on);
    onLabel.classList.toggle('active', on);
    state.textContent = on ? '自动续费已开启' : '自动续费已关闭';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slide-to-confirm',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动确认',
    titleEn: 'Slide to Confirm',
    description: '向右拖动滑块到末端触发确认，成功后整条变绿并显示 ✓，2 秒后自动复位。',
    demoComponent: SlideToConfirm,
    promptZh:
      '按住滑块向右拖动时，填充条宽度按拖动距离实时跟随；松手时若拖动超过轨道 90% 则触发确认，整条在 300ms 内变为 #10b981 并显示「已确认 ✓」，2 秒后复位；未到 90% 则滑块用 spring(stiffness:400, damping:28) 在 250ms 内回弹到起点。',
    promptEn:
      'While dragging the handle right, the fill width follows the drag distance live; on release past 90% of the track it confirms, turning the whole bar #10b981 with a "Confirmed ✓" label within 300ms, then resetting after 2 seconds; releasing before 90% springs the handle back to the start via spring(stiffness:400, damping:28) in 250ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .bar { position: relative; height: 48px; border-radius: 999px; background: #e5e5e5; overflow: hidden; transition: background 300ms ease; }
  .bar.done { background: #10b981; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: rgba(16,185,129,.35); }
  .text { position: absolute; inset: 0; display: grid; place-items: center; font-size: 14px; font-weight: 500; color: #737373; }
  .bar.done .text { color: #fff; }
  .handle { position: absolute; left: 4px; top: 4px; width: 40px; height: 40px; border-radius: 50%; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.25); display: grid; place-items: center; font-size: 16px; font-weight: 700; color: #525252; cursor: grab; touch-action: none; transition: transform 250ms cubic-bezier(.34,1.4,.64,1); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="bar" id="bar">
      <div class="fill" id="fill"></div>
      <div class="text" id="text">向右滑动确认支付</div>
      <div class="handle" id="handle">›</div>
    </div>
  </div>
<script>
  var bar = document.getElementById('bar');
  var fill = document.getElementById('fill');
  var text = document.getElementById('text');
  var handle = document.getElementById('handle');
  var dragging = false, x = 0;
  function maxX() { return bar.clientWidth - 48; }
  handle.addEventListener('pointerdown', function (e) { dragging = true; handle.style.transition = 'none'; handle.setPointerCapture(e.pointerId); });
  handle.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var r = bar.getBoundingClientRect();
    x = Math.max(0, Math.min(maxX(), e.clientX - r.left - 24));
    handle.style.transform = 'translateX(' + x + 'px)';
    fill.style.width = (x / maxX() * 100) + '%';
  });
  handle.addEventListener('pointerup', function () {
    dragging = false;
    handle.style.transition = '';
    if (x >= maxX() * 0.9) {
      handle.style.transform = 'translateX(' + maxX() + 'px)';
      bar.classList.add('done');
      text.textContent = '已确认 ✓';
      handle.textContent = '✓';
      setTimeout(function () {
        bar.classList.remove('done');
        text.textContent = '向右滑动确认支付';
        handle.textContent = '›';
        handle.style.transform = 'translateX(0)';
        fill.style.width = '0';
        x = 0;
      }, 2000);
    } else {
      x = 0;
      handle.style.transform = 'translateX(0)';
      fill.style.width = '0';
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
    id: 'theme-switcher',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '主题切换器',
    titleEn: 'Theme Switcher',
    description: '浅色 / 深色 / 跟随系统三档切换，指示器弹簧滑动，预览卡片同步换肤。',
    demoComponent: ThemeSwitcher,
    promptZh:
      '点击任一主题档位时，深色指示器用 spring(stiffness:500, damping:35) 在约 300ms 内滑动到选中项，选中文字在 150ms 内变为白色；下方预览卡片的背景、文字与占位条颜色在 300ms 内同步过渡到对应主题。',
    promptEn:
      'On tapping a theme option, the dark indicator slides to it via spring(stiffness:500, damping:35) in about 300ms and the selected label turns white within 150ms; the preview card below transitions its background, text and placeholder bars to the matching theme within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .card { border-radius: 16px; border: 1px solid #e5e5e5; background: #fff; padding: 16px; text-align: left; transition: background 300ms ease, border-color 300ms ease; }
  .card.dark { background: #171717; border-color: #404040; }
  .card h3 { margin: 0; font-size: 14px; color: #171717; transition: color 300ms ease; }
  .card.dark h3 { color: #fff; }
  .card p { margin: 4px 0 0; font-size: 12px; color: #737373; }
  .bar { height: 8px; border-radius: 999px; background: #f5f5f5; margin-top: 12px; transition: background 300ms ease; }
  .card.dark .bar { background: #404040; }
  .group { position: relative; display: inline-flex; margin-top: 16px; padding: 4px; border-radius: 999px; background: #e5e5e5; }
  .ind { position: absolute; top: 4px; bottom: 4px; width: calc((100% - 8px) / 3); border-radius: 999px; background: #171717; transition: transform 300ms cubic-bezier(.34,1.56,.64,1); }
  .opt { position: relative; z-index: 1; border: 0; background: none; padding: 6px 14px; font: 500 13px/1 system-ui; color: #525252; cursor: pointer; transition: color 150ms ease; }
  .opt.on { color: #fff; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card" id="card"><h3>预览卡片</h3><p id="themeName">当前主题：浅色</p><div class="bar" style="width:75%"></div><div class="bar" style="width:50%"></div></div>
    <div class="group" id="group">
      <div class="ind" id="ind"></div>
      <button class="opt on" type="button">☀ 浅色</button>
      <button class="opt" type="button">☾ 深色</button>
      <button class="opt" type="button">◐ 跟随系统</button>
    </div>
  </div>
<script>
  var card = document.getElementById('card');
  var ind = document.getElementById('ind');
  var themeName = document.getElementById('themeName');
  var opts = document.querySelectorAll('.opt');
  var names = ['浅色', '深色', '跟随系统'];
  opts.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      ind.style.transform = 'translateX(' + (i * 100) + '%)';
      opts.forEach(function (o) { o.classList.remove('on'); });
      btn.classList.add('on');
      card.classList.toggle('dark', i === 1);
      themeName.textContent = '当前主题：' + names[i];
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
    id: 'toggle-group',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '切换按钮组',
    titleEn: 'Toggle Group',
    description: '粗体 / 斜体 / 下划线三个开关按钮可多选，选中态变蓝下沉，预览文字同步应用样式。',
    demoComponent: ToggleGroup,
    promptZh:
      '点击 B / I / U 任一按钮切换对应样式，选中态在 150ms 内变为 #0ea5e9 背景白字，按下时缩放 0.9；上方预览文字实时同步应用粗体、斜体与下划线；三个按钮互不影响，可多选。',
    promptEn:
      'Tapping B, I or U toggles that style: the selected state turns #0ea5e9 with white text within 150ms and scales to 0.9 while pressed; the preview text above applies bold, italic and underline live in sync; the three buttons are independent and multi-selectable.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .preview { font-size: 20px; color: #171717; }
  .group { display: inline-flex; gap: 4px; margin-top: 16px; padding: 4px; border: 1px solid #e5e5e5; border-radius: 12px; background: #f5f5f5; }
  .btn { width: 44px; height: 36px; border: 0; border-radius: 8px; background: #fff; color: #525252; font-size: 16px; cursor: pointer; transition: background 150ms ease, color 150ms ease, transform 120ms ease; }
  .btn:active { transform: scale(.9); }
  .btn.on { background: #0ea5e9; color: #fff; box-shadow: 0 2px 6px rgba(14,165,233,.4); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="preview" id="preview">示例文字</div>
    <div class="group">
      <button class="btn on" id="bBold" type="button" style="font-weight:700">B</button>
      <button class="btn" id="bItalic" type="button" style="font-style:italic">I</button>
      <button class="btn" id="bUnder" type="button" style="text-decoration:underline">U</button>
    </div>
  </div>
<script>
  var preview = document.getElementById('preview');
  function bind(id, style, value) {
    var btn = document.getElementById(id);
    btn.addEventListener('click', function () {
      var on = !btn.classList.contains('on');
      btn.classList.toggle('on', on);
      preview.style[style] = on ? value : '';
    });
  }
  bind('bBold', 'fontWeight', '700');
  bind('bItalic', 'fontStyle', 'italic');
  bind('bUnder', 'textDecoration', 'underline');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flip-switch',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '翻转开关',
    titleEn: 'Flip Switch',
    description: '点击后卡片沿 Y 轴翻转 180°，正面「关闭」翻到背面「开启」，带 3D 透视。',
    demoComponent: FlipSwitch,
    promptZh:
      '点击卡片时，卡片在 450ms 内沿 Y 轴旋转 180°（ease [0.4,0,0.2,1]），容器透视 600px；正面灰色「✕ 关闭」翻到背面绿色「✓ 开启」，正反面用 backface-visibility:hidden 隐藏背面；按下时整体缩放 0.95。',
    promptEn:
      'On tap, the card rotates 180° around the Y axis within 450ms (ease [0.4,0,0.2,1]) with a 600px perspective on the container; the gray "✕ Off" face flips to the green "✓ On" face, with backface-visibility:hidden hiding the reverse side; pressing scales the whole card to 0.95.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .scene { perspective: 600px; }
  .flip { position: relative; width: 112px; height: 64px; border: 0; background: none; cursor: pointer; transform-style: preserve-3d; transition: transform 450ms cubic-bezier(.4,0,.2,1); padding: 0; }
  .flip:active { scale: .95; }
  .flip.on { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; border-radius: 16px; font-size: 14px; font-weight: 700; box-shadow: 0 4px 12px rgba(0,0,0,.15); backface-visibility: hidden; }
  .front { background: #d4d4d4; color: #525252; }
  .back { background: #22c55e; color: #fff; transform: rotateY(180deg); }
</style>
</head>
<body>
  <div class="scene">
    <button class="flip" id="flip" type="button">
      <span class="face front">✕ 关闭</span>
      <span class="face back">✓ 开启</span>
    </button>
  </div>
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
    id: 'swipe-toggle',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动开关',
    titleEn: 'Swipe Toggle',
    description: '左右拖动滑块切换开关，拖过中线即切换，未过中线松手弹簧回位。',
    demoComponent: SwipeToggle,
    promptZh:
      '按住滑块左右拖动时，滑块实时跟随指针横坐标，轨道色按拖动进度在灰与 #0ea5e9 之间过渡；松手时若拖动超过轨道中线则切换状态，滑块用 spring(stiffness:500, damping:30) 滑到另一端；未过中线则在 200ms 内回弹到原端。',
    promptEn:
      'While dragging the handle, it follows the pointer x live and the track blends from gray to #0ea5e9 with drag progress; on release past the track midpoint it toggles, sliding to the other end via spring(stiffness:500, damping:30); releasing before the midpoint springs it back to the original end within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 160px; text-align: center; }
  .track { position: relative; height: 44px; border-radius: 999px; background: #d4d4d4; transition: background 200ms ease; }
  .track.on { background: #0ea5e9; }
  .label { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; padding: 0 16px; font-size: 12px; font-weight: 700; color: #fff; }
  .handle { position: absolute; left: 4px; top: 4px; width: 36px; height: 36px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); display: grid; place-items: center; font-size: 12px; color: #737373; cursor: grab; touch-action: none; transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .state { margin-top: 12px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="track" id="track">
      <div class="label"><span>开</span><span>关</span></div>
      <div class="handle" id="handle">⇄</div>
    </div>
    <div class="state" id="state">当前：关闭</div>
  </div>
<script>
  var track = document.getElementById('track');
  var handle = document.getElementById('handle');
  var state = document.getElementById('state');
  var dragging = false, x = 0, on = false;
  function maxX() { return track.clientWidth - 44; }
  handle.addEventListener('pointerdown', function (e) { dragging = true; handle.style.transition = 'none'; handle.setPointerCapture(e.pointerId); });
  handle.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var r = track.getBoundingClientRect();
    x = Math.max(0, Math.min(maxX(), e.clientX - r.left - 22));
    handle.style.transform = 'translateX(' + x + 'px)';
  });
  handle.addEventListener('pointerup', function () {
    dragging = false;
    handle.style.transition = '';
    on = x > maxX() / 2;
    x = on ? maxX() : 0;
    handle.style.transform = 'translateX(' + x + 'px)';
    track.classList.toggle('on', on);
    state.textContent = on ? '当前：开启' : '当前：关闭';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'interest-checkbox-group',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '兴趣复选框组',
    titleEn: 'Interest Checkbox Group',
    description: '四个兴趣选项可多选，顶部「全选」带半选态，勾选时对勾描边弹出。',
    demoComponent: CheckboxGroup,
    promptZh:
      '点击任一选项切换勾选，勾选框在 150ms 内由白底灰边变为 #0ea5e9 底色，对勾从 scale(0) 弹簧弹出；顶部「全选」在部分选中时显示半选态「–」，全部选中时显示 ✓，点击全选在全选与全不选之间切换；右侧实时显示已选数量。',
    promptEn:
      'Tapping an option toggles its checkbox, which turns from white with a gray border to #0ea5e9 within 150ms as the check springs in from scale(0); the "Select all" row at the top shows an indeterminate "–" when partly selected and a ✓ when all are selected, toggling between all and none; the selected count updates live on the right.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 220px; }
  .row { display: flex; align-items: center; gap: 8px; width: 100%; border: 0; background: none; padding: 8px; font: 500 14px/1 system-ui; color: #404040; cursor: pointer; text-align: left; border-radius: 8px; }
  .row:hover { background: #f5f5f5; }
  .row.all { font-weight: 700; color: #171717; }
  .box { width: 20px; height: 20px; border: 2px solid #d4d4d4; border-radius: 6px; background: #fff; display: grid; place-items: center; font-size: 11px; font-weight: 700; color: #fff; transition: background 150ms ease, border-color 150ms ease; flex: none; }
  .row.on .box { border-color: #0ea5e9; background: #0ea5e9; }
  .count { margin-left: auto; font-size: 12px; font-weight: 400; color: #a3a3a3; }
  .div { height: 1px; background: #e5e5e5; margin: 4px 0; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="row all" id="allBtn" type="button"><span class="box" id="allBox"></span>全选<span class="count" id="count">1/4</span></button>
    <div class="div"></div>
  </div>
<script>
  var opts = ['音乐', '电影', '运动', '阅读'];
  var sel = ['音乐'];
  var wrap = document.getElementById('wrap');
  var allBtn = document.getElementById('allBtn');
  var allBox = document.getElementById('allBox');
  var count = document.getElementById('count');
  var rows = [];
  function render() {
    count.textContent = sel.length + '/' + opts.length;
    var all = sel.length === opts.length;
    var some = sel.length > 0 && !all;
    allBtn.classList.toggle('on', all || some);
    allBox.textContent = all ? '✓' : some ? '–' : '';
    rows.forEach(function (r, i) {
      r.classList.toggle('on', sel.indexOf(opts[i]) >= 0);
      r.querySelector('.box').textContent = sel.indexOf(opts[i]) >= 0 ? '✓' : '';
    });
  }
  opts.forEach(function (o) {
    var b = document.createElement('button');
    b.className = 'row'; b.type = 'button';
    b.innerHTML = '<span class="box"></span>' + o;
    b.addEventListener('click', function () {
      var i = sel.indexOf(o);
      if (i >= 0) sel.splice(i, 1); else sel.push(o);
      render();
    });
    wrap.appendChild(b);
    rows.push(b);
  });
  allBtn.addEventListener('click', function () {
    sel = sel.length === opts.length ? [] : opts.slice();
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
    id: 'dropdown-select',
    componentCategory: '开关与选择器',
    interactionType: '展开/折叠',
    titleZh: '城市下拉选择框',
    titleEn: 'Dropdown Select',
    description: '点击展开城市选项列表，选中项回填并带 ✓，面板从顶部 6px 处淡入展开。',
    demoComponent: DropdownSelect,
    promptZh:
      '点击选择框时，选项面板在 180ms 内从 y:-6、透明度 0 淡入展开，箭头同步旋转 180°，边框在 150ms 内变为 #0ea5e9 并出现 2px 浅蓝光环；点击选项后选中项回填并带 ✓，面板收起；当前选中项在列表中以 #0284c7 加粗显示。',
    promptEn:
      'On tap, the option panel fades in from y:-6 and opacity 0 within 180ms, the arrow rotates 180°, and the border turns #0ea5e9 with a 2px light-blue ring within 150ms; tapping an option fills it back with a ✓ and collapses the panel; the current selection shows bold in #0284c7 inside the list.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 220px; }
  .field { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 12px 16px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font: 500 14px/1 system-ui; color: #171717; cursor: pointer; transition: border-color 150ms ease, box-shadow 150ms ease; }
  .wrap.open .field { border-color: #0ea5e9; box-shadow: 0 0 0 2px #e0f2fe; }
  .arrow { color: #a3a3a3; transition: transform 200ms ease; }
  .wrap.open .arrow { transform: rotate(180deg); }
  .panel { position: absolute; left: 0; right: 0; top: calc(100% + 8px); max-height: 176px; overflow: auto; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 8px 24px rgba(0,0,0,.12); padding: 4px 0; opacity: 0; transform: translateY(-6px); pointer-events: none; transition: opacity 180ms ease, transform 180ms ease; }
  .wrap.open .panel { opacity: 1; transform: none; pointer-events: auto; }
  .opt { display: flex; justify-content: space-between; width: 100%; border: 0; background: none; padding: 8px 16px; font: 500 14px/1 system-ui; color: #404040; cursor: pointer; text-align: left; }
  .opt:hover { background: #f0f9ff; }
  .opt.on { color: #0284c7; font-weight: 700; }
</style>
</head>
<body>
  <div class="wrap" id="wrap">
    <button class="field" id="field" type="button"><span id="sel">上海</span><span class="arrow">▾</span></button>
    <div class="panel" id="panel"></div>
  </div>
<script>
  var opts = ['北京', '上海', '广州', '深圳', '杭州', '成都'];
  var wrap = document.getElementById('wrap');
  var field = document.getElementById('field');
  var selEl = document.getElementById('sel');
  var panel = document.getElementById('panel');
  var sel = '上海';
  opts.forEach(function (o) {
    var b = document.createElement('button');
    b.className = 'opt' + (o === sel ? ' on' : '');
    b.type = 'button';
    b.innerHTML = o + (o === sel ? '<span>✓</span>' : '');
    b.addEventListener('click', function () {
      sel = o;
      selEl.textContent = o;
      panel.querySelectorAll('.opt').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      wrap.classList.remove('open');
    });
    panel.appendChild(b);
  });
  field.addEventListener('click', function () { wrap.classList.toggle('open'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'size-selector',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '尺码选择器',
    titleEn: 'Size Selector',
    description: 'S–XXL 五档尺码，点击后选中块放大 1.1 倍并变蓝，缺货尺码置灰带删除线不可点。',
    demoComponent: SizeSelector,
    promptZh:
      '点击尺码块时，选中块用 spring(stiffness:500, damping:22) 在约 220ms 内放大到 1.1 倍，边框与背景在 150ms 内变为 #0ea5e9、文字变白；其余尺码缩回 1.0；缺货尺码（XL）置灰带删除线且禁用点击；下方实时显示已选尺码。',
    promptEn:
      'On tap, the selected size scales to 1.1 via spring(stiffness:500, damping:22) in about 220ms, its border and background turn #0ea5e9 within 150ms with white text; the other sizes shrink back to 1.0; the out-of-stock size (XL) is grayed out with a strikethrough and disabled; the chosen size updates live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; gap: 8px; justify-content: center; }
  .size { width: 44px; height: 44px; border: 2px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; font-weight: 700; color: #404040; cursor: pointer; transition: transform 220ms cubic-bezier(.34,1.56,.64,1), background 150ms ease, color 150ms ease, border-color 150ms ease; }
  .size.on { transform: scale(1.1); border-color: #0ea5e9; background: #0ea5e9; color: #fff; box-shadow: 0 4px 12px rgba(14,165,233,.35); }
  .size.out { border-color: #f5f5f5; background: #fafafa; color: #d4d4d4; text-decoration: line-through; cursor: not-allowed; }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row" id="row"></div>
    <div class="val" id="val">已选尺码：M</div>
  </div>
<script>
  var sizes = [['S', true], ['M', true], ['L', true], ['XL', false], ['XXL', true]];
  var row = document.getElementById('row');
  var val = document.getElementById('val');
  var sel = 'M';
  sizes.forEach(function (s) {
    var b = document.createElement('button');
    b.className = 'size' + (s[0] === sel ? ' on' : '') + (s[1] ? '' : ' out');
    b.type = 'button';
    b.textContent = s[0];
    if (s[1]) {
      b.addEventListener('click', function () {
        sel = s[0];
        row.querySelectorAll('.size').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        val.textContent = '已选尺码：' + s[0];
      });
    }
    row.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'cart-quantity-stepper',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '购物车数量步进器',
    titleEn: 'Cart Quantity Stepper',
    description: '购物车数量调节，点 +/− 时数字弹跳 1.2 倍，小计总价随数量实时计算。',
    demoComponent: QuantityStepper,
    promptZh:
      '点击 + 或 − 时，数量在 1–99 之间变化，数字每次变化都从 scale(1.2) 用 spring(stiffness:500, damping:18) 弹回 1.0；按钮按下时缩放 0.85；下方小计按单价 ¥39 × 数量实时计算并以 #f43f5e 加粗显示。',
    promptEn:
      'On tapping + or −, the quantity changes within 1–99 and the number bounces from scale(1.2) back to 1.0 via spring(stiffness:500, damping:18) on every change; the button scales to 0.85 while pressed; the subtotal below is computed live as ¥39 × quantity and shown bold in #f43f5e.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 240px; text-align: center; }
  .card { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-radius: 16px; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
  .name { font-size: 14px; font-weight: 600; color: #171717; text-align: left; }
  .price { font-size: 12px; color: #a3a3a3; text-align: left; }
  .ctl { display: flex; align-items: center; gap: 8px; }
  .btn { width: 28px; height: 28px; border-radius: 50%; border: 1px solid #d4d4d4; background: #fff; font-size: 16px; font-weight: 700; color: #525252; cursor: pointer; transition: transform 120ms ease; }
  .btn:active { transform: scale(.85); }
  .btn.plus { border-color: #0ea5e9; background: #0ea5e9; color: #fff; }
  .num { width: 24px; text-align: center; font-size: 16px; font-weight: 700; color: #171717; display: inline-block; }
  .num.pop { animation: pop .25s ease; }
  @keyframes pop { 0% { transform: scale(1.2); } 100% { transform: scale(1); } }
  .total { margin-top: 12px; font-size: 13px; color: #737373; }
  .total b { color: #f43f5e; font-size: 15px; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div><div class="name">蓝莓果汁 500ml</div><div class="price">¥39 / 瓶</div></div>
      <div class="ctl">
        <button class="btn" id="minus" type="button">−</button>
        <span class="num" id="num">2</span>
        <button class="btn plus" id="plus" type="button">＋</button>
      </div>
    </div>
    <div class="total">小计 <b id="total">¥78</b> · 数量 1–99</div>
  </div>
<script>
  var num = document.getElementById('num');
  var total = document.getElementById('total');
  var qty = 2, PRICE = 39;
  function render() {
    num.textContent = qty;
    total.textContent = '¥' + (PRICE * qty);
    num.classList.remove('pop');
    void num.offsetWidth;
    num.classList.add('pop');
  }
  document.getElementById('minus').addEventListener('click', function () { qty = Math.max(1, qty - 1); render(); });
  document.getElementById('plus').addEventListener('click', function () { qty = Math.min(99, qty + 1); render(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'hue-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '色相滑块',
    titleEn: 'Hue Slider',
    description: '拖动时在彩虹渐变轨道上取色，预览圆实时显示当前色相与 hsl 色值。',
    demoComponent: HueSlider,
    promptZh:
      '拖动滑块时色相按 0–360° 线性换算，预览圆背景色实时变为 hsl(色相, 80%, 55%)，色值文字同步更新；旋钮本身填充为当前色相，拖拽中用 spring(stiffness:500, damping:22) 放大到 1.25；轨道为红→黄→绿→青→蓝→品红→红的彩虹渐变。',
    promptEn:
      'While dragging, the hue maps linearly from 0–360° and the preview circle updates live to hsl(hue, 80%, 55%) with its hex-style value text in sync; the knob itself fills with the current hue and scales to 1.25 via spring(stiffness:500, damping:22) while dragging; the track is a rainbow gradient from red through yellow, green, cyan, blue and magenta back to red.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .row { display: flex; align-items: center; gap: 12px; justify-content: center; }
  .dot { width: 48px; height: 48px; border-radius: 50%; background: hsl(200,80%,55%); border: 2px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,.2); }
  .code { font-size: 14px; font-weight: 700; color: #171717; text-align: left; }
  .code small { display: block; font-size: 12px; font-weight: 400; color: #737373; }
  .track { position: relative; height: 12px; margin-top: 20px; border-radius: 999px; background: linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00); cursor: pointer; }
  .knob { position: absolute; left: 55.5%; top: 50%; width: 24px; height: 24px; margin: -12px 0 0 -12px; border: 3px solid #fff; border-radius: 50%; background: hsl(200,80%,55%); box-shadow: 0 2px 6px rgba(0,0,0,.3); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.25); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row">
      <span class="dot" id="dot"></span>
      <span class="code" id="code">hsl(200, 80%, 55%)<small>色相 200°</small></span>
    </div>
    <div class="track" id="track"><div class="knob" id="knob"></div></div>
  </div>
<script>
  var track = document.getElementById('track');
  var knob = document.getElementById('knob');
  var dot = document.getElementById('dot');
  var code = document.getElementById('code');
  var dragging = false;
  function setVal(x) {
    var r = track.getBoundingClientRect();
    var hue = Math.max(0, Math.min(360, Math.round((x - r.left) / r.width * 360)));
    var c = 'hsl(' + hue + ',80%,55%)';
    knob.style.left = (hue / 360 * 100) + '%';
    knob.style.background = c;
    dot.style.background = c;
    code.innerHTML = c + '<small>色相 ' + hue + '°</small>';
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'temperature-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '温度滑块',
    titleEn: 'Temperature Slider',
    description: '拖动调温 16–30°C，轨道由蓝渐变为红，温度数字颜色随温度同步变色。',
    demoComponent: TemperatureSlider,
    promptZh:
      '拖动滑块时温度按 16–30°C 线性换算，轨道为 #38bdf8 → #f59e0b → #ef4444 的蓝橙红渐变；温度数字颜色按区间切换（低于 21°C 蓝色、21–25°C 琥珀色、26°C 以上红色），过渡 200ms；旋钮在拖拽中用 spring(stiffness:500, damping:22) 放大到 1.2。',
    promptEn:
      'While dragging, the temperature maps linearly from 16°C to 30°C and the track is a blue-orange-red gradient (#38bdf8 → #f59e0b → #ef4444); the temperature number changes color by range (blue below 21°C, amber at 21–25°C, red at 26°C and above) with a 200ms transition; the knob scales to 1.2 via spring(stiffness:500, damping:22) while dragging.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .temp { font-size: 32px; font-weight: 700; color: #f59e0b; transition: color 200ms ease; }
  .track { position: relative; height: 8px; margin-top: 16px; border-radius: 999px; background: linear-gradient(90deg,#38bdf8,#f59e0b,#ef4444); cursor: pointer; }
  .knob { position: absolute; left: 57%; top: 50%; width: 32px; height: 32px; margin: -16px 0 0 -16px; border-radius: 50%; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.25); display: grid; place-items: center; font-size: 10px; font-weight: 700; color: #f59e0b; transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.2); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="temp" id="temp">24°C</div>
    <div class="track" id="track"><div class="knob" id="knob">°C</div></div>
    <div class="val">16–30°C · 蓝→橙→红渐变 · 拖动调温</div>
  </div>
<script>
  var track = document.getElementById('track');
  var knob = document.getElementById('knob');
  var temp = document.getElementById('temp');
  var dragging = false;
  function setVal(x) {
    var r = track.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (x - r.left) / r.width));
    var t = Math.round(16 + p * 14);
    knob.style.left = (p * 100) + '%';
    temp.textContent = t + '°C';
    var c = t < 21 ? '#38bdf8' : t < 26 ? '#f59e0b' : '#ef4444';
    temp.style.color = c;
    knob.style.color = c;
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'heart-rating',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '爱心评分',
    titleEn: 'Heart Rating',
    description: '五颗爱心横向排列，点击后爱心填充为粉红并逐个弹跳，悬停可预览到该颗。',
    demoComponent: HeartRating,
    promptZh:
      '点击第 n 颗爱心时，前 n 颗在 150ms 内填充为 #f43f5e，被点击的爱心做 scale(1 → 1.4 → 1) 的 0.35s 弹跳；悬停时实时预览到该颗为止的填充，移出后回到已选评分；按下时爱心缩放 0.8。',
    promptEn:
      'On tapping the nth heart, the first n hearts fill with #f43f5e within 150ms and the tapped heart bounces with scale(1 → 1.4 → 1) over 0.35s; hovering previews the fill up to that heart, and leaving restores the selected rating; pressing scales the heart to 0.8.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .hearts { display: flex; gap: 4px; }
  .heart { border: 0; background: none; font-size: 36px; line-height: 1; color: #d4d4d4; cursor: pointer; padding: 0; transition: color 150ms ease, transform 350ms cubic-bezier(.34,1.56,.64,1); }
  .heart.lit { color: #f43f5e; }
  .heart.pop { animation: pop .35s ease; }
  @keyframes pop { 0% { transform: scale(1); } 40% { transform: scale(1.4); } 100% { transform: scale(1); } }
  .heart:active { transform: scale(.8); }
  .label { margin-top: 12px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="hearts" id="hearts">
      <button class="heart" type="button">♥</button>
      <button class="heart" type="button">♥</button>
      <button class="heart" type="button">♥</button>
      <button class="heart" type="button">♥</button>
      <button class="heart" type="button">♥</button>
    </div>
    <div class="label" id="label">当前 3 / 5</div>
  </div>
<script>
  var hearts = document.querySelectorAll('.heart');
  var label = document.getElementById('label');
  var rating = 3;
  function paint(n) {
    hearts.forEach(function (h, i) { h.classList.toggle('lit', i < n); });
  }
  function select(n, pop) {
    rating = n;
    paint(n);
    label.textContent = '当前 ' + n + ' / 5';
    if (pop) {
      var h = hearts[n - 1];
      h.classList.remove('pop');
      void h.offsetWidth;
      h.classList.add('pop');
    }
  }
  hearts.forEach(function (h, i) {
    h.addEventListener('click', function () { select(i + 1, true); });
    h.addEventListener('mouseenter', function () { paint(i + 1); });
    h.addEventListener('mouseleave', function () { paint(rating); });
  });
  paint(rating);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'radio-pills',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '单选药丸组',
    titleEn: 'Radio Pills',
    description: '四个药丸形筛选选项单选，点击后选中项填充深色并弹簧放大 1.08 倍。',
    demoComponent: RadioPills,
    promptZh:
      '点击药丸选项时，选中项用 spring(stiffness:500, damping:22) 在约 220ms 内放大到 1.08，背景在 150ms 内由白底灰边变为 #171717、文字变白并带阴影；其余选项同步缩回 1.0、恢复白底；下方实时显示当前筛选。',
    promptEn:
      'On tap, the selected pill scales to 1.08 via spring(stiffness:500, damping:22) in about 220ms, its background turns from white with a gray border to #171717 within 150ms with white text and a shadow; the other pills shrink back to 1.0 and return to white; the current filter updates live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
  .pill { border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; padding: 8px 16px; font: 500 14px/1 system-ui; color: #525252; cursor: pointer; transition: background 150ms ease, color 150ms ease, transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .pill.on { background: #171717; color: #fff; transform: scale(1.08); box-shadow: 0 4px 12px rgba(0,0,0,.25); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row" id="row"></div>
    <div class="val" id="val">当前筛选：全部</div>
  </div>
<script>
  var opts = ['全部', '待办', '进行中', '已完成'];
  var row = document.getElementById('row');
  var val = document.getElementById('val');
  opts.forEach(function (o, i) {
    var b = document.createElement('button');
    b.className = 'pill' + (i === 0 ? ' on' : '');
    b.type = 'button';
    b.textContent = o;
    b.addEventListener('click', function () {
      row.querySelectorAll('.pill').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      val.textContent = '当前筛选：' + o;
    });
    row.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toggle-list',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '开关列表',
    titleEn: 'Toggle List',
    description: '设置列表每行带独立开关，切换时行背景轻微高亮，滑块弹簧滑动 20px。',
    demoComponent: ToggleList,
    promptZh:
      '点击列表行时，该行开关滑块用 spring(stiffness:500, damping:30) 在约 220ms 内滑动 20px，轨道在 200ms 内由 #d4d4d4 变为 #0ea5e9，行背景同步变为 #f0f9ff；各行状态独立互不影响；下方实时显示已开启数量。',
    promptEn:
      'Tapping a list row slides its knob 20px via spring(stiffness:500, damping:30) in about 220ms, turns the track from #d4d4d4 to #0ea5e9 within 200ms, and highlights the row background to #f0f9ff; each row is independent; the count of enabled items updates live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 260px; }
  .list { border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
  .row { display: flex; align-items: center; justify-content: space-between; width: 100%; border: 0; background: #fff; padding: 12px 16px; font: 500 14px/1 system-ui; color: #171717; cursor: pointer; transition: background 200ms ease; }
  .row + .row { border-top: 1px solid #f5f5f5; }
  .row.on { background: #f0f9ff; }
  .sw { position: relative; width: 44px; height: 24px; border-radius: 999px; background: #d4d4d4; flex: none; transition: background 200ms ease; }
  .sw::after { content: ''; position: absolute; left: 2px; top: 2px; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.3); transition: transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .row.on .sw { background: #0ea5e9; }
  .row.on .sw::after { transform: translateX(20px); }
  .count { margin-top: 12px; text-align: center; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="list" id="list"></div>
    <div class="count" id="count"></div>
  </div>
<script>
  var labels = ['Wi-Fi', '蓝牙', '定位服务', '飞行模式'];
  var state = [true, false, true, false];
  var list = document.getElementById('list');
  var count = document.getElementById('count');
  function renderCount() {
    var n = state.filter(function (v) { return v; }).length;
    count.textContent = '已开启 ' + n + ' / ' + labels.length + ' 项';
  }
  labels.forEach(function (label, i) {
    var b = document.createElement('button');
    b.className = 'row' + (state[i] ? ' on' : '');
    b.type = 'button';
    b.innerHTML = label + '<span class="sw"></span>';
    b.addEventListener('click', function () {
      state[i] = !state[i];
      b.classList.toggle('on', state[i]);
      renderCount();
    });
    list.appendChild(b);
  });
  renderCount();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'face-rating',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '表情评分',
    titleEn: 'Face Rating',
    description: '五个文字表情从沮丧到开心横向排列，点击后选中表情放大 1.25 倍并上浮 4px。',
    demoComponent: FaceRating,
    promptZh:
      '点击任一文字表情时，选中表情用 spring(stiffness:500, damping:20) 在约 250ms 内放大到 1.25 并上浮 4px、透明度回到 1，其余表情透明度降到 0.55；按下时缩放 0.85；下方实时显示当前感受文案（很差 / 较差 / 一般 / 不错 / 极佳）。',
    promptEn:
      'On tap, the selected text face scales to 1.25 and lifts 4px via spring(stiffness:500, damping:20) in about 250ms with opacity returning to 1, while the other faces fade to 0.55 opacity; pressing scales it to 0.85; the current feeling label (terrible / poor / average / good / excellent) updates live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; gap: 4px; justify-content: center; }
  .face { width: 44px; height: 44px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; font-size: 11px; font-weight: 700; cursor: pointer; opacity: .55; transition: transform 250ms cubic-bezier(.34,1.56,.64,1), opacity 200ms ease; }
  .face.on { transform: scale(1.25) translateY(-4px); opacity: 1; box-shadow: 0 4px 12px rgba(0,0,0,.15); }
  .face:active { transform: scale(.85); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row" id="row"></div>
    <div class="val" id="val">当前感受：不错</div>
  </div>
<script>
  var faces = [
    ['很差', '(>_<)', '#ef4444'], ['较差', '(¬_¬)', '#f97316'], ['一般', '(-_-)', '#eab308'],
    ['不错', '(^_^)', '#22c55e'], ['极佳', '(≧▽≦)', '#0ea5e9']
  ];
  var row = document.getElementById('row');
  var val = document.getElementById('val');
  faces.forEach(function (f, i) {
    var b = document.createElement('button');
    b.className = 'face' + (i === 3 ? ' on' : '');
    b.type = 'button';
    b.textContent = f[1];
    b.style.color = f[2];
    b.addEventListener('click', function () {
      row.querySelectorAll('.face').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      val.textContent = '当前感受：' + f[0];
    });
    row.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'progress-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '进度滑块',
    titleEn: 'Progress Slider',
    description: '拖动改变播放进度，旋钮悬停时放大 1.6 倍，已播部分带灰色缓冲条，时间码实时更新。',
    demoComponent: ProgressSlider,
    promptZh:
      '拖动滑块时播放进度 0–100% 实时变化，时间码按总时长 3:34 换算显示；灰色缓冲条固定在 62%；旋钮悬停或拖拽时用 spring(stiffness:500, damping:22) 放大到 1.6，移出后 200ms 内缩回 1.0；已播部分填充为 #f43f5e。',
    promptEn:
      'While dragging, the playback progress changes live from 0–100% with the timecode computed against a 3:34 total; the gray buffered bar stays fixed at 62%; the knob scales to 1.6 via spring(stiffness:500, damping:22) on hover or drag and shrinks back within 200ms on leave; the played portion fills with #f43f5e.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .time { font-size: 14px; font-weight: 600; color: #171717; }
  .time span { font-weight: 400; color: #a3a3a3; }
  .track { position: relative; height: 6px; margin-top: 16px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .buffer { position: absolute; left: 0; top: 0; bottom: 0; width: 62%; border-radius: 999px; background: #d4d4d4; }
  .played { position: absolute; left: 0; top: 0; bottom: 0; width: 38%; border-radius: 999px; background: #f43f5e; }
  .knob { position: absolute; left: 38%; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #f43f5e; box-shadow: 0 1px 4px rgba(0,0,0,.3); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track:hover .knob, .track.dragging .knob { transform: scale(1.6); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="time" id="time">1:21 <span>/ 3:34</span></div>
    <div class="track" id="track"><div class="buffer"></div><div class="played" id="played"></div><div class="knob" id="knob"></div></div>
  </div>
<script>
  var TOTAL = 214;
  var track = document.getElementById('track');
  var played = document.getElementById('played');
  var knob = document.getElementById('knob');
  var time = document.getElementById('time');
  var dragging = false;
  function fmt(s) { return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }
  function setVal(x) {
    var r = track.getBoundingClientRect();
    var v = Math.max(0, Math.min(100, Math.round((x - r.left) / r.width * 100)));
    played.style.width = v + '%';
    knob.style.left = v + '%';
    time.innerHTML = fmt(v / 100 * TOTAL) + ' <span>/ 3:34</span>';
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toggle-button',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '切换按钮',
    titleEn: 'Toggle Button',
    description: '单个按钮在两种状态间切换，开启时背景变蓝、图标旋转 90°、文字由「开启」变为「已开启」。',
    demoComponent: ToggleButton,
    promptZh:
      '点击按钮时，背景色在 200ms 内由 #e5e5e5 过渡到 #0ea5e9，文字由「开启特效」变为「已开启」并变白；左侧 ✦ 图标用 spring(stiffness:400, damping:20) 旋转 90°；按下时按钮整体缩放 0.93；再次点击反向回到关闭态。',
    promptEn:
      'On tap, the background transitions from #e5e5e5 to #0ea5e9 within 200ms, the label changes from "Enable effects" to "Enabled" and turns white; the ✦ icon rotates 90° via spring(stiffness:400, damping:20); pressing scales the button to 0.93; tapping again reverses back to the off state.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .btn { display: inline-flex; align-items: center; gap: 8px; border: 0; border-radius: 999px; background: #e5e5e5; padding: 10px 20px; font: 600 14px/1 system-ui; color: #525252; cursor: pointer; transition: background 200ms ease, color 200ms ease, transform 120ms ease; }
  .btn:active { transform: scale(.93); }
  .btn.on { background: #0ea5e9; color: #fff; }
  .icon { display: inline-block; font-size: 16px; transition: transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .btn.on .icon { transform: rotate(90deg); }
</style>
</head>
<body>
  <button class="btn" id="btn" type="button"><span class="icon">✦</span><span id="label">开启特效</span></button>
<script>
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = !btn.classList.contains('on');
    btn.classList.toggle('on', on);
    label.textContent = on ? '已开启' : '开启特效';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'color-wheel-picker',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '色轮选择器',
    titleEn: 'Color Wheel Picker',
    description: '拖动色轮上的取色点绕圆环旋转，中心圆实时显示选中颜色与色相角。',
    demoComponent: ColorWheelPicker,
    promptZh:
      '按住色轮拖动时，取色点按指针与圆心的夹角（atan2 换算 0–360°）绕圆环旋转，中心圆背景实时变为 hsl(色相, 80%, 55%) 并显示色相角度数；拖拽中取色点放大到 1.3，松手后 200ms 内缩回 1.0。',
    promptEn:
      'While dragging on the wheel, the picker dot orbits the ring at the angle between the pointer and the center (atan2, mapped 0–360°), and the center circle updates live to hsl(hue, 80%, 55%) showing the hue angle in degrees; the dot scales to 1.3 while dragging and shrinks back within 200ms on release.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .wheel { position: relative; width: 112px; height: 112px; margin: 0 auto; border-radius: 50%; background: conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00); cursor: pointer; touch-action: none; }
  .inner { position: absolute; inset: 20px; border-radius: 50%; background: #fff; box-shadow: inset 0 2px 8px rgba(0,0,0,.12); }
  .center { position: absolute; inset: 28px; border-radius: 50%; background: hsl(200,80%,55%); display: grid; place-items: center; font-size: 12px; font-weight: 700; color: #fff; }
  .dot { position: absolute; width: 20px; height: 20px; margin: -10px 0 0 -10px; border: 3px solid #fff; border-radius: 50%; box-shadow: 0 2px 6px rgba(0,0,0,.3); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .wheel.dragging .dot { transform: scale(1.3); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="wheel" id="wheel">
      <div class="inner"></div>
      <div class="center" id="center">200°</div>
      <div class="dot" id="dot"></div>
    </div>
    <div class="val">拖动圆环取色 · 中心显示色相角</div>
  </div>
<script>
  var wheel = document.getElementById('wheel');
  var center = document.getElementById('center');
  var dot = document.getElementById('dot');
  var dragging = false;
  function place(angle) {
    var rad = angle * Math.PI / 180;
    dot.style.left = (50 + Math.cos(rad) * 50) + '%';
    dot.style.top = (50 + Math.sin(rad) * 50) + '%';
    center.style.background = 'hsl(' + angle + ',80%,55%)';
    center.textContent = angle + '°';
  }
  function fromPoint(x, y) {
    var r = wheel.getBoundingClientRect();
    var dx = x - (r.left + r.width / 2);
    var dy = y - (r.top + r.height / 2);
    var a = Math.round(Math.atan2(dy, dx) * 180 / Math.PI);
    if (a < 0) a += 360;
    place(a);
  }
  wheel.addEventListener('pointerdown', function (e) { dragging = true; wheel.classList.add('dragging'); wheel.setPointerCapture(e.pointerId); fromPoint(e.clientX, e.clientY); });
  wheel.addEventListener('pointermove', function (e) { if (dragging) fromPoint(e.clientX, e.clientY); });
  wheel.addEventListener('pointerup', function () { dragging = false; wheel.classList.remove('dragging'); });
  place(200);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'time-selector',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '时分选择器',
    titleEn: 'Time Selector',
    description: '小时与分钟两列滚轮式选择，点击上下箭头切换，选中项放大加粗并居中高亮。',
    demoComponent: TimeSelector,
    promptZh:
      '点击上下箭头时，小时在 1–12、分钟在 00/15/30/45 之间循环切换，新值从 y:-6、透明度 0.4 用 spring(stiffness:400, damping:24) 弹入居中；上午 / 下午切换时选中项在 150ms 内变为 #0ea5e9 背景白字；下方实时显示完整已选时间。',
    promptEn:
      'Tapping the up/down arrows cycles hours through 1–12 and minutes through 00/15/30/45, with the new value springing in from y:-6 and opacity 0.4 via spring(stiffness:400, damping:24); switching AM/PM turns the selected option #0ea5e9 with white text within 150ms; the full selected time updates live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; align-items: flex-start; gap: 8px; justify-content: center; }
  .col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .arrow { border: 0; background: none; font-size: 10px; color: #a3a3a3; cursor: pointer; }
  .arrow:hover { color: #171717; }
  .num { width: 48px; height: 40px; display: grid; place-items: center; border-radius: 12px; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.1); font-size: 18px; font-weight: 700; color: #171717; }
  .num.pop { animation: pop .25s ease; }
  @keyframes pop { from { transform: translateY(-6px); opacity: .4; } to { transform: none; opacity: 1; } }
  .colon { padding-top: 28px; font-size: 18px; font-weight: 700; color: #a3a3a3; }
  .ampm { display: flex; flex-direction: column; gap: 4px; padding-top: 24px; }
  .ampm button { border: 0; border-radius: 999px; background: #f5f5f5; padding: 4px 12px; font: 500 12px/1 system-ui; color: #737373; cursor: pointer; transition: background 150ms ease, color 150ms ease; }
  .ampm button.on { background: #0ea5e9; color: #fff; }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row">
      <div class="col"><button class="arrow" id="hUp" type="button">▲</button><span class="num" id="hour">9</span><button class="arrow" id="hDown" type="button">▼</button></div>
      <span class="colon">:</span>
      <div class="col"><button class="arrow" id="mUp" type="button">▲</button><span class="num" id="min">30</span><button class="arrow" id="mDown" type="button">▼</button></div>
      <div class="ampm"><button id="am" class="on" type="button">上午</button><button id="pm" type="button">下午</button></div>
    </div>
    <div class="val" id="val">已选 上午 9:30</div>
  </div>
<script>
  var hours = [1,2,3,4,5,6,7,8,9,10,11,12];
  var mins = ['00','15','30','45'];
  var hi = 8, mi = 2, ampm = '上午';
  var hourEl = document.getElementById('hour');
  var minEl = document.getElementById('min');
  var val = document.getElementById('val');
  function render() {
    hourEl.textContent = hours[hi];
    minEl.textContent = mins[mi];
    val.textContent = '已选 ' + ampm + ' ' + hours[hi] + ':' + mins[mi];
  }
  function pop(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  document.getElementById('hUp').addEventListener('click', function () { hi = (hi + 1) % 12; render(); pop(hourEl); });
  document.getElementById('hDown').addEventListener('click', function () { hi = (hi + 11) % 12; render(); pop(hourEl); });
  document.getElementById('mUp').addEventListener('click', function () { mi = (mi + 1) % 4; render(); pop(minEl); });
  document.getElementById('mDown').addEventListener('click', function () { mi = (mi + 3) % 4; render(); pop(minEl); });
  document.getElementById('am').addEventListener('click', function () { ampm = '上午'; document.getElementById('am').classList.add('on'); document.getElementById('pm').classList.remove('on'); render(); });
  document.getElementById('pm').addEventListener('click', function () { ampm = '下午'; document.getElementById('pm').classList.add('on'); document.getElementById('am').classList.remove('on'); render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'grid-picker',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '网格选择器',
    titleEn: 'Grid Picker',
    description: '3×3 图标网格单选，点击后选中格放大 1.12 倍、背景变蓝并弹出 ✓ 徽章。',
    demoComponent: GridPicker,
    promptZh:
      '点击网格格子时，选中格用 spring(stiffness:500, damping:22) 在约 220ms 内放大到 1.12，背景在 150ms 内变为 #0ea5e9、图标与文字变白，右上角 ✓ 徽章从 scale(0) 弹簧弹出；其余格子缩回 1.0、恢复白底；下方实时显示已选名称。',
    promptEn:
      'On tap, the selected cell scales to 1.12 via spring(stiffness:500, damping:22) in about 220ms, its background turns #0ea5e9 within 150ms with white icon and text, and a ✓ badge springs in from scale(0) at the top-right corner; the other cells shrink back to 1.0 and return to white; the selected name updates live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .grid { display: grid; grid-template-columns: repeat(3, 64px); gap: 8px; justify-content: center; }
  .cell { position: relative; height: 64px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; color: #525252; cursor: pointer; transition: transform 220ms cubic-bezier(.34,1.56,.64,1), background 150ms ease, color 150ms ease; }
  .cell.on { transform: scale(1.12); background: #0ea5e9; color: #fff; box-shadow: 0 6px 16px rgba(14,165,233,.35); }
  .cell .icon { font-size: 18px; line-height: 1; }
  .cell .name { display: block; margin-top: 2px; font-size: 10px; }
  .badge { position: absolute; top: -6px; right: -6px; width: 16px; height: 16px; border-radius: 50%; background: #22c55e; color: #fff; font-size: 9px; display: grid; place-items: center; transform: scale(0); transition: transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .cell.on .badge { transform: scale(1); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="grid" id="grid"></div>
    <div class="val" id="val">已选：首页</div>
  </div>
<script>
  var items = [['⌂','首页'],['⌕','搜索'],['✉','消息'],['♪','音乐'],['☰','菜单'],['☆','收藏'],['⚙','设置'],['◐','相册'],['✎','笔记']];
  var grid = document.getElementById('grid');
  var val = document.getElementById('val');
  items.forEach(function (item, i) {
    var b = document.createElement('button');
    b.className = 'cell' + (i === 0 ? ' on' : '');
    b.type = 'button';
    b.innerHTML = '<span class="badge">✓</span><span class="icon">' + item[0] + '</span><span class="name">' + item[1] + '</span>';
    b.addEventListener('click', function () {
      grid.querySelectorAll('.cell').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      val.textContent = '已选：' + item[1];
    });
    grid.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'like-dislike',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '赞踩选择',
    titleEn: 'Like Dislike',
    description: '赞 / 踩二选一，点击后选中项放大 1.12 倍并变色，计数实时 +1，切换时旧计数回落。',
    demoComponent: LikeDislike,
    promptZh:
      '点击赞或踩时，选中项用 spring(stiffness:500, damping:20) 在约 200ms 内放大到 1.12，背景在 150ms 内变为 #0ea5e9（赞）或 #f43f5e（踩）、文字变白；计数从 y:-6、透明度 0 滚动到新值；切换选择时旧项计数 −1、新项 +1，再点一次取消选择。',
    promptEn:
      'On tap, the selected option scales to 1.12 via spring(stiffness:500, damping:20) in about 200ms, its background turns #0ea5e9 (like) or #f43f5e (dislike) within 150ms with white text; the count rolls in from y:-6 and opacity 0; switching moves −1 from the old option and +1 to the new one, and tapping again deselects.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; gap: 12px; justify-content: center; }
  .btn { display: flex; align-items: center; gap: 8px; border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; padding: 8px 16px; font: 600 14px/1 system-ui; color: #737373; cursor: pointer; transition: background 150ms ease, color 150ms ease, transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .btn.on-like { background: #0ea5e9; color: #fff; transform: scale(1.12); }
  .btn.on-dislike { background: #f43f5e; color: #fff; transform: scale(1.12); }
  .btn:active { transform: scale(.88); }
  .count { display: inline-block; }
  .count.pop { animation: pop .18s ease; }
  @keyframes pop { from { transform: translateY(-6px); opacity: 0; } to { transform: none; opacity: 1; } }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row">
      <button class="btn on-like" id="likeBtn" type="button">▲ 赞 <span class="count" id="likeCount">128</span></button>
      <button class="btn" id="dislikeBtn" type="button">▼ 踩 <span class="count" id="dislikeCount">12</span></button>
    </div>
    <div class="val" id="val">当前选择：赞</div>
  </div>
<script>
  var likeBtn = document.getElementById('likeBtn');
  var dislikeBtn = document.getElementById('dislikeBtn');
  var likeCount = document.getElementById('likeCount');
  var dislikeCount = document.getElementById('dislikeCount');
  var val = document.getElementById('val');
  var choice = 'like', likes = 128, dislikes = 12;
  function pop(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  function render() {
    likeCount.textContent = likes;
    dislikeCount.textContent = dislikes;
    likeBtn.classList.toggle('on-like', choice === 'like');
    dislikeBtn.classList.toggle('on-dislike', choice === 'dislike');
    val.textContent = '当前选择：' + (choice === 'like' ? '赞' : choice === 'dislike' ? '踩' : '未选择');
  }
  function pick(c) {
    if (choice === c) {
      if (c === 'like') likes--; else dislikes--;
      choice = null;
    } else {
      if (choice === 'like') likes--;
      if (choice === 'dislike') dislikes--;
      choice = c;
      if (c === 'like') likes++; else dislikes++;
    }
    render();
    pop(c === 'like' ? likeCount : dislikeCount);
  }
  likeBtn.addEventListener('click', function () { pick('like'); });
  dislikeBtn.addEventListener('click', function () { pick('dislike'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'segmented-tabs',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '分段标签页',
    titleEn: 'Segmented Tabs',
    description: '四个标签页带底部下划线指示器，点击后指示器弹簧滑动到选中项并切换内容。',
    demoComponent: SegmentedTabs,
    promptZh:
      '点击标签时，底部 2px 下划线指示器用 spring(stiffness:500, damping:35) 在约 300ms 内滑动到选中项下方，选中文字在 150ms 内由 #737373 变为 #0284c7；内容卡片在 180ms 内从 y:6、透明度 0 淡入到完整显示。',
    promptEn:
      'On tap, the 2px underline indicator slides to the selected tab via spring(stiffness:500, damping:35) in about 300ms and the selected label turns from #737373 to #0284c7 within 150ms; the content card fades in from y:6 and opacity 0 to full size within 180ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; }
  .tabs { display: flex; border-bottom: 1px solid #e5e5e5; }
  .tab { position: relative; flex: 1; border: 0; background: none; padding: 0 0 8px; font: 500 14px/1 system-ui; color: #737373; cursor: pointer; transition: color 150ms ease; }
  .tab.on { color: #0284c7; }
  .tab::after { content: ''; position: absolute; left: 8px; right: 8px; bottom: -1px; height: 2px; border-radius: 999px; background: #0ea5e9; transform: scaleX(0); transition: transform 300ms cubic-bezier(.34,1.56,.64,1); }
  .tab.on::after { transform: scaleX(1); }
  .content { margin-top: 12px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 12px 16px; font-size: 14px; color: #525252; }
  .content.pop { animation: pop .18s ease; }
  @keyframes pop { from { transform: translateY(6px); opacity: 0; } to { transform: none; opacity: 1; } }
</style>
</head>
<body>
  <div class="wrap">
    <div class="tabs" id="tabs"></div>
    <div class="content" id="content">全部内容共 128 条</div>
  </div>
<script>
  var tabs = [
    ['全部', '全部内容共 128 条'], ['未读', '未读内容共 12 条'],
    ['星标', '星标内容共 8 条'], ['归档', '归档内容共 45 条']
  ];
  var tabsEl = document.getElementById('tabs');
  var content = document.getElementById('content');
  tabs.forEach(function (t, i) {
    var b = document.createElement('button');
    b.className = 'tab' + (i === 0 ? ' on' : '');
    b.type = 'button';
    b.textContent = t[0];
    b.addEventListener('click', function () {
      tabsEl.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      content.textContent = t[1];
      content.classList.remove('pop');
      void content.offsetWidth;
      content.classList.add('pop');
    });
    tabsEl.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'duration-picker',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '时长选择器',
    titleEn: 'Duration Picker',
    description: '15 / 30 / 45 / 60 分钟四档，点击后选中档放大 1.1 倍并变蓝，下方显示换算的结束时间。',
    demoComponent: DurationPicker,
    promptZh:
      '点击时长档位时，选中档用 spring(stiffness:500, damping:22) 在约 220ms 内放大到 1.1，背景在 150ms 内变为 #0ea5e9、文字变白并带阴影；下方结束时间按当前时间 + 选中分钟数实时换算显示；其余档位缩回 1.0。',
    promptEn:
      'On tap, the selected duration scales to 1.1 via spring(stiffness:500, damping:22) in about 220ms, its background turns #0ea5e9 within 150ms with white text and a shadow; the end time below is computed live as the current time plus the selected minutes; the other options shrink back to 1.0.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .row { display: flex; gap: 8px; justify-content: center; }
  .opt { border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; padding: 8px 12px; font: 600 14px/1 system-ui; color: #525252; cursor: pointer; transition: background 150ms ease, color 150ms ease, transform 220ms cubic-bezier(.34,1.56,.64,1); }
  .opt.on { background: #0ea5e9; color: #fff; transform: scale(1.1); box-shadow: 0 4px 12px rgba(14,165,233,.35); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="row" id="row"></div>
    <div class="val" id="val"></div>
  </div>
<script>
  var durs = [15, 30, 45, 60];
  var row = document.getElementById('row');
  var val = document.getElementById('val');
  var sel = 30;
  function pad(n) { return String(n).padStart(2, '0'); }
  function render() {
    var end = new Date(Date.now() + sel * 60000);
    val.textContent = '专注 ' + sel + ' 分钟 · 预计 ' + pad(end.getHours()) + ':' + pad(end.getMinutes()) + ' 结束';
  }
  durs.forEach(function (d) {
    var b = document.createElement('button');
    b.className = 'opt' + (d === sel ? ' on' : '');
    b.type = 'button';
    b.textContent = d + ' 分钟';
    b.addEventListener('click', function () {
      sel = d;
      row.querySelectorAll('.opt').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      render();
    });
    row.appendChild(b);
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
    id: 'mode-switcher',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '模式切换器',
    titleEn: 'Mode Switcher',
    description: '静音 / 震动 / 响铃三档循环切换，图标旋转淡入，下方状态条按当前模式变色。',
    demoComponent: ModeSwitcher,
    promptZh:
      '点击圆形按钮时，模式按静音 → 震动 → 响铃循环切换，图标从 rotate(-30°)、scale(0.7)、透明度 0 用 spring(stiffness:400, damping:20) 旋转淡入；模式文案在 180ms 内从 y:6 淡入；下方三段状态条中当前段加宽到 20px 并变为对应颜色（灰 / 琥珀 / 天蓝）。',
    promptEn:
      'On tap, the mode cycles silent → vibrate → ring: the icon rotates in from rotate(-30°), scale(0.7) and opacity 0 via spring(stiffness:400, damping:20); the mode label fades in from y:6 within 180ms; of the three status bars below, the active one widens to 20px and takes its mode color (gray / amber / sky blue).',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .btn { width: 80px; height: 80px; border: 1px solid #e5e5e5; border-radius: 50%; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,.1); font-size: 30px; cursor: pointer; transition: transform 120ms ease; }
  .btn:active { transform: scale(.94); }
  .icon { display: inline-block; }
  .icon.pop { animation: pop .3s ease; }
  @keyframes pop { from { transform: rotate(-30deg) scale(.7); opacity: 0; } to { transform: none; opacity: 1; } }
  .name { margin-top: 12px; font-size: 14px; font-weight: 600; }
  .bars { display: flex; gap: 4px; justify-content: center; margin-top: 12px; }
  .bar { height: 6px; width: 8px; border-radius: 999px; background: #d4d4d4; transition: width 300ms ease, background 300ms ease; }
  .bar.on { width: 20px; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="btn" id="btn" type="button"><span class="icon" id="icon" style="color:#0ea5e9">♪</span></button>
    <div class="name" id="name" style="color:#0ea5e9">响铃模式</div>
    <div class="bars" id="bars"><span class="bar"></span><span class="bar"></span><span class="bar on" style="background:#0ea5e9"></span></div>
  </div>
<script>
  var modes = [
    ['静音', '✕', '#a3a3a3'], ['震动', '≋', '#f59e0b'], ['响铃', '♪', '#0ea5e9']
  ];
  var btn = document.getElementById('btn');
  var icon = document.getElementById('icon');
  var name = document.getElementById('name');
  var bars = document.querySelectorAll('.bar');
  var i = 2;
  btn.addEventListener('click', function () {
    i = (i + 1) % modes.length;
    var m = modes[i];
    icon.textContent = m[1];
    icon.style.color = m[2];
    icon.classList.remove('pop');
    void icon.offsetWidth;
    icon.classList.add('pop');
    name.textContent = m[0] + '模式';
    name.style.color = m[2];
    bars.forEach(function (b, j) {
      b.classList.toggle('on', j === i);
      b.style.background = j === i ? m[2] : '#d4d4d4';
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
    id: 'lock-toggle',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '锁定开关',
    titleEn: 'Lock Toggle',
    description: '点击后锁头图标旋转 90° 开锁，背景由灰变绿，状态文字同步切换。',
    demoComponent: LockToggle,
    promptZh:
      '点击按钮时，锁头图标用 spring(stiffness:400, damping:20) 旋转 90° 并上移 2px，背景色在 250ms 内由 #e5e5e5 过渡到 #22c55e，文字由「已锁定」变为「已解锁」；按下时按钮整体缩放 0.92；再次点击反向锁回。',
    promptEn:
      'On tap, the lock icon rotates 90° and lifts 2px via spring(stiffness:400, damping:20), the background transitions from #e5e5e5 to #22c55e within 250ms, and the label changes from "Locked" to "Unlocked"; pressing scales the button to 0.92; tapping again locks it back in reverse.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { text-align: center; }
  .btn { width: 96px; height: 96px; border: 0; border-radius: 24px; background: #e5e5e5; box-shadow: 0 4px 12px rgba(0,0,0,.15); cursor: pointer; transition: background 250ms ease, transform 120ms ease; }
  .btn:active { transform: scale(.92); }
  .btn.on { background: #22c55e; }
  .icon { display: block; font-size: 30px; color: #fff; transition: transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .btn.on .icon { transform: rotate(90deg) translateY(-2px); }
  .label { display: block; margin-top: 4px; font-size: 12px; font-weight: 700; color: #fff; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="btn" id="btn" type="button"><span class="icon">⚿</span><span class="label" id="label">已锁定</span></button>
  </div>
<script>
  var btn = document.getElementById('btn');
  var label = document.getElementById('label');
  btn.addEventListener('click', function () {
    var on = !btn.classList.contains('on');
    btn.classList.toggle('on', on);
    label.textContent = on ? '已解锁' : '已锁定';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'contrast-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '对比度滑块',
    titleEn: 'Contrast Slider',
    description: '拖动时预览图的对比度从 0.2 实时变化到 2.0，灰色渐变条同步加深。',
    demoComponent: ContrastSlider,
    promptZh:
      '拖动滑块时对比度按 0.2–2.0 线性换算，预览区四个彩色圆点通过 CSS filter: contrast() 实时变化；填充条宽度与旋钮位置实时跟随指针；旋钮在拖拽中用 spring(stiffness:500, damping:22) 放大到 1.25；下方实时显示当前对比度数值（保留 1 位小数）。',
    promptEn:
      'While dragging, contrast maps linearly from 0.2 to 2.0 and the four colored dots in the preview change live via CSS filter: contrast(); the fill width and knob position follow the pointer in real time; the knob scales to 1.25 via spring(stiffness:500, damping:22) while dragging; the current contrast value updates live below with one decimal place.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 280px; text-align: center; }
  .preview { display: flex; align-items: center; justify-content: center; gap: 8px; height: 56px; border-radius: 16px; background: #f5f5f5; filter: contrast(1.1); }
  .dot { width: 32px; height: 32px; border-radius: 50%; }
  .track { position: relative; height: 8px; margin-top: 20px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 50%; border-radius: 999px; background: #525252; }
  .knob { position: absolute; left: 50%; top: 50%; width: 24px; height: 24px; margin: -12px 0 0 -12px; border: 2px solid #525252; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.2); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .track.dragging .knob { transform: scale(1.25); }
  .val { margin-top: 14px; font-size: 13px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="preview" id="preview">
      <span class="dot" style="background:#38bdf8"></span>
      <span class="dot" style="background:#f59e0b"></span>
      <span class="dot" style="background:#f43f5e"></span>
      <span class="dot" style="background:#22c55e"></span>
    </div>
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
    <div class="val" id="val">对比度 1.1 · 0.2–2.0</div>
  </div>
<script>
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var preview = document.getElementById('preview');
  var val = document.getElementById('val');
  var dragging = false;
  function setVal(x) {
    var r = track.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (x - r.left) / r.width));
    var c = 0.2 + p * 1.8;
    fill.style.width = (p * 100) + '%';
    knob.style.left = (p * 100) + '%';
    preview.style.filter = 'contrast(' + c + ')';
    val.textContent = '对比度 ' + c.toFixed(1) + ' · 0.2–2.0';
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.classList.add('dragging'); track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; track.classList.remove('dragging'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'payment-selector',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '支付方式选择',
    titleEn: 'Payment Selector',
    description: '支付宝 / 微信 / 银行卡三选一，选中行左侧出现蓝色竖条并上浮，右侧弹出 ✓。',
    demoComponent: PaymentSelector,
    promptZh:
      '点击支付行时，选中行用 spring(stiffness:400, damping:26) 在约 250ms 内上浮 2px，边框在 150ms 内由 #e5e5e5 变为 #0ea5e9、背景变为 #f0f9ff；左侧蓝色竖条用 layoutId 弹簧滑动到选中行；右侧 ✓ 徽章从 scale(0) 弹簧弹出；按下时整行缩放 0.98。',
    promptEn:
      'On tap, the selected payment row lifts 2px via spring(stiffness:400, damping:26) in about 250ms, its border turns from #e5e5e5 to #0ea5e9 within 150ms with a #f0f9ff background; the blue bar on the left slides to the selected row via a shared layoutId spring; the ✓ badge on the right springs in from scale(0); pressing scales the row to 0.98.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 260px; display: flex; flex-direction: column; gap: 8px; }
  .row { position: relative; display: flex; align-items: center; gap: 12px; width: 100%; border: 2px solid #e5e5e5; border-radius: 16px; background: #fff; padding: 12px 16px; cursor: pointer; text-align: left; overflow: hidden; transition: transform 250ms cubic-bezier(.34,1.4,.64,1), border-color 150ms ease, background 150ms ease; }
  .row.on { transform: translateY(-2px); border-color: #0ea5e9; background: #f0f9ff; }
  .row:active { transform: scale(.98); }
  .bar { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: #0ea5e9; opacity: 0; transition: opacity 150ms ease; }
  .row.on .bar { opacity: 1; }
  .avatar { width: 36px; height: 36px; border-radius: 50%; background: #f5f5f5; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: #525252; flex: none; }
  .info { flex: 1; }
  .name { font-size: 14px; font-weight: 600; color: #171717; }
  .desc { font-size: 12px; color: #a3a3a3; }
  .check { width: 20px; height: 20px; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 10px; display: grid; place-items: center; transform: scale(0); transition: transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .row.on .check { transform: scale(1); }
</style>
</head>
<body>
  <div class="wrap" id="wrap"></div>
<script>
  var methods = [
    ['支付宝', '尾号 8888 · 免密支付'], ['微信支付', '尾号 6666 · 免密支付'], ['银行卡', '招商银行 · 尾号 1234']
  ];
  var wrap = document.getElementById('wrap');
  methods.forEach(function (m, i) {
    var b = document.createElement('button');
    b.className = 'row' + (i === 0 ? ' on' : '');
    b.type = 'button';
    b.innerHTML = '<span class="bar"></span><span class="avatar">' + m[0][0] + '</span><span class="info"><span class="name">' + m[0] + '</span><br><span class="desc">' + m[1] + '</span></span><span class="check">✓</span>';
    b.addEventListener('click', function () {
      wrap.querySelectorAll('.row').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
    wrap.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rotary-detent-switch',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '旋转档位开关',
    titleEn: 'Rotary Detent Switch',
    description: '点击后滚花旋钮在 OFF/ON 间旋转 90° 卡入档位，周围弧线随之填充四分之一圈。',
    demoComponent: RotaryDetentSwitch,
    promptZh:
      '点击开关时，旋钮用 spring(stiffness:300, damping:18) 在约 400ms 内旋转 90°，终点带约 6° 超调回弹；周围弧线用 stroke-dashoffset 在 400ms 内以 cubic-bezier(.34,1.56,.64,1) 从空填充到四分之一圈，轨道色由灰变 #0ea5e9。',
    promptEn:
      'On click, the knurled knob rotates 90° between OFF and ON via spring(stiffness:300, damping:18) in about 400ms, with roughly 6° of overshoot as it snaps into its detent; the surrounding arc fills a quarter turn via stroke-dashoffset in 400ms with cubic-bezier(.34,1.56,.64,1), and the track color shifts from gray to #0ea5e9.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .dial { position: relative; width: 120px; height: 120px; }
  .dial svg { position: absolute; inset: 0; transform: rotate(-90deg); }
  .arc { fill: none; stroke: #0ea5e9; stroke-width: 6; stroke-linecap: round; stroke-dasharray: 314; stroke-dashoffset: 314; transition: stroke-dashoffset 400ms cubic-bezier(.34,1.56,.64,1); }
  .dial.on .arc { stroke-dashoffset: 235.5; }
  .knob { position: absolute; inset: 16px; border: 0; border-radius: 50%; background: #262626; color: #fff; font-size: 11px; font-weight: 700; cursor: pointer; transition: transform 400ms cubic-bezier(.34,1.56,.64,1); }
  .knob::before { content: ''; position: absolute; left: 50%; top: 8px; width: 4px; height: 14px; margin-left: -2px; border-radius: 4px; background: #fff; }
  .dial.on .knob { transform: rotate(90deg); }
</style>
</head>
<body>
  <div class="dial" id="dial">
    <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="#e5e5e5" stroke-width="6"></circle><circle class="arc" cx="60" cy="60" r="50"></circle></svg>
    <button class="knob" id="knob" type="button">OFF</button>
  </div>
<script>
  var dial = document.getElementById('dial');
  var knob = document.getElementById('knob');
  knob.addEventListener('click', function () {
    var on = dial.classList.toggle('on');
    knob.textContent = on ? 'ON' : 'OFF';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://movin.design/components/toggles/rotary/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dial-radio-selector',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '拨盘单选器',
    titleEn: 'Dial Radio Selector',
    description: '五个档位排在顶部弧线上，点击后指针带机械超调摆向目标档位，像电风扇旋钮。',
    demoComponent: DialRadioSelector,
    promptZh:
      '点击任一档位（关/低/中/高/最大）时，旋钮指针用 spring(stiffness:260, damping:14) 在约 450ms 内摆向对应角度（-90°/-45°/0°/45°/90°），终点带约 8° 超调回摆；选中档位标签在 150ms 内变为深色底白字。',
    promptEn:
      'Clicking a setting (Off/Low/Mid/High/Max) swings the knob pointer to its angle (-90°/-45°/0°/45°/90°) via spring(stiffness:260, damping:14) in about 450ms, with roughly 8° of mechanical overshoot at the end; the selected label turns dark with white text within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .dial { position: relative; width: 180px; height: 180px; }
  .opt { position: absolute; transform: translate(-50%, -50%); border: 0; background: none; font-size: 12px; color: #737373; cursor: pointer; padding: 4px 6px; border-radius: 999px; }
  .opt.on { background: #171717; color: #fff; }
  .knob { position: absolute; left: 50%; top: 50%; width: 84px; height: 84px; margin: -42px 0 0 -42px; border-radius: 50%; background: #f5f5f5; box-shadow: inset 0 0 0 1px #e5e5e5; }
  .ptr { position: absolute; inset: 0; transition: transform 450ms cubic-bezier(.34,1.56,.64,1); }
  .ptr::before { content: ''; position: absolute; left: 50%; top: 6px; width: 4px; height: 18px; margin-left: -2px; border-radius: 4px; background: #0ea5e9; }
  .val { position: absolute; left: 0; right: 0; top: 58%; text-align: center; font-size: 13px; font-weight: 700; color: #404040; }
</style>
</head>
<body>
  <div class="dial" id="dial">
    <div class="knob"><div class="ptr" id="ptr"></div><div class="val" id="val">中</div></div>
  </div>
<script>
  var opts = [['关', -90, 10, 50], ['低', -45, 20, 20], ['中', 0, 50, 6], ['高', 45, 80, 20], ['最大', 90, 90, 50]];
  var dial = document.getElementById('dial');
  var ptr = document.getElementById('ptr');
  var val = document.getElementById('val');
  opts.forEach(function (o) {
    var b = document.createElement('button');
    b.className = 'opt' + (o[0] === '中' ? ' on' : '');
    b.type = 'button';
    b.textContent = o[0];
    b.style.left = o[2] + '%';
    b.style.top = o[3] + '%';
    b.addEventListener('click', function () {
      dial.querySelectorAll('.opt').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ptr.style.transform = 'rotate(' + o[1] + 'deg)';
      val.textContent = o[0];
    });
    dial.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://movin.design/components/radios/dial/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tri-state-switch',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '三态开关',
    titleEn: 'Tri-State Switch',
    description: '关 / 自动 / 开三档切换，滑块移动时先拉伸 1.3 倍再回缩，到“开”档变墨绿。',
    demoComponent: TriStateSwitch,
    promptZh:
      '点击三档之一时，滑块在 350ms 内以 ease-out 滑向目标档位，途中 scaleX 拉伸到 1.3 再回缩到 1；档位色分别为灰 #a3a3a3、琥珀 #f59e0b、墨绿 #059669，文字在 150ms 内反白。',
    promptEn:
      'Clicking one of the three positions (Off/Auto/On) slides the thumb to it within 350ms with ease-out, stretching to scaleX(1.3) mid-travel and shrinking back to 1; the thumb colors are gray #a3a3a3, amber #f59e0b and verdigris #059669, and the label turns white within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .tri { position: relative; display: flex; background: #e5e5e5; border-radius: 999px; padding: 4px; }
  .thumb { position: absolute; top: 4px; bottom: 4px; width: 61px; left: 4px; border-radius: 999px; background: #f59e0b; transition: left 350ms ease-out, background 200ms, transform 350ms ease-out; }
  .tri button { position: relative; z-index: 1; width: 61px; height: 36px; border: 0; background: none; font-size: 13px; color: #737373; cursor: pointer; }
  .tri button.on { color: #fff; }
</style>
</head>
<body>
  <div class="tri" id="tri">
    <div class="thumb" id="thumb"></div>
    <button type="button" data-i="0" data-c="#a3a3a3">关</button>
    <button type="button" data-i="1" data-c="#f59e0b" class="on">自动</button>
    <button type="button" data-i="2" data-c="#059669">开</button>
  </div>
<script>
  var tri = document.getElementById('tri');
  var thumb = document.getElementById('thumb');
  tri.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      tri.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      thumb.style.left = (4 + Number(b.dataset.i) * 61) + 'px';
      thumb.style.background = b.dataset.c;
      thumb.style.transform = 'scaleX(1.3)';
      setTimeout(function () { thumb.style.transform = 'scaleX(1)'; }, 180);
    });
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rocker-switch',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '翘板开关',
    titleEn: 'Rocker Switch',
    description: '像墙面 I/O 翘板一样，整块面板绕横轴倾斜 14°，按下带弹簧咔哒感。',
    demoComponent: RockerSwitch,
    promptZh:
      '点击翘板时，面板绕横轴用 spring(stiffness:400, damping:20) 在约 300ms 内从 -14° 倾斜到 +14°，带轻微回弹；开启时面板由浅灰 #f5f5f5 变为绿色 #22c55e，I/O 标记随之反白，阴影加深 200ms。',
    promptEn:
      'On click, the rocker panel tilts around its horizontal axis from -14° to +14° via spring(stiffness:400, damping:20) in about 300ms with a slight bounce; when on, the panel shifts from light gray #f5f5f5 to green #22c55e, the I/O marks invert to white, and the shadow deepens over 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .base { width: 64px; height: 112px; background: #d4d4d4; border-radius: 16px; padding: 6px; box-shadow: inset 0 2px 6px rgba(0,0,0,.15); perspective: 400px; }
  .rocker { width: 100%; height: 100%; border: 0; border-radius: 12px; background: #f5f5f5; box-shadow: 0 4px 10px rgba(0,0,0,.2); cursor: pointer; transform: rotateX(-14deg); transition: transform 300ms cubic-bezier(.34,1.56,.64,1), background 200ms; position: relative; font-size: 11px; font-weight: 700; color: #a3a3a3; }
  .rocker.on { transform: rotateX(14deg); background: #22c55e; color: #fff; }
  .rocker .i { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); }
  .rocker .o { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); }
</style>
</head>
<body>
  <div class="base"><button class="rocker" id="rocker" type="button"><span class="i">I</span><span class="o">O</span></button></div>
<script>
  var r = document.getElementById('rocker');
  r.addEventListener('click', function () { r.classList.toggle('on'); });
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pull-cord-switch',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '拉绳开关',
    titleEn: 'Pull Cord Switch',
    description: '下拉绳索 26px 灯随之亮 / 灭，绳索 450ms 内弹簧回弹归位，像老式拉绳灯。',
    demoComponent: PullCordSwitch,
    promptZh:
      '点击拉绳手柄时，绳索先被拉下 26px 再用 ease-out 在 450ms 内回弹归位；灯泡在拉动瞬间切换亮灭，亮起时 300ms 内出现 #fcd34d 光晕（0 0 32px 10px），熄灭时光晕 300ms 淡出。',
    promptEn:
      'Clicking the cord handle pulls the cord down 26px, then it springs back within 450ms with ease-out; the bulb toggles at the moment of the pull, gaining a #fcd34d glow (0 0 32px 10px) over 300ms when lit and fading it out over 300ms when off.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .lamp { position: relative; width: 130px; height: 180px; }
  .bar { position: absolute; left: 50%; top: 0; width: 64px; height: 8px; margin-left: -32px; border-radius: 999px; background: #404040; }
  .bulb { position: absolute; left: 50%; top: 8px; width: 36px; height: 36px; margin-left: -18px; border-radius: 50%; background: #d4d4d4; transition: all 300ms; }
  .lamp.on .bulb { background: #fcd34d; box-shadow: 0 0 32px 10px rgba(252,211,77,.65); }
  .cord { position: absolute; right: 6px; top: 8px; display: flex; flex-direction: column; align-items: center; background: none; border: 0; padding: 0; cursor: pointer; }
  .cord .line { width: 2px; height: 64px; background: #737373; }
  .cord .grip { width: 12px; height: 16px; border-radius: 999px; background: #404040; }
  .cord.pulled { animation: pull 450ms ease-out; }
  @keyframes pull { 0% { transform: translateY(0); } 35% { transform: translateY(26px); } 100% { transform: translateY(0); } }
</style>
</head>
<body>
  <div class="lamp" id="lamp">
    <div class="bar"></div><div class="bulb"></div>
    <button class="cord" id="cord" type="button"><span class="line"></span><span class="grip"></span></button>
  </div>
<script>
  var lamp = document.getElementById('lamp');
  var cord = document.getElementById('cord');
  cord.addEventListener('click', function () {
    lamp.classList.toggle('on');
    cord.classList.remove('pulled');
    void cord.offsetWidth;
    cord.classList.add('pulled');
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toggle-latch-switch',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '安全盖锁扣开关',
    titleEn: 'Safety Cover Latch Switch',
    description: '红色安全盖先绕顶部翻开 105°，拨动杠杆后 280ms 内合盖，像防误触布防开关。',
    demoComponent: ToggleLatchSwitch,
    promptZh:
      '点击安全盖时，盖子绕顶部转轴用 ease-in-out 在 300ms 内翻开 105°；再点杠杆，杠杆用 spring(stiffness:500, damping:18) 在约 250ms 内从 -28° 摆到 +28°，随后盖子在 280ms 内合上；杠杆被盖住时不可点击。',
    promptEn:
      'Clicking the safety cover flips it open 105° around its top hinge with ease-in-out over 300ms; clicking the lever then swings it from -28° to +28° via spring(stiffness:500, damping:18) in about 250ms, after which the cover slams shut within 280ms; the lever cannot be clicked while covered.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 96px; height: 128px; background: #262626; border-radius: 12px; padding: 8px; position: relative; perspective: 500px; }
  .cover { position: absolute; left: 8px; right: 8px; top: 8px; height: 64px; border: 0; border-radius: 8px; background: rgba(239,68,68,.9); color: #fff; font-size: 11px; font-weight: 700; cursor: pointer; transform-origin: top; transition: transform 300ms ease-in-out; z-index: 2; }
  .box.open .cover { transform: rotateX(-105deg); }
  .lever { position: absolute; left: 8px; right: 8px; bottom: 8px; top: 76px; border: 0; border-radius: 8px; background: #e5e5e5; cursor: pointer; font-size: 11px; color: #525252; }
  .lever:disabled { opacity: .6; cursor: not-allowed; }
  .stick { display: block; width: 12px; height: 40px; margin: 2px auto; border-radius: 999px; background: #404040; transform: rotate(-28deg); transition: transform 250ms cubic-bezier(.34,1.56,.64,1); }
  .lever.armed .stick { transform: rotate(28deg); }
</style>
</head>
<body>
  <div class="box" id="box">
    <button class="cover" id="cover" type="button">安全盖</button>
    <button class="lever" id="lever" type="button" disabled><span class="stick"></span><span id="lbl">未布防</span></button>
  </div>
<script>
  var box = document.getElementById('box');
  var cover = document.getElementById('cover');
  var lever = document.getElementById('lever');
  var lbl = document.getElementById('lbl');
  cover.addEventListener('click', function () {
    var open = box.classList.toggle('open');
    lever.disabled = !open;
  });
  lever.addEventListener('click', function () {
    var armed = lever.classList.toggle('armed');
    lbl.textContent = armed ? '已布防' : '未布防';
    setTimeout(function () { box.classList.remove('open'); lever.disabled = true; }, 280);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'wheel-picker',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '滚轮选择器',
    titleEn: 'Wheel Picker',
    description: 'iOS 风格滚轮，滚动靠浏览器惯性，松手后 scroll-snap 吸附到整行，居中行放大加粗。',
    demoComponent: WheelPicker,
    promptZh:
      '上下滚动滚轮时，行随手指惯性滑动，松手后 scroll-snap 在 200ms 内吸附到最近整行；居中行在 200ms 内放大到 1 倍加粗、颜色变 #171717，上下行缩小到 0.9 倍变灰 #a3a3a3；中心有一条 1px 的 #38bdf8 选中框。',
    promptEn:
      'Scrolling the wheel moves rows with native momentum; on release, scroll-snap settles on the nearest row within 200ms; the centered row scales to 1, turns bold and #171717 within 200ms while rows above and below shrink to 0.9 and fade to #a3a3a3; a 1px #38bdf8 frame marks the center.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wheel { position: relative; width: 96px; height: 128px; overflow: hidden; background: #f5f5f5; border: 1px solid #e5e5e5; border-radius: 12px; }
  .frame { position: absolute; left: 0; right: 0; top: 50%; height: 32px; margin-top: -16px; border-top: 1px solid #38bdf8; border-bottom: 1px solid #38bdf8; background: rgba(56,189,248,.08); pointer-events: none; }
  .list { height: 100%; overflow-y: auto; scroll-snap-type: y mandatory; scrollbar-width: none; }
  .list::-webkit-scrollbar { display: none; }
  .row { height: 32px; display: grid; place-items: center; scroll-snap-align: center; font-size: 14px; color: #a3a3a3; transform: scale(.9); transition: all 200ms; }
  .row.on { color: #171717; font-weight: 700; transform: scale(1); }
  .pad { height: 48px; }
</style>
</head>
<body>
  <div class="wheel"><div class="frame"></div><div class="list" id="list"><div class="pad"></div></div></div>
  <p style="text-align:center;font-size:13px;color:#737373" id="out">选中 6</p>
<script>
  var list = document.getElementById('list');
  var out = document.getElementById('out');
  var rows = [];
  for (var i = 1; i <= 12; i++) {
    var d = document.createElement('div');
    d.className = 'row';
    d.textContent = i;
    list.appendChild(d);
    rows.push(d);
  }
  var pad = document.createElement('div');
  pad.className = 'pad';
  list.appendChild(pad);
  list.scrollTop = 5 * 32;
  function mark() {
    var idx = Math.round(list.scrollTop / 32);
    rows.forEach(function (r, j) { r.classList.toggle('on', j === idx); });
    out.textContent = '选中 ' + rows[idx].textContent;
  }
  list.addEventListener('scroll', mark);
  mark();
</script>
</body>
</html>`,
    sourceUrl: 'https://charcoalui.com/docs/components',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'jelly-radio',
    componentCategory: '开关与选择器',
    interactionType: '物理回弹/惯性',
    titleZh: '果冻单选组',
    titleEn: 'Jelly Radio Group',
    description: '选中项像果冻一样先膨胀到 1.18 倍再回缩 0.94，450ms 内抖回原形。',
    demoComponent: JellyRadio,
    promptZh:
      '点击任一选项时，选中项用 ease-out 在 450ms 内按 scale 1 → 1.18 → 0.94 → 1 的关键帧抖动，像果冻一样膨胀回缩；同时背景在 200ms 内变为紫色 #8b5cf6、文字反白，未选中项保持灰色。',
    promptEn:
      'Clicking an option makes the selected chip wobble through scale keyframes 1 → 1.18 → 0.94 → 1 with ease-out over 450ms like jelly; its background turns violet #8b5cf6 and its text white within 200ms, while unselected chips stay gray.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .group { display: flex; gap: 8px; }
  .chip { border: 0; border-radius: 999px; padding: 8px 16px; font-size: 14px; background: #f5f5f5; color: #525252; cursor: pointer; transition: background 200ms, color 200ms; }
  .chip.on { background: #8b5cf6; color: #fff; box-shadow: 0 4px 12px rgba(139,92,246,.35); animation: jelly 450ms ease-out; }
  @keyframes jelly { 0% { transform: scale(1); } 35% { transform: scale(1.18); } 65% { transform: scale(.94); } 100% { transform: scale(1); } }
</style>
</head>
<body>
  <div class="group" id="group">
    <button class="chip" type="button">小</button>
    <button class="chip on" type="button">中</button>
    <button class="chip" type="button">大</button>
    <button class="chip" type="button">超大</button>
  </div>
<script>
  var g = document.getElementById('group');
  g.querySelectorAll('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      g.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
    });
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://charcoalui.com/docs/components',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rubber-segmented',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '橡皮筋分段选择器',
    titleEn: 'Rubber Segmented Control',
    description: '深色滑块像橡皮筋一样，前缘先拉伸到新分段，后缘 350ms 内弹簧跟上缩回。',
    demoComponent: RubberSegmented,
    promptZh:
      '点击新分段时，深色滑块在 350ms 内以 ease-out 滑过去，途中 scaleX 先拉伸到 1.35 再回缩到 1，像橡皮筋前缘先到、后缘跟上；选中文字在 150ms 内由 #525252 变白，未选中保持灰色。',
    promptEn:
      'Clicking a new segment slides the dark thumb across within 350ms with ease-out, stretching to scaleX(1.35) mid-travel and shrinking back to 1 like a rubber band whose leading edge arrives first; the selected label turns white within 150ms while others stay #525252.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .seg { position: relative; display: flex; width: 192px; background: #e5e5e5; border-radius: 999px; padding: 4px; }
  .thumb { position: absolute; top: 4px; bottom: 4px; left: 4px; width: 61px; border-radius: 999px; background: #171717; transition: left 350ms ease-out, transform 350ms ease-out; }
  .seg button { position: relative; z-index: 1; flex: 1; height: 36px; border: 0; background: none; font-size: 14px; color: #525252; cursor: pointer; transition: color 150ms; }
  .seg button.on { color: #fff; }
</style>
</head>
<body>
  <div class="seg" id="seg">
    <div class="thumb" id="thumb"></div>
    <button type="button" class="on">日</button>
    <button type="button">周</button>
    <button type="button">月</button>
  </div>
<script>
  var seg = document.getElementById('seg');
  var thumb = document.getElementById('thumb');
  seg.querySelectorAll('button').forEach(function (b, i) {
    b.addEventListener('click', function () {
      seg.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      thumb.style.left = (4 + i * 61) + 'px';
      thumb.style.transform = 'scaleX(1.35)';
      setTimeout(function () { thumb.style.transform = 'scaleX(1)'; }, 180);
    });
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://charcoalui.com/docs/components',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'squish-switch',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '挤压开关',
    titleEn: 'Squish Switch',
    description: '滑块随行进速度拉伸，行进中 scaleX 到 1.35、scaleY 压到 0.8，到终点挤压回弹。',
    demoComponent: SquishSwitch,
    promptZh:
      '点击开关时，白色滑块在 320ms 内以 ease-out 滑动 28px，途中 scaleX 拉伸到 1.35、scaleY 压扁到 0.8，到达终点再挤压回弹成圆形；轨道色在 200ms 内由 #d4d4d4 变为 #0ea5e9。',
    promptEn:
      'On click, the white thumb slides 28px within 320ms with ease-out, stretching to scaleX(1.35) and squashing to scaleY(0.8) mid-travel, then squishing back into a circle at the end; the track shifts from #d4d4d4 to #0ea5e9 within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .sw { width: 64px; height: 36px; border: 0; border-radius: 999px; background: #d4d4d4; padding: 4px; cursor: pointer; transition: background 200ms; }
  .sw.on { background: #0ea5e9; }
  .knob { display: block; width: 28px; height: 28px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); transition: transform 320ms ease-out; }
  .sw.on .knob { transform: translateX(28px); animation: squish 320ms ease-out; }
  @keyframes squish { 0% { transform: translateX(0) scaleX(1) scaleY(1); } 50% { transform: translateX(14px) scaleX(1.35) scaleY(.8); } 100% { transform: translateX(28px) scaleX(1) scaleY(1); } }
</style>
</head>
<body>
  <button class="sw" id="sw" type="button"><span class="knob"></span></button>
<script>
  var sw = document.getElementById('sw');
  sw.addEventListener('click', function () { sw.classList.toggle('on'); });
</script>
</body>
</html>`,
    sourceUrl: 'https://charcoalui.com/docs/components',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bell-toggle',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '铃铛提醒开关',
    titleEn: 'Bell Reminder Toggle',
    description: '按下时铃铛左右摇摆 600ms，标签淡入淡出，胶囊随文字宽度伸缩。',
    demoComponent: BellToggle,
    promptZh:
      '点击开关时，铃铛图标按 rotate 0° → -18° → 14° → -8° → 4° → 0° 的关键帧摇摆 600ms（ease-in-out）；标签在 200ms 内淡入淡出切换“提醒已开/提醒已关”，胶囊宽度随文字在 300ms 内伸缩，开启时铃铛变琥珀色 #f59e0b。',
    promptEn:
      'On click, the bell icon swings through rotate keyframes 0° → -18° → 14° → -8° → 4° → 0° over 600ms (ease-in-out); the label crossfades between "Reminders on/off" within 200ms, the pill stretches with the text over 300ms, and the bell turns amber #f59e0b when on.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .bell { display: flex; align-items: center; gap: 8px; border: 0; border-radius: 999px; padding: 8px 12px 8px 14px; background: #f5f5f5; font-size: 13px; color: #404040; cursor: pointer; transition: background 300ms, padding 300ms; }
  .bell.on { background: #fef3c7; padding-right: 16px; }
  .bell .ic { display: inline-block; font-size: 18px; color: #737373; }
  .bell.on .ic { color: #f59e0b; animation: ring 600ms ease-in-out; }
  @keyframes ring { 0% { transform: rotate(0); } 20% { transform: rotate(-18deg); } 40% { transform: rotate(14deg); } 60% { transform: rotate(-8deg); } 80% { transform: rotate(4deg); } 100% { transform: rotate(0); } }
</style>
</head>
<body>
  <button class="bell" id="bell" type="button"><span class="ic">🔔</span><span id="lbl">提醒已关</span></button>
<script>
  var bell = document.getElementById('bell');
  var lbl = document.getElementById('lbl');
  bell.addEventListener('click', function () {
    var on = bell.classList.toggle('on');
    lbl.textContent = on ? '提醒已开' : '提醒已关';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://charcoalui.com/docs/components',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'check-icon-pill-toggle',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '勾选图标胶囊开关',
    titleEn: 'Check Icon Pill Toggle',
    description: '开启后滑块内的对勾用 stroke-dashoffset 在 300ms 内一笔描绘出来。',
    demoComponent: CheckIconPillToggle,
    promptZh:
      '点击开关时，白色滑块在 300ms 内滑动 44px，轨道色由灰 #d4d4d4 变为蓝 #1175c7；滑块到位后延迟 100ms，对勾用 stroke-dashoffset 从 24 到 0 在 300ms 内一笔描绘出来；关闭时对勾 200ms 内擦除。',
    promptEn:
      'On click, the white thumb slides 44px within 300ms and the track shifts from gray #d4d4d4 to blue #1175c7; 100ms after the thumb lands, a check mark draws itself via stroke-dashoffset from 24 to 0 over 300ms; turning off erases the check within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .sw { position: relative; width: 80px; height: 36px; border: 0; border-radius: 999px; background: #d4d4d4; cursor: pointer; transition: background 300ms; }
  .sw.on { background: #1175c7; }
  .knob { position: absolute; left: 4px; top: 4px; width: 28px; height: 28px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); display: grid; place-items: center; transition: transform 300ms; }
  .sw.on .knob { transform: translateX(44px); }
  .knob path { stroke-dasharray: 24; stroke-dashoffset: 24; transition: stroke-dashoffset 300ms ease 100ms; }
  .sw.on .knob path { stroke-dashoffset: 0; }
</style>
</head>
<body>
  <button class="sw" id="sw" type="button"><span class="knob"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1175c7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"></path></svg></span></button>
<script>
  var sw = document.getElementById('sw');
  sw.addEventListener('click', function () { sw.classList.toggle('on'); });
</script>
</body>
</html>`,
    sourceUrl: 'https://palatekit.com/en/motion/check-icon-pill-toggle',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slide-throw-lever',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动拉杆开关',
    titleEn: 'Slide Throw Lever',
    description: '橙色拉杆可沿轨道左右拖动 72px，松手后 spring 弹回原位，像投掷拉杆。',
    demoComponent: SlideThrowLever,
    promptZh:
      '按住拉杆左右拖动，拉杆实时跟随指针，行程限制在 ±72px；松手后用 spring(stiffness:400, damping:16) 在约 400ms 内弹回中心，带轻微超调；轨道为灰色凹槽，拉杆为橙色 #f97316 圆形，带抓取手形光标。',
    promptEn:
      'Dragging the lever moves it with the pointer in real time, clamped to ±72px of travel; on release it springs back to center via spring(stiffness:400, damping:16) in about 400ms with slight overshoot; the track is a gray recessed slot and the lever is an orange #f97316 disc with a grab cursor.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .track { position: relative; width: 224px; height: 48px; border-radius: 999px; background: #e5e5e5; box-shadow: inset 0 2px 5px rgba(0,0,0,.12); touch-action: none; }
  .slot { position: absolute; left: 16px; right: 16px; top: 50%; height: 4px; margin-top: -2px; border-radius: 4px; background: #d4d4d4; }
  .lever { position: absolute; left: 50%; top: 50%; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; background: #f97316; box-shadow: 0 4px 10px rgba(249,115,22,.45); cursor: grab; transition: transform 400ms cubic-bezier(.34,1.56,.64,1); }
  .lever:active { cursor: grabbing; }
</style>
</head>
<body>
  <div class="track" id="track"><div class="slot"></div><div class="lever" id="lever"></div></div>
<script>
  var track = document.getElementById('track');
  var lever = document.getElementById('lever');
  var startX = 0, startVal = 0, dragging = false;
  track.addEventListener('pointerdown', function (e) {
    dragging = true;
    startX = e.clientX;
    startVal = parseFloat(lever.dataset.x || '0');
    lever.style.transition = 'none';
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var x = Math.max(-72, Math.min(72, startVal + e.clientX - startX));
    lever.dataset.x = x;
    lever.style.transform = 'translateX(' + x + 'px)';
  });
  function release() {
    dragging = false;
    lever.dataset.x = '0';
    lever.style.transition = '';
    lever.style.transform = 'translateX(0)';
  }
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'master-switch-cascade',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '主开关级联',
    titleEn: 'Master Switch Cascade',
    description: '主开关翻动后三个子开关以 80ms 间隔依次跟随，子开关不一致时主开关半选。',
    demoComponent: MasterSwitchCascade,
    promptZh:
      '点击主开关时，三个子开关以 80ms 间隔依次翻到同一状态，每个子开关滑块在 200ms 内滑动 20px；当子开关状态不一致时，主开关显示琥珀色 #f59e0b 半选态，滑块停在中间 10px 处。',
    promptEn:
      'Flipping the master switch cascades to the three child switches at 80ms intervals, each child thumb sliding 20px within 200ms; when children disagree, the master shows an amber #f59e0b mixed state with its thumb parked halfway at 10px.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .panel { width: 192px; background: #f5f5f5; border: 1px solid #e5e5e5; border-radius: 16px; padding: 12px; }
  .row { display: flex; align-items: center; justify-content: space-between; padding: 8px 0; font-size: 13px; color: #404040; }
  .row + .row { border-top: 1px solid #e5e5e5; }
  .sw { width: 44px; height: 24px; border: 0; border-radius: 999px; background: #d4d4d4; padding: 2px; cursor: pointer; transition: background 200ms; }
  .sw .k { display: block; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: transform 200ms; }
  .sw.on { background: #22c55e; }
  .sw.on .k { transform: translateX(20px); }
  .sw.mixed { background: #f59e0b; }
  .sw.mixed .k { transform: translateX(10px); }
</style>
</head>
<body>
  <div class="panel" id="panel">
    <div class="row"><span>全部灯光</span><button class="sw" id="master" type="button"><span class="k"></span></button></div>
    <div class="row"><span>客厅灯</span><button class="sw kid" type="button"><span class="k"></span></button></div>
    <div class="row"><span>卧室灯</span><button class="sw kid" type="button"><span class="k"></span></button></div>
    <div class="row"><span>走廊灯</span><button class="sw kid" type="button"><span class="k"></span></button></div>
  </div>
<script>
  var master = document.getElementById('master');
  var kids = Array.prototype.slice.call(document.querySelectorAll('.kid'));
  function syncMaster() {
    var on = kids.filter(function (k) { return k.classList.contains('on'); }).length;
    master.classList.toggle('on', on === 3);
    master.classList.toggle('mixed', on > 0 && on < 3);
  }
  master.addEventListener('click', function () {
    var target = !master.classList.contains('on');
    kids.forEach(function (k, i) {
      setTimeout(function () { k.classList.toggle('on', target); syncMaster(); }, i * 80);
    });
  });
  kids.forEach(function (k) { k.addEventListener('click', function () { k.classList.toggle('on'); syncMaster(); }); });
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'abacus-bead-segments',
    componentCategory: '开关与选择器',
    interactionType: '物理回弹/惯性',
    titleZh: '算盘珠分段选择器',
    titleEn: 'Abacus Bead Segmented Selector',
    description: '陶土珠沿横杆滑动到选中档位，spring 带来约 8px 超调回摆，像算盘珠。',
    demoComponent: AbacusBeadSegments,
    promptZh:
      '点击档位（低/中/高）时，陶土珠沿横杆用 spring(stiffness:380, damping:13) 在约 400ms 内滑到目标位置，终点带约 8px 超调回摆；选中档位标签在 150ms 内变为深琥珀色 #b45309 加粗，珠子带 #fde68a 光环。',
    promptEn:
      'Clicking a setting (Low/Mid/High) slides the clay bead along its rod via spring(stiffness:380, damping:13) in about 400ms, overshooting the target by roughly 8px before settling; the selected label turns bold dark amber #b45309 within 150ms and the bead carries a #fde68a halo.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .aba { position: relative; width: 224px; height: 64px; }
  .rod { position: absolute; left: 8px; right: 8px; top: 50%; height: 6px; margin-top: -3px; border-radius: 999px; background: rgba(180,83,9,.7); }
  .bead { position: absolute; left: 8px; top: 12px; width: 40px; height: 40px; border-radius: 50%; background: #f59e0b; box-shadow: 0 0 0 4px #fde68a, 0 4px 10px rgba(0,0,0,.2); cursor: pointer; transition: transform 400ms cubic-bezier(.34,1.56,.64,1); }
  .lbl { position: absolute; bottom: 0; width: 40px; border: 0; background: none; font-size: 12px; color: #a3a3a3; cursor: pointer; transition: color 150ms; }
  .lbl.on { color: #b45309; font-weight: 700; }
</style>
</head>
<body>
  <div class="aba" id="aba">
    <div class="rod"></div><div class="bead" id="bead"></div>
  </div>
<script>
  var aba = document.getElementById('aba');
  var bead = document.getElementById('bead');
  ['低', '中', '高'].forEach(function (t, i) {
    var b = document.createElement('button');
    b.className = 'lbl' + (i === 1 ? ' on' : '');
    b.type = 'button';
    b.textContent = t;
    b.style.left = (8 + i * 84) + 'px';
    b.addEventListener('click', function () {
      aba.querySelectorAll('.lbl').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      bead.style.transform = 'translateX(' + (i * 84) + 'px)';
    });
    aba.appendChild(b);
  });
  bead.style.transform = 'translateX(84px)';
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flap-board-select',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '翻牌选择器',
    titleEn: 'Flap Board Selector',
    description: '展开时选项像机场出发牌的翻牌一样逐张向下翻出，每张间隔 60ms。',
    demoComponent: FlapBoardSelect,
    promptZh:
      '点击当前选项展开时，三张选项牌绕顶部转轴用 rotateX(-90°) → 0° 在 250ms 内逐张翻下，每张延迟 60ms（ease-out）；点击选项后选中并收起，收起时反向翻上，延迟为 0。',
    promptEn:
      'Clicking the current option flips three option flaps down one by one around their top hinge, rotating from rotateX(-90°) to 0° over 250ms with a 60ms stagger (ease-out); picking an option selects it and folds the flaps back up with no delay.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .board { width: 176px; perspective: 500px; }
  .cur { width: 100%; border: 0; border-radius: 8px; background: #171717; color: #fff; font-size: 14px; padding: 10px 16px; cursor: pointer; text-align: left; }
  .flaps { margin-top: 4px; overflow: hidden; border-radius: 8px; }
  .flap { display: block; width: 100%; border: 0; background: #404040; color: #fff; font-size: 14px; text-align: left; padding: 0 16px; height: 0; opacity: 0; transform: rotateX(-90deg); transform-origin: top; transition: transform 250ms ease-out, height 250ms ease-out, opacity 200ms; cursor: pointer; overflow: hidden; }
  .flap:hover { background: #525252; }
  .board.open .flap { height: 36px; opacity: 1; transform: rotateX(0); }
  .board.open .flap:nth-child(2) { transition-delay: 60ms; }
  .board.open .flap:nth-child(3) { transition-delay: 120ms; }
</style>
</head>
<body>
  <div class="board" id="board">
    <button class="cur" id="cur" type="button">经济舱 ▼</button>
    <div class="flaps">
      <button class="flap" type="button">经济舱</button>
      <button class="flap" type="button">商务舱</button>
      <button class="flap" type="button">头等舱</button>
    </div>
  </div>
<script>
  var board = document.getElementById('board');
  var cur = document.getElementById('cur');
  cur.addEventListener('click', function () {
    var open = board.classList.toggle('open');
    cur.textContent = cur.textContent.replace(/[▼▲]/, open ? '▲' : '▼');
  });
  board.querySelectorAll('.flap').forEach(function (f) {
    f.addEventListener('click', function () {
      cur.textContent = f.textContent + ' ▼';
      board.classList.remove('open');
    });
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'add-morph-stepper',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '添加变形步进器',
    titleEn: 'Add Morph Stepper',
    description: '圆形“添加”按钮点击后 200ms 内变形为 − 数量 + 步进器，数字滚动切换。',
    demoComponent: AddMorphStepper,
    promptZh:
      '点击“添加”按钮时，它在 200ms 内以 scale 0.8 → 1 淡入变形为 − 数量 + 步进器；每次增减，数字从下方 12px 处以 180ms 滑入，减到 0 时步进器在 200ms 内缩回“添加”按钮。',
    promptEn:
      'Clicking the "Add" button morphs it into a − quantity + stepper over 200ms, fading in from scale 0.8 to 1; each increment or decrement slides the digit in from 12px below within 180ms, and dropping back to 0 shrinks the stepper into the "Add" button within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .add { border: 0; border-radius: 999px; background: #0ea5e9; color: #fff; font-size: 14px; padding: 8px 20px; cursor: pointer; }
  .step { display: none; align-items: center; gap: 4px; background: #f5f5f5; border: 1px solid #e5e5e5; border-radius: 999px; padding: 4px; animation: pop 200ms ease-out; }
  .step.show { display: flex; }
  @keyframes pop { from { transform: scale(.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .step button { width: 32px; height: 32px; border: 0; border-radius: 50%; background: #fff; font-size: 16px; font-weight: 700; color: #404040; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,.15); }
  .step button.plus { background: #0ea5e9; color: #fff; }
  .num { width: 32px; text-align: center; font-size: 14px; font-weight: 700; overflow: hidden; }
  .num span { display: block; animation: roll 180ms ease-out; }
  @keyframes roll { from { transform: translateY(12px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
</style>
</head>
<body>
  <button class="add" id="add" type="button">＋ 添加</button>
  <div class="step" id="step">
    <button type="button" id="minus">−</button>
    <span class="num"><span id="num">1</span></span>
    <button type="button" id="plus" class="plus">＋</button>
  </div>
<script>
  var add = document.getElementById('add');
  var step = document.getElementById('step');
  var num = document.getElementById('num');
  var count = 0;
  function render() {
    num.textContent = count;
    var s = num.cloneNode(true);
    num.parentNode.replaceChild(s, num);
    num = s;
    add.style.display = count === 0 ? '' : 'none';
    step.classList.toggle('show', count > 0);
  }
  add.addEventListener('click', function () { count = 1; render(); });
  document.getElementById('plus').addEventListener('click', function () { count++; render(); });
  document.getElementById('minus').addEventListener('click', function () { count = Math.max(0, count - 1); render(); });
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'glass-key-bank',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '玻璃按键选择组',
    titleEn: 'Glass Key Bank',
    description: '四个磨砂玻璃按键纵向排列，点击后选中键 300ms 内亮起，指示灯同步变绿。',
    demoComponent: GlassKeyBank,
    promptZh:
      '点击任一玻璃按键时，选中键在 300ms 内由半透明 bg-white/30 变为 bg-white/80 并出现阴影，键帽由灰变天蓝 #0ea5e9，右侧指示灯在 300ms 内由 #d4d4d4 变为绿色 #22c55e；未选中键保持半透明。',
    promptEn:
      'Clicking a glass key brightens it from translucent bg-white/30 to bg-white/80 with a shadow over 300ms, its cap turns sky blue #0ea5e9, and the indicator dot on the right shifts from #d4d4d4 to green #22c55e within 300ms; unselected keys stay translucent.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: linear-gradient(180deg, #bae6fd, #c7d2fe); font-family: system-ui; }
  .bank { display: flex; flex-direction: column; gap: 6px; background: rgba(255,255,255,.25); border-radius: 16px; padding: 8px; backdrop-filter: blur(8px); }
  .key { display: flex; align-items: center; gap: 12px; width: 144px; border: 0; border-radius: 12px; padding: 8px 12px; background: rgba(255,255,255,.3); cursor: pointer; text-align: left; transition: all 300ms; font-size: 12px; color: #404040; }
  .key:hover { background: rgba(255,255,255,.5); }
  .key.on { background: rgba(255,255,255,.8); box-shadow: 0 4px 12px rgba(0,0,0,.12); }
  .cap { width: 28px; height: 28px; border-radius: 8px; background: rgba(255,255,255,.7); display: grid; place-items: center; font-weight: 700; color: #525252; transition: all 300ms; }
  .key.on .cap { background: #0ea5e9; color: #fff; }
  .dot { margin-left: auto; width: 8px; height: 8px; border-radius: 50%; background: #d4d4d4; transition: background 300ms; }
  .key.on .dot { background: #22c55e; }
</style>
</head>
<body>
  <div class="bank" id="bank"></div>
<script>
  var keys = [['A', '自动模式'], ['B', '节能模式'], ['C', '性能模式'], ['D', '静音模式']];
  var bank = document.getElementById('bank');
  keys.forEach(function (k, i) {
    var b = document.createElement('button');
    b.className = 'key' + (i === 1 ? ' on' : '');
    b.type = 'button';
    b.innerHTML = '<span class="cap">' + k[0] + '</span><span>' + k[1] + '</span><span class="dot"></span>';
    b.addEventListener('click', function () {
      bank.querySelectorAll('.key').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
    });
    bank.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://www.cssscript.com/demo/ambient-css-physics-lighting-system/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rotary-volume-knob',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '音量旋钮',
    titleEn: 'Rotary Volume Knob',
    description: '上下拖动旋钮旋转 −135° 到 +135°，270° 弧线环随之填充，数值 0–100。',
    demoComponent: RotaryVolumeKnob,
    promptZh:
      '上下拖动旋钮时，每 2px 拖动对应 1 格音量，旋钮在 −135° 到 +135° 间旋转，270° 弧线环用 stroke-dashoffset 在 120ms 内线性跟随填充，数值 0–100 实时显示在旋钮中心；松手无回弹，停在当前值。',
    promptEn:
      'Dragging the knob vertically changes volume by 1 step per 2px, rotating it from -135° to +135° while a 270° arc ring fills via stroke-dashoffset following linearly within 120ms; the value 0–100 shows live in the knob center, and it stays where released with no spring-back.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .knob { position: relative; width: 112px; height: 112px; cursor: ns-resize; touch-action: none; user-select: none; }
  .knob svg { position: absolute; inset: 0; }
  .ring { fill: none; stroke: #0ea5e9; stroke-width: 6; stroke-linecap: round; stroke-dasharray: 276; transition: stroke-dashoffset 120ms linear; }
  .body { position: absolute; inset: 18px; border-radius: 50%; background: #262626; box-shadow: 0 4px 12px rgba(0,0,0,.3); }
  .body::before { content: ''; position: absolute; left: 50%; top: 8px; width: 4px; height: 16px; margin-left: -2px; border-radius: 4px; background: #fff; }
  .val { position: absolute; inset: 0; display: grid; place-items: center; padding-top: 16px; color: #fff; font-size: 14px; font-weight: 700; pointer-events: none; }
</style>
</head>
<body>
  <div class="knob" id="knob">
    <svg viewBox="0 0 112 112"><circle cx="56" cy="56" r="44" fill="none" stroke="#e5e5e5" stroke-width="6" stroke-linecap="round" stroke-dasharray="276" stroke-dashoffset="69" transform="rotate(135 56 56)"></circle><circle class="ring" id="ring" cx="56" cy="56" r="44" transform="rotate(135 56 56)"></circle></svg>
    <div class="body" id="body"></div><div class="val" id="val">62</div>
  </div>
<script>
  var knob = document.getElementById('knob');
  var ring = document.getElementById('ring');
  var body = document.getElementById('body');
  var val = document.getElementById('val');
  var value = 62, startY = 0, startV = 0, dragging = false;
  function render() {
    ring.style.strokeDashoffset = 276 * (1 - value / 100 * 0.75);
    body.style.transform = 'rotate(' + (-135 + value / 100 * 270) + 'deg)';
    val.textContent = value;
  }
  knob.addEventListener('pointerdown', function (e) {
    dragging = true; startY = e.clientY; startV = value;
    knob.setPointerCapture(e.pointerId);
  });
  knob.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    value = Math.max(0, Math.min(100, Math.round(startV + (startY - e.clientY) / 2)));
    render();
  });
  knob.addEventListener('pointerup', function () { dragging = false; });
  render();
</script>
</body>
</html>`,
    sourceUrl: 'https://www.cssscript.com/touch-enabled-knob-input-javascript-knob-input/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bristle-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '刷毛滑块',
    titleEn: 'Bristle Slider',
    description: '拖动金色旋钮时，附近的青色刷毛被推开弯曲最多 22° 并染成金色，离开后弹回。',
    demoComponent: BristleSlider,
    promptZh:
      '拖动旋钮时，25 根刷毛按与旋钮的距离弯曲：28px 内弯曲最多 22°，超过则直立，弯曲超过 40% 的刷毛在 150ms 内由青色 #0d9488 染成金色 #d97706；旋钮离开后刷毛 150ms 内弹回直立，填充条与旋钮实时跟随指针。',
    promptEn:
      'Dragging the knob bends 25 bristles by proximity: up to 22° within 28px, upright beyond that, and bristles bent past 40% shift from teal #0d9488 to gold #d97706 within 150ms; they spring upright within 150ms after the knob passes, while the fill bar and knob follow the pointer in real time.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { width: 240px; }
  .field { display: flex; align-items: flex-end; justify-content: space-between; height: 40px; }
  .br { width: 2px; height: 28px; border-radius: 2px; background: #0d9488; transform-origin: bottom; transition: transform 150ms, background 150ms; }
  .track { position: relative; height: 6px; margin-top: 4px; border-radius: 999px; background: #e5e5e5; cursor: pointer; }
  .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 50%; border-radius: 999px; background: #0d9488; }
  .knob { position: absolute; top: 50%; left: 50%; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; background: #d97706; box-shadow: 0 0 0 2px #fff, 0 2px 6px rgba(0,0,0,.25); }
</style>
</head>
<body>
  <div class="wrap">
    <div class="field" id="field"></div>
    <div class="track" id="track"><div class="fill" id="fill"></div><div class="knob" id="knob"></div></div>
  </div>
<script>
  var field = document.getElementById('field');
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var brs = [];
  for (var i = 0; i < 25; i++) {
    var b = document.createElement('span');
    b.className = 'br';
    field.appendChild(b);
    brs.push(b);
  }
  var value = 50, dragging = false;
  function setVal(clientX) {
    var r = track.getBoundingClientRect();
    value = Math.max(0, Math.min(100, Math.round((clientX - r.left) / r.width * 100)));
    fill.style.width = value + '%';
    knob.style.left = value + '%';
    brs.forEach(function (b, i) {
      var pos = i / 24 * 100;
      var bend = Math.max(0, 1 - Math.abs(pos - value) / 28);
      var dir = pos < value ? 1 : -1;
      b.style.transform = 'rotate(' + (dir * bend * 22) + 'deg)';
      b.style.background = bend > 0.4 ? '#d97706' : '#0d9488';
    });
  }
  track.addEventListener('pointerdown', function (e) { dragging = true; track.setPointerCapture(e.pointerId); setVal(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (dragging) setVal(e.clientX); });
  track.addEventListener('pointerup', function () { dragging = false; });
  setVal(track.getBoundingClientRect().left + track.getBoundingClientRect().width / 2);
</script>
</body>
</html>`,
    sourceUrl: 'https://forevercomponents.com/components/inputs-switches/',
    addedAt: '2026-12-08',
    source: 'official',
  },
];
