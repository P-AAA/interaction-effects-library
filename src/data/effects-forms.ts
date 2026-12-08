import AddressPicker from '../demos/forms/AddressPicker';
import AgreementCheckbox from '../demos/forms/AgreementCheckbox';
import AmountInput from '../demos/forms/AmountInput';
import AutocompleteInput from '../demos/forms/AutocompleteInput';
import AutosaveInput from '../demos/forms/AutosaveInput';
import CharCountInput from '../demos/forms/CharCountInput';
import CheckboxGroup from '../demos/forms/CheckboxGroup';
import ClearableInput from '../demos/forms/ClearableInput';
import ColorSwatchInput from '../demos/forms/ColorSwatchInput';
import ConditionalFormSection from '../demos/forms/ConditionalFormSection';
import CreditCardInput from '../demos/forms/CreditCardInput';
import DatePickerPopover from '../demos/forms/DatePickerPopover';
import DateRangePicker from '../demos/forms/DateRangePicker';
import DragNumberInput from '../demos/forms/DragNumberInput';
import DualRangeSlider from '../demos/forms/DualRangeSlider';
import ElasticStepperInput from '../demos/forms/ElasticStepperInput';
import EmailSuffixSuggest from '../demos/forms/EmailSuffixSuggest';
import EmojiPickerInput from '../demos/forms/EmojiPickerInput';
import FileUploadCard from '../demos/forms/FileUploadCard';
import FloatingLabelInput from '../demos/forms/FloatingLabelInput';
import FormFillProgress from '../demos/forms/FormFillProgress';
import FormValidation from '../demos/forms/FormValidation';
import GlowBorderInput from '../demos/forms/GlowBorderInput';
import ImageUploadPreview from '../demos/forms/ImageUploadPreview';
import InertiaNumber from '../demos/forms/InertiaNumber';
import InlineEditInput from '../demos/forms/InlineEditInput';
import InputDissolve from '../demos/forms/InputDissolve';
import InputShakeError from '../demos/forms/InputShakeError';
import MarkedSlider from '../demos/forms/MarkedSlider';
import MaskedInput from '../demos/forms/MaskedInput';
import MentionInput from '../demos/forms/MentionInput';
import MonthPicker from '../demos/forms/MonthPicker';
import MultiFileUpload from '../demos/forms/MultiFileUpload';
import MultiSelectTags from '../demos/forms/MultiSelectTags';
import MultiStepForm from '../demos/forms/MultiStepForm';
import NumberKeypad from '../demos/forms/NumberKeypad';
import OtpInput from '../demos/forms/OtpInput';
import OutlinedNotchInput from '../demos/forms/OutlinedNotchInput';
import PasswordStrength from '../demos/forms/PasswordStrength';
import PasswordVisibility from '../demos/forms/PasswordVisibility';
import PhoneInput from '../demos/forms/PhoneInput';
import PrefixSuffixInput from '../demos/forms/PrefixSuffixInput';
import PricingSliderInput from '../demos/forms/PricingSliderInput';
import QuantityStepper from '../demos/forms/QuantityStepper';
import RadioGroup from '../demos/forms/RadioGroup';
import RatingStarsInput from '../demos/forms/RatingStarsInput';
import RecurrencePickerForm from '../demos/forms/RecurrencePickerForm';
import RichTextToolbar from '../demos/forms/RichTextToolbar';
import RulerPickerInput from '../demos/forms/RulerPickerInput';
import SearchExpand from '../demos/forms/SearchExpand';
import SearchHistory from '../demos/forms/SearchHistory';
import SearchSuggest from '../demos/forms/SearchSuggest';
import SegmentedFormControl from '../demos/forms/SegmentedFormControl';
import SelectAllCheckbox from '../demos/forms/SelectAllCheckbox';
import SelectDropdown from '../demos/forms/SelectDropdown';
import SendCodeButton from '../demos/forms/SendCodeButton';
import SliderCaptcha from '../demos/forms/SliderCaptcha';
import SliderInput from '../demos/forms/SliderInput';
import SortReorderForm from '../demos/forms/SortReorderForm';
import SwitchFormItem from '../demos/forms/SwitchFormItem';
import TagInput from '../demos/forms/TagInput';
import TextareaAutogrow from '../demos/forms/TextareaAutogrow';
import TickSliderInput from '../demos/forms/TickSliderInput';
import TimePicker from '../demos/forms/TimePicker';
import TimeScrubberInput from '../demos/forms/TimeScrubberInput';
import TransferListForm from '../demos/forms/TransferListForm';
import TypeformStyleForm from '../demos/forms/TypeformStyleForm';
import UnderlineFocusInput from '../demos/forms/UnderlineFocusInput';
import VoiceInputButton from '../demos/forms/VoiceInputButton';
import WeekdayPicker from '../demos/forms/WeekdayPicker';
import type { Effect } from '../types';

/** 输入与表单分类的 13 个效果 */
export const effectsForms: Effect[] = [
  {
    id: 'file-upload-card',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '文件上传卡',
    titleEn: 'File Upload Card',
    description: '虚线上传区支持点击选文件或拖放文件，放入后显示文件名与模拟上传进度条。',
    demoComponent: FileUploadCard,
    promptZh:
      '拖放文件进入虚线区域或点击区域选文件时，区域边框在 150ms 内从 #d4d4d4 变为 #0ea5e9 并整体放大到 1.03；文件进入后下方出现文件名卡片，进度条从 0% 以随机 3–12%/120ms 的速度涨到 100%，完成后进度条变绿并显示“已完成”。',
    promptEn:
      'When a file is dropped onto or picked via the dashed zone, its border transitions from #d4d4d4 to #0ea5e9 within 150ms and the zone scales to 1.03; a file card then appears below with a progress bar rising from 0% at a random 3–12% per 120ms until 100%, turning green and showing "Done".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .drop { width: 300px; padding: 28px 16px; text-align: center; border: 2px dashed #d4d4d4; border-radius: 16px; background: #fff; cursor: pointer; transition: border-color 150ms ease, transform 150ms ease, background 150ms ease; }
  .drop.over { border-color: #0ea5e9; background: #f0f9ff; transform: scale(1.03); }
  .drop p { margin: 6px 0 0; font-size: 14px; color: #404040; }
  .drop small { color: #a3a3a3; font-size: 12px; }
  .file { width: 300px; margin-top: 12px; padding: 10px 12px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 12px; }
  .row { display: flex; justify-content: space-between; }
  .bar { height: 6px; margin-top: 8px; border-radius: 999px; background: #f5f5f5; overflow: hidden; }
  .fill { height: 100%; width: 0; border-radius: 999px; background: #0ea5e9; transition: width 120ms linear; }
  .fill.done { background: #22c55e; }
</style>
</head>
<body>
  <div>
    <div class="drop" id="drop">
      <div style="font-size:22px;color:#a3a3a3">&#8593;</div>
      <p>点击选择或拖放文件到这里</p>
      <small>支持任意文件 · 单个演示文件</small>
      <input type="file" id="picker" hidden>
    </div>
    <div class="file" id="file" hidden>
      <div class="row"><span id="name"></span><span id="pct">0%</span></div>
      <div class="bar"><div class="fill" id="fill"></div></div>
    </div>
  </div>
<script>
  var drop = document.getElementById('drop');
  var picker = document.getElementById('picker');
  var fileBox = document.getElementById('file');
  var nameEl = document.getElementById('name');
  var pctEl = document.getElementById('pct');
  var fill = document.getElementById('fill');
  var timer = null;
  function start(name) {
    var p = 0;
    nameEl.textContent = name;
    fileBox.hidden = false;
    fill.classList.remove('done');
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      p = Math.min(100, p + 3 + Math.random() * 9);
      fill.style.width = p + '%';
      pctEl.textContent = Math.floor(p) + '%';
      if (p >= 100) { clearInterval(timer); fill.classList.add('done'); pctEl.textContent = '已完成'; }
    }, 120);
  }
  drop.addEventListener('click', function () { picker.click(); });
  picker.addEventListener('change', function () { if (picker.files[0]) start(picker.files[0].name); picker.value = ''; });
  drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', function () { drop.classList.remove('over'); });
  drop.addEventListener('drop', function (e) {
    e.preventDefault();
    drop.classList.remove('over');
    if (e.dataTransfer.files[0]) start(e.dataTransfer.files[0].name);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'inertia-number',
    componentCategory: '输入与表单',
    interactionType: '物理回弹/惯性',
    titleZh: '数字惯性减速',
    titleEn: 'Inertia Number',
    description: '点击拨动数字，获得随机初速度后按每帧 ×0.94 的摩擦力减速，最终停稳在整数。',
    demoComponent: InertiaNumber,
    promptZh:
      '点击“向左甩 / 向右甩”时数字获得 18–40/帧的随机初速度，之后每帧速度乘以 0.94 衰减，数字随速度累加变化；速度绝对值小于 0.05/帧时停稳并四舍五入到整数；速度条宽度按 |速度|×2.5% 同步显示。',
    promptEn:
      'On tapping "Flick left / right", the number gains a random initial velocity of 18–40 per frame, then decays by multiplying velocity by 0.94 each frame while the number accumulates the velocity; when |velocity| drops below 0.05/frame it stops and rounds to an integer; a speed bar shows |velocity| × 2.5% in width.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { text-align: center; }
  .num { font-size: 44px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .btn { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 9px 16px; margin: 4px; font: 600 13px/1 system-ui; cursor: pointer; }
  .btn:active { transform: scale(.95); }
  .track { width: 200px; height: 6px; margin: 14px auto 0; border-radius: 999px; background: #e5e5e5; overflow: hidden; }
  .fill { height: 100%; width: 0; background: #0ea5e9; }
</style>
</head>
<body>
  <div class="box">
    <div class="num" id="num">0</div>
    <div style="font-size:12px;color:#a3a3a3">速度 <span id="vel">0.0</span>/帧 · 摩擦系数 0.94</div>
    <div style="margin-top:12px">
      <button class="btn" id="left" type="button">&#9664; 向左甩</button>
      <button class="btn" id="right" type="button">向右甩 &#9654;</button>
      <button class="btn" id="reset" type="button" style="background:#fff;color:#404040;border:1px solid #d4d4d4">归零</button>
    </div>
    <div class="track"><div class="fill" id="fill"></div></div>
  </div>
<script>
  var numEl = document.getElementById('num');
  var velEl = document.getElementById('vel');
  var fill = document.getElementById('fill');
  var v = 0, val = 0, raf = 0;
  function tick() {
    v *= 0.94;
    if (Math.abs(v) < 0.05) {
      v = 0; val = Math.round(val);
      numEl.textContent = val; velEl.textContent = '0.0'; fill.style.width = '0%';
      return;
    }
    val += v;
    numEl.textContent = Math.round(val);
    velEl.textContent = Math.abs(v).toFixed(1);
    fill.style.width = Math.min(100, Math.abs(v) * 2.5) + '%';
    raf = requestAnimationFrame(tick);
  }
  function flick(dir) {
    cancelAnimationFrame(raf);
    v = dir * (18 + Math.random() * 22);
    raf = requestAnimationFrame(tick);
  }
  document.getElementById('left').addEventListener('click', function () { flick(-1); });
  document.getElementById('right').addEventListener('click', function () { flick(1); });
  document.getElementById('reset').addEventListener('click', function () {
    cancelAnimationFrame(raf); v = 0; val = 0;
    numEl.textContent = '0'; velEl.textContent = '0.0'; fill.style.width = '0%';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'password-visibility',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '密码可见切换',
    titleEn: 'Password Visibility',
    description: '点眼睛图标在明文与密文之间切换，图标以 200ms 翻转淡入，按钮带按压缩放。',
    demoComponent: PasswordVisibility,
    promptZh:
      '点击右侧眼睛按钮时，输入框 type 在 password 与 text 之间切换；眼睛图标以 rotateX 从 90° 翻转到 0°、透明度从 0 到 1 的方式在 200ms 内淡入切换，按钮文字在“显示 / 隐藏”之间同步切换；按钮按下时 scale(0.85)。',
    promptEn:
      'Tapping the eye button toggles the input type between password and text; the eye icon flips in from rotateX 90° to 0° with opacity 0 → 1 within 200ms, and the button label switches between "Show / Hide" in sync; the button scales to 0.85 while pressed.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; align-items: center; gap: 8px; width: 300px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .wrap:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; }
  .eye { display: flex; align-items: center; gap: 4px; border: 0; background: none; padding: 4px 6px; border-radius: 6px; font-size: 12px; color: #737373; cursor: pointer; transition: transform 120ms ease; }
  .eye:hover { background: #f5f5f5; }
  .eye:active { transform: scale(.85); }
  .icon { display: inline-block; font-size: 16px; line-height: 1; transition: transform 200ms ease, opacity 200ms ease; }
  .icon.flip { transform: rotateX(90deg); opacity: 0; }
</style>
</head>
<body>
  <div class="wrap">
    <input type="password" id="pwd" value="Muse-2026">
    <button class="eye" id="eye" type="button"><span class="icon" id="icon">&#9675;</span><span id="label">显示</span></button>
  </div>
<script>
  var pwd = document.getElementById('pwd');
  var eye = document.getElementById('eye');
  var icon = document.getElementById('icon');
  var label = document.getElementById('label');
  var visible = false;
  eye.addEventListener('click', function () {
    visible = !visible;
    icon.classList.add('flip');
    setTimeout(function () {
      pwd.type = visible ? 'text' : 'password';
      icon.textContent = visible ? '◉' : '◌';
      label.textContent = visible ? '隐藏' : '显示';
      icon.classList.remove('flip');
    }, 120);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'floating-label',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '浮动标签输入框',
    titleEn: 'Floating Label Input',
    description: '聚焦或有内容时标签在 200ms 内上浮缩小到框顶，失焦且为空时落回框内。',
    demoComponent: FloatingLabelInput,
    promptZh:
      '输入框聚焦或有内容时，标签在 200ms 内从框内居中（14px、#a3a3a3）上浮到框顶上方（11px、加粗），聚焦时标签颜色变为 #0284c7；失焦且内容为空时标签在 200ms 内落回框内原位；边框聚焦时变为 #0ea5e9 并带 3px 淡蓝光晕。',
    promptEn:
      'When the input is focused or has content, the label floats from centered inside (14px, #a3a3a3) to above the top edge (11px, bold) within 200ms, turning #0284c7 while focused; on blur with empty content it falls back inside within 200ms; the focused border turns #0ea5e9 with a 3px light-blue glow.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .field { position: relative; width: 300px; }
  .field input { width: 100%; box-sizing: border-box; padding: 20px 12px 10px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; transition: border-color 200ms ease, box-shadow 200ms ease; }
  .field input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .field label { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); font-size: 14px; color: #a3a3a3; pointer-events: none; transition: all 200ms ease; }
  .field input:focus + label, .field input:not(:placeholder-shown) + label { top: 6px; transform: none; font-size: 11px; font-weight: 600; color: #a3a3a3; }
  .field input:focus + label { color: #0284c7; }
</style>
</head>
<body>
  <div class="field">
    <input id="email" type="text" placeholder=" ">
    <label for="email">邮箱地址</label>
  </div>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'otp-input',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '验证码输入框',
    titleEn: 'OTP Input',
    description: '6 格验证码输入，输一位自动跳到下一格，退格回上一格，粘贴自动分发各格。',
    demoComponent: OtpInput,
    promptZh:
      '每格只接受一位数字，输入后焦点自动移到下一格，退格在空格时回到上一格，粘贴 6 位数字自动分发到各格；每格填入数字时以 spring(stiffness:400, damping:18) 放大到 1.06 再回落；6 位填满后显示完整验证码与“验证通过”。',
    promptEn:
      'Each box accepts one digit; after typing, focus moves to the next box, Backspace on an empty box moves back, and pasting 6 digits distributes them across boxes; a filled box springs to scale 1.06 with spring(stiffness:400, damping:18) then settles; when all 6 are filled, the full code and "Verified" are shown.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 8px; }
  .box { width: 40px; height: 48px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; text-align: center; font-size: 18px; font-weight: 600; outline: none; transition: border-color 150ms ease, box-shadow 150ms ease, transform 150ms cubic-bezier(.34,1.56,.64,1); }
  .box:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .box.filled { transform: scale(1.06); }
  .status { margin-top: 14px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="row" id="row">
      <input class="box" type="text" inputmode="numeric" maxlength="1">
      <input class="box" type="text" inputmode="numeric" maxlength="1">
      <input class="box" type="text" inputmode="numeric" maxlength="1">
      <input class="box" type="text" inputmode="numeric" maxlength="1">
      <input class="box" type="text" inputmode="numeric" maxlength="1">
      <input class="box" type="text" inputmode="numeric" maxlength="1">
    </div>
    <div class="status" id="status">已输入 0 / 6 位</div>
  </div>
<script>
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.box'));
  var status = document.getElementById('status');
  function update() {
    var code = boxes.map(function (b) { return b.value; }).join('');
    status.textContent = code.length === 6 ? '已输入 ' + code + '，验证通过' : '已输入 ' + code.length + ' / 6 位';
  }
  boxes.forEach(function (box, i) {
    box.addEventListener('input', function () {
      box.value = box.value.replace(/\\D/g, '').slice(-1);
      box.classList.toggle('filled', !!box.value);
      if (box.value && i < 5) boxes[i + 1].focus();
      update();
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace' && !box.value && i > 0) boxes[i - 1].focus();
    });
    box.addEventListener('paste', function (e) {
      e.preventDefault();
      var text = (e.clipboardData.getData('text') || '').replace(/\\D/g, '').slice(0, 6);
      text.split('').forEach(function (ch, j) {
        boxes[j].value = ch;
        boxes[j].classList.add('filled');
      });
      boxes[Math.min(text.length, 5)].focus();
      update();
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
    id: 'search-expand',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '搜索框展开',
    titleEn: 'Search Expand',
    description: '点击放大镜图标，圆形按钮以弹簧曲线展开为 260px 宽的搜索框，再点或按 Esc 收起。',
    demoComponent: SearchExpand,
    promptZh:
      '点击放大镜图标时，44px 的圆形按钮以 spring(stiffness:320, damping:30) 在约 300ms 内展开到 260px 宽的搜索框，输入框获得焦点并出现占位文字；有内容时右侧出现清空叉，点叉清空；按 Esc 或再次点击图标时收回 44px 圆形。',
    promptEn:
      'Tapping the magnifier expands the 44px round button into a 260px search box in ~300ms with spring(stiffness:320, damping:30), focusing the input and showing placeholder text; a clear × appears when there is content; pressing Esc or tapping the icon again collapses it back to the 44px circle.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .search { display: flex; align-items: center; width: 44px; height: 44px; overflow: hidden; border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; transition: width 300ms cubic-bezier(.34,1.3,.64,1), border-color 200ms ease, box-shadow 200ms ease; }
  .search.open { width: 260px; border-color: #0ea5e9; box-shadow: 0 4px 16px rgba(14,165,233,.15), 0 0 0 3px rgba(14,165,233,.2); }
  .icon { flex: 0 0 44px; height: 44px; border: 0; background: none; font-size: 18px; color: #525252; cursor: pointer; }
  .icon:active { transform: scale(.85); }
  .search input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; padding-right: 8px; }
  .clear { flex: 0 0 24px; height: 24px; margin-right: 8px; border: 0; border-radius: 50%; background: #f5f5f5; color: #737373; font-size: 11px; cursor: pointer; }
</style>
</head>
<body>
  <div class="search" id="search">
    <button class="icon" id="icon" type="button" aria-label="搜索">&#8981;</button>
    <input id="q" type="text" placeholder="搜索效果、组件…" hidden>
    <button class="clear" id="clear" type="button" hidden>&#10005;</button>
  </div>
<script>
  var box = document.getElementById('search');
  var icon = document.getElementById('icon');
  var q = document.getElementById('q');
  var clear = document.getElementById('clear');
  function toggle() {
    var open = !box.classList.contains('open');
    box.classList.toggle('open', open);
    q.hidden = !open;
    if (open) setTimeout(function () { q.focus(); }, 200);
    else { q.value = ''; clear.hidden = true; }
  }
  icon.addEventListener('click', function () {
    if (box.classList.contains('open') && q.value) { q.value = ''; clear.hidden = true; return; }
    toggle();
  });
  q.addEventListener('input', function () { clear.hidden = !q.value; });
  q.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(); });
  clear.addEventListener('click', function () { q.value = ''; clear.hidden = true; q.focus(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slider-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '滑块输入',
    titleEn: 'Slider Input',
    description: '拖动滑块改数值，蓝色填充条与大号数字实时同步，支持 ±5 步进按钮。',
    demoComponent: SliderInput,
    promptZh:
      '拖动滑块时数值在 0–100 之间实时变化，滑块左侧填充条按数值百分比由 #e5e5e5 渐变为 #0ea5e9，顶部大号数字以 tabular-nums 等宽显示同步更新；点 − / ＋ 按钮以 5 为步进增减数值，按钮按下时 scale(0.9)。',
    promptEn:
      'Dragging the slider updates the value live between 0–100; the filled portion left of the thumb turns from #e5e5e5 to #0ea5e9 by percentage, and the large number above updates in sync with tabular-nums; the − / ＋ buttons step by 5 and scale to 0.9 while pressed.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .num { text-align: center; font-size: 40px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .row { display: flex; align-items: center; gap: 12px; width: 300px; margin-top: 16px; }
  .step { flex: 0 0 32px; height: 32px; border: 1px solid #d4d4d4; border-radius: 50%; background: #fff; font-size: 15px; cursor: pointer; transition: transform 120ms ease; }
  .step:active { transform: scale(.9); }
  input[type="range"] { flex: 1; -webkit-appearance: none; appearance: none; height: 8px; border-radius: 999px; background: #e5e5e5; outline: none; cursor: pointer; }
  input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 2px solid #0ea5e9; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
  input[type="range"]::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 2px solid #0ea5e9; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
</style>
</head>
<body>
  <div>
    <div class="num"><span id="num">45</span><span style="font-size:14px;color:#a3a3a3;font-weight:400"> / 100</span></div>
    <div class="row">
      <button class="step" id="minus" type="button">&minus;</button>
      <input type="range" id="range" min="0" max="100" value="45">
      <button class="step" id="plus" type="button">+</button>
    </div>
  </div>
<script>
  var range = document.getElementById('range');
  var num = document.getElementById('num');
  function paint() {
    var v = Number(range.value);
    num.textContent = v;
    range.style.background = 'linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ' + v + '%, #e5e5e5 ' + v + '%, #e5e5e5 100%)';
  }
  range.addEventListener('input', paint);
  document.getElementById('minus').addEventListener('click', function () { range.value = Math.max(0, Number(range.value) - 5); paint(); });
  document.getElementById('plus').addEventListener('click', function () { range.value = Math.min(100, Number(range.value) + 5); paint(); });
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'textarea-autogrow',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '自适应文本框',
    titleEn: 'Auto-Grow Textarea',
    description: '多行文本框随内容增高，高度实时跟随 scrollHeight，最多长到 160px 后内部滚动。',
    demoComponent: TextareaAutogrow,
    promptZh:
      '输入内容时文本框高度实时跟随 scrollHeight 增高，每次输入先将高度重置为 auto 再设为 scrollHeight，变化上限 160px，超过后内部出现滚动条；高度变化无动画延迟，直接跟随输入；下方实时显示行数与字数。',
    promptEn:
      'As text is typed, the textarea height follows scrollHeight live: on each input it resets to auto then sets to scrollHeight, capped at 160px, after which an inner scrollbar appears; height changes follow input with no animation delay; line and character counts update live below.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  textarea { width: 300px; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font: 14px/1.6 system-ui; resize: none; overflow-y: auto; outline: none; }
  textarea:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .meta { margin-top: 8px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <textarea id="ta" rows="1" placeholder="输入文字，文本框会随内容增高…">第一行
</textarea>
    <div class="meta" id="meta"></div>
  </div>
<script>
  var ta = document.getElementById('ta');
  var meta = document.getElementById('meta');
  function resize() {
    ta.style.height = 'auto';
    ta.style.height = Math.min(160, ta.scrollHeight) + 'px';
    meta.textContent = ta.value.split('\\n').length + ' 行 · ' + ta.value.length + ' 字 · 高度随内容自适应，上限 160px';
  }
  ta.addEventListener('input', resize);
  resize();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tag-input',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '标签输入框',
    titleEn: 'Tag Input',
    description: '回车把输入生成一枚蓝色标签，标签以弹簧缩放出现，点 × 或空输入退格删除。',
    demoComponent: TagInput,
    promptZh:
      '在输入框内按回车时，输入内容生成一枚蓝色圆角标签，标签以 spring(stiffness:500, damping:25) 从 scale(0.6) 弹入；点标签上的 × 或输入为空时按退格可删除标签，删除时标签缩小淡出；重复标签不生成。',
    promptEn:
      'Pressing Enter turns the input into a blue pill tag that springs in from scale(0.6) with spring(stiffness:500, damping:25); tapping the × on a tag or pressing Backspace on empty input removes it with a shrink-and-fade exit; duplicate tags are ignored.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; width: 300px; padding: 8px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .box:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .tag { display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px; border-radius: 999px; background: #e0f2fe; color: #0369a1; font-size: 12px; font-weight: 500; animation: pop 200ms cubic-bezier(.34,1.56,.64,1); }
  .tag button { border: 0; background: none; padding: 0 2px; color: #0369a1; font-size: 11px; cursor: pointer; }
  .tag button:hover { color: #0c4a6e; }
  @keyframes pop { from { transform: scale(.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  input { flex: 1; min-width: 80px; border: 0; outline: 0; padding: 4px; font-size: 14px; }
</style>
</head>
<body>
  <div class="box" id="box">
    <input id="input" type="text" placeholder="输入标签，回车添加">
  </div>
<script>
  var box = document.getElementById('box');
  var input = document.getElementById('input');
  var tags = ['React', '动效'];
  function render() {
    box.querySelectorAll('.tag').forEach(function (t) { t.remove(); });
    tags.forEach(function (t) {
      var el = document.createElement('span');
      el.className = 'tag';
      el.textContent = t + ' ';
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = '✕';
      b.setAttribute('aria-label', '删除标签 ' + t);
      b.addEventListener('click', function () {
        tags = tags.filter(function (x) { return x !== t; });
        render();
      });
      el.appendChild(b);
      box.insertBefore(el, input);
    });
  }
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      var t = input.value.trim();
      if (t && tags.indexOf(t) === -1) tags.push(t);
      input.value = '';
      render();
    }
    if (e.key === 'Backspace' && !input.value) { tags.pop(); render(); }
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
    id: 'date-picker-popover',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '日期选择气泡',
    titleEn: 'Date Picker Popover',
    description: '点击输入框弹出月历气泡，左右切换月份，点日期选中并收起，今日高亮显示。',
    demoComponent: DatePickerPopover,
    promptZh:
      '点击输入框时月历气泡在 180ms 内以 ease-out 从透明度 0、y 偏移 -6px、scale(0.97) 淡入展开；点 ‹ › 切换月份，网格按当月首日星期补齐空白格；点某天后该天变蓝底白字，气泡收起，输入框显示“某年某月某日”；今天的日期以浅蓝底高亮。',
    promptEn:
      'Tapping the field opens the month calendar popover, fading in within 180ms with ease-out from opacity 0, y -6px, scale(0.97); ‹ › switch months and the grid pads leading blanks by the first weekday; picking a day turns it blue with white text, closes the popover, and shows "YYYY年M月D日" in the field; today is highlighted in light blue.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .field { display: flex; justify-content: space-between; align-items: center; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; cursor: pointer; }
  .field.open { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .pop { position: absolute; top: calc(100% + 8px); left: 0; width: 256px; box-sizing: border-box; padding: 12px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 180ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px) scale(.97); } to { opacity: 1; transform: none; } }
  .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 14px; font-weight: 600; }
  .nav { width: 28px; height: 28px; border: 0; border-radius: 8px; background: none; font-size: 15px; color: #525252; cursor: pointer; }
  .nav:hover { background: #f5f5f5; }
  .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; font-size: 11px; color: #a3a3a3; }
  .day { height: 32px; border: 0; border-radius: 8px; background: none; font-size: 12px; color: #404040; cursor: pointer; }
  .day:hover { background: #f5f5f5; }
  .day.today { background: #e0f2fe; color: #0369a1; font-weight: 600; }
  .day.sel { background: #0ea5e9; color: #fff; font-weight: 600; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="field" id="field" type="button"><span id="label" style="color:#a3a3a3">选择日期</span><span style="color:#a3a3a3">&#9662;</span></button>
    <div class="pop" id="pop" hidden>
      <div class="head">
        <button class="nav" id="prev" type="button">&#8249;</button>
        <span id="title"></span>
        <button class="nav" id="next" type="button">&#8250;</button>
      </div>
      <div class="grid" id="grid"></div>
    </div>
  </div>
<script>
  var today = new Date();
  var view = new Date(today.getFullYear(), today.getMonth(), 1);
  var selected = null;
  var pop = document.getElementById('pop');
  var field = document.getElementById('field');
  var label = document.getElementById('label');
  var title = document.getElementById('title');
  var grid = document.getElementById('grid');
  function render() {
    var y = view.getFullYear(), m = view.getMonth();
    title.textContent = y + '年 ' + (m + 1) + '月';
    grid.innerHTML = '';
    ['日','一','二','三','四','五','六'].forEach(function (w) {
      var s = document.createElement('span');
      s.textContent = w; s.style.padding = '4px 0';
      grid.appendChild(s);
    });
    var first = new Date(y, m, 1).getDay();
    var days = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < first; i++) grid.appendChild(document.createElement('span'));
    for (var d = 1; d <= days; d++) {
      (function (day) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'day'; b.textContent = day;
        if (today.getFullYear() === y && today.getMonth() === m && today.getDate() === day) b.classList.add('today');
        if (selected && selected.getFullYear() === y && selected.getMonth() === m && selected.getDate() === day) b.classList.add('sel');
        b.addEventListener('click', function () {
          selected = new Date(y, m, day);
          label.textContent = y + '年' + (m + 1) + '月' + day + '日';
          label.style.color = '#171717';
          pop.hidden = true;
          field.classList.remove('open');
        });
        grid.appendChild(b);
      })(d);
    }
  }
  field.addEventListener('click', function () {
    pop.hidden = !pop.hidden;
    field.classList.toggle('open', !pop.hidden);
    if (!pop.hidden) render();
  });
  document.getElementById('prev').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); });
  document.getElementById('next').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'input-shake-error',
    componentCategory: '输入与表单',
    interactionType: '物理回弹/惯性',
    titleZh: '输入错误抖动',
    titleEn: 'Input Shake Error',
    description: '提交空值或少于 4 字符时，输入框在 400ms 内左右抖动并变红，显示错误提示。',
    demoComponent: InputShakeError,
    promptZh:
      '点击提交或按回车时校验：为空提示“用户名不能为空”，少于 4 个字符提示“用户名至少 4 个字符”；校验失败时输入框在 400ms 内按 x 位移序列 [0, -12, 12, -9, 9, -4, 0] 左右抖动，边框变红并带淡红光晕，错误文字同步显示；输入新内容时错误清除。',
    promptEn:
      'On submit or Enter: empty input shows "Username is required", fewer than 4 characters shows "At least 4 characters"; on failure the field shakes horizontally in 400ms following x keyframes [0, -12, 12, -9, 9, -4, 0], its border turns red with a light-red glow, and the error text appears; typing clears the error.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  input { width: 300px; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input.err { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,.2); }
  input.shake { animation: shake 400ms ease-in-out; }
  @keyframes shake { 0%,100% { transform: translateX(0); } 15% { transform: translateX(-12px); } 30% { transform: translateX(12px); } 45% { transform: translateX(-9px); } 60% { transform: translateX(9px); } 75% { transform: translateX(-4px); } }
  .msg { height: 16px; margin-top: 8px; font-size: 12px; color: #ef4444; font-weight: 500; }
  .btn { margin-top: 8px; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 9px 20px; font: 600 13px/1 system-ui; cursor: pointer; }
  .btn:active { transform: scale(.95); }
</style>
</head>
<body>
  <div>
    <input id="input" type="text" placeholder="输入用户名（至少 4 个字符）">
    <div class="msg" id="msg">输入后点提交或按回车校验</div>
    <button class="btn" id="submit" type="button">提交校验</button>
  </div>
<script>
  var input = document.getElementById('input');
  var msg = document.getElementById('msg');
  function check() {
    var v = input.value.trim();
    var err = !v ? '用户名不能为空' : v.length < 4 ? '用户名至少 4 个字符' : '';
    if (err) {
      msg.textContent = err;
      input.classList.add('err');
      input.classList.remove('shake');
      void input.offsetWidth;
      input.classList.add('shake');
    } else {
      msg.textContent = '校验通过';
      msg.style.color = '#22c55e';
      input.classList.remove('err');
    }
  }
  document.getElementById('submit').addEventListener('click', check);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
  input.addEventListener('input', function () { msg.textContent = ''; msg.style.color = '#ef4444'; input.classList.remove('err'); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'char-count-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '字符计数输入',
    titleEn: 'Char Count Input',
    description: '实时显示已输入字数与进度条，用量达 80% 变黄、到达 60 字上限变红。',
    demoComponent: CharCountInput,
    promptZh:
      '输入时右下角计数实时更新“已输入 / 60”，下方进度条宽度按已输入占比同步变化；用量达到 80% 时计数与进度条变为 #f59e0b，到达 60 字上限时变为 #ef4444 并提示“已达上限”；输入框设置 maxlength=60 阻止超限输入。',
    promptEn:
      'While typing, the counter at bottom right updates live as "typed / 60" and the progress bar width follows the used ratio; at 80% usage the counter and bar turn #f59e0b, at the 60-character limit they turn #ef4444 with a "Limit reached" note; maxlength=60 blocks further input.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  textarea { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font: 14px/1.6 system-ui; resize: none; outline: none; }
  textarea:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .row { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
  .track { flex: 1; height: 4px; border-radius: 999px; background: #e5e5e5; overflow: hidden; }
  .fill { height: 100%; width: 0; background: #0ea5e9; transition: width 200ms ease, background 200ms ease; }
  .count { font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #a3a3a3; }
  .count.warn { color: #f59e0b; }
  .count.full { color: #ef4444; }
  .note { margin-top: 8px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <textarea id="ta" rows="3" maxlength="60" placeholder="写点什么，最多 60 字…"></textarea>
    <div class="row">
      <div class="track"><div class="fill" id="fill"></div></div>
      <span class="count" id="count">0 / 60</span>
    </div>
    <div class="note" id="note">实时计数，80% 后变色提醒</div>
  </div>
<script>
  var ta = document.getElementById('ta');
  var fill = document.getElementById('fill');
  var count = document.getElementById('count');
  var note = document.getElementById('note');
  ta.addEventListener('input', function () {
    var n = ta.value.length;
    count.textContent = n + ' / 60';
    fill.style.width = (n / 60 * 100) + '%';
    count.classList.toggle('warn', n >= 48 && n < 60);
    count.classList.toggle('full', n >= 60);
    fill.style.background = n >= 60 ? '#ef4444' : n >= 48 ? '#f59e0b' : '#0ea5e9';
    note.textContent = n >= 60 ? '已达上限，无法再输入' : n >= 48 ? '接近上限，注意字数' : '实时计数，80% 后变色提醒';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'clearable-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '可清空输入框',
    titleEn: 'Clearable Input',
    description: '有内容时右侧出现圆形清空叉，点一下以弹簧缩放清空输入并淡出。',
    demoComponent: ClearableInput,
    promptZh:
      '输入框有内容时右侧出现圆形清空叉，以 spring(stiffness:500, damping:22) 从 scale(0) 弹入；点击清空叉时内容立即清空，叉号缩小淡出；内容为空时叉号不显示；按钮按下时 scale(0.8)。',
    promptEn:
      'When the field has content, a round clear × appears on the right, springing in from scale(0) with spring(stiffness:500, damping:22); tapping it clears the content instantly and the button shrinks away; it stays hidden while the field is empty; the button scales to 0.8 while pressed.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; align-items: center; gap: 4px; width: 300px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .wrap:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; }
  .clear { flex: 0 0 20px; height: 20px; border: 0; border-radius: 50%; background: #e5e5e5; color: #525252; font-size: 10px; cursor: pointer; transition: transform 150ms cubic-bezier(.34,1.56,.64,1), opacity 150ms ease; }
  .clear:active { transform: scale(.8); }
  .clear[hidden] { display: none; }
</style>
</head>
<body>
  <div class="wrap">
    <input id="input" type="text" value="可清空的文字" placeholder="输入内容，右侧会出现清空叉">
    <button class="clear" id="clear" type="button" aria-label="清空输入">&#10005;</button>
  </div>
<script>
  var input = document.getElementById('input');
  var clear = document.getElementById('clear');
  function sync() { clear.hidden = !input.value; }
  input.addEventListener('input', sync);
  clear.addEventListener('click', function () { input.value = ''; sync(); input.focus(); });
  sync();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'select-dropdown',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '下拉选择框',
    titleEn: 'Select Dropdown',
    description: '点击框体展开选项列表，选中项高亮打勾，箭头同步旋转 180° 后收起回填。',
    demoComponent: SelectDropdown,
    promptZh:
      '点击框体时选项列表在 180ms 内以 ease-out 从透明度 0、y 偏移 -6px、scale(0.97) 淡入展开，右侧箭头在 200ms 内旋转 180°；鼠标悬停某项时背景变为 #f5f5f5，点击后该项变蓝底高亮并打勾，列表收起，框体回填所选文字。',
    promptEn:
      'Tapping the field opens the option list within 180ms with ease-out from opacity 0, y -6px, scale(0.97), while the arrow rotates 180° in 200ms; hovering an option turns its background #f5f5f5; clicking it highlights the row in blue with a check mark, closes the list, and fills the field with the chosen text.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .field { display: flex; justify-content: space-between; align-items: center; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; cursor: pointer; }
  .field.open { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .arrow { display: inline-block; color: #a3a3a3; transition: transform 200ms ease; }
  .arrow.up { transform: rotate(180deg); }
  .list { position: absolute; top: calc(100% + 6px); left: 0; right: 0; margin: 0; padding: 4px; list-style: none; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 180ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px) scale(.97); } to { opacity: 1; transform: none; } }
  .list button { display: flex; justify-content: space-between; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: none; font-size: 14px; color: #404040; cursor: pointer; }
  .list button:hover { background: #f5f5f5; }
  .list button.sel { background: #f0f9ff; color: #0369a1; font-weight: 600; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="field" id="field" type="button"><span id="label">前端工程师</span><span class="arrow" id="arrow">&#9662;</span></button>
    <ul class="list" id="list" hidden></ul>
  </div>
<script>
  var options = ['设计师', '前端工程师', '产品经理', '运营专员', '数据分析师'];
  var value = '前端工程师';
  var field = document.getElementById('field');
  var label = document.getElementById('label');
  var arrow = document.getElementById('arrow');
  var list = document.getElementById('list');
  function render() {
    list.innerHTML = '';
    options.forEach(function (opt) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = opt;
      if (opt === value) {
        b.classList.add('sel');
        var tick = document.createElement('span');
        tick.textContent = '✓';
        b.appendChild(tick);
      }
      b.addEventListener('click', function () {
        value = opt;
        label.textContent = opt;
        toggle(false);
        render();
      });
      li.appendChild(b);
      list.appendChild(li);
    });
  }
  function toggle(open) {
    list.hidden = !open;
    field.classList.toggle('open', open);
    arrow.classList.toggle('up', open);
  }
  field.addEventListener('click', function () { toggle(list.hidden); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'radio-group',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '单选按钮组',
    titleEn: 'Radio Group',
    description: '三种配送方式单选，选中项边框变蓝带光晕，圆点内芯弹簧缩放弹出。',
    demoComponent: RadioGroup,
    promptZh:
      '点击某一项时该项边框在 150ms 内变为 #0ea5e9 并出现 2px 淡蓝光晕，圆点内芯以 spring(stiffness:500, damping:20) 从 scale(0) 弹到 scale(1)；之前选中的项同时恢复默认边框与空心圆点；整组始终只保留一个选中项。',
    promptEn:
      'Clicking an option turns its border #0ea5e9 with a 2px light-blue glow within 150ms, and the dot core springs from scale(0) to scale(1) with spring(stiffness:500, damping:20); the previously selected option reverts to its default border and hollow dot at the same time; the group always keeps exactly one selection.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .group { width: 300px; }
  .opt { display: flex; align-items: center; gap: 10px; width: 100%; box-sizing: border-box; margin-bottom: 8px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; text-align: left; font-size: 14px; cursor: pointer; transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease; }
  .opt.sel { border-color: #0ea5e9; background: #f0f9ff; box-shadow: 0 0 0 2px rgba(14,165,233,.2); }
  .dot { flex: 0 0 18px; height: 18px; border: 2px solid #d4d4d4; border-radius: 50%; display: grid; place-items: center; transition: border-color 150ms ease; }
  .opt.sel .dot { border-color: #0ea5e9; }
  .core { width: 9px; height: 9px; border-radius: 50%; background: #0ea5e9; transform: scale(0); transition: transform 200ms cubic-bezier(.34,1.56,.64,1); }
  .opt.sel .core { transform: scale(1); }
  .hint { display: block; font-size: 11px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="group" id="group"></div>
<script>
  var options = [
    { v: 'standard', label: '标准配送', hint: '3–5 天送达 · 免费' },
    { v: 'express', label: '加急配送', hint: '次日送达 · ¥12' },
    { v: 'pickup', label: '门店自提', hint: '当日可取 · 免费' }
  ];
  var value = 'express';
  var group = document.getElementById('group');
  options.forEach(function (o) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt';
    b.innerHTML = '<span class="dot"><span class="core"></span></span><span>' + o.label + '<span class="hint">' + o.hint + '</span></span>';
    b.addEventListener('click', function () {
      value = o.v;
      group.querySelectorAll('.opt').forEach(function (el, i) {
        el.classList.toggle('sel', options[i].v === value);
      });
    });
    group.appendChild(b);
  });
  group.querySelectorAll('.opt')[1].classList.add('sel');
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'checkbox-group',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '复选框组',
    titleEn: 'Checkbox Group',
    description: '多选餐段芯片互不干扰，选中变蓝并弹入对勾，底部实时汇总已选数量。',
    demoComponent: CheckboxGroup,
    promptZh:
      '点击任一芯片时切换其选中态：选中时背景在 150ms 内变为 #0ea5e9、文字变白，对勾以 spring(stiffness:500, damping:20) 从 scale(0) 弹入；取消时恢复白底灰字；各芯片状态互不影响；底部文字实时更新“已选 N 项”。',
    promptEn:
      'Tapping any chip toggles it independently: when selected, its background turns #0ea5e9 with white text within 150ms and the check mark springs in from scale(0) with spring(stiffness:500, damping:20); deselecting restores the white background and gray text; the footer updates live as "N selected".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; flex-wrap: wrap; gap: 8px; width: 300px; }
  .chip { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; font-size: 14px; color: #404040; cursor: pointer; transition: all 150ms ease; }
  .chip:active { transform: scale(.92); }
  .chip.on { border-color: #0ea5e9; background: #0ea5e9; color: #fff; font-weight: 500; }
  .tick { display: inline-grid; place-items: center; width: 16px; height: 16px; border: 1px solid #d4d4d4; border-radius: 4px; background: #fff; color: #0284c7; font-size: 10px; }
  .chip.on .tick { border-color: #fff; animation: pop 200ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(0); } to { transform: scale(1); } }
  .status { margin-top: 14px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="row" id="row"></div>
    <div class="status" id="status"></div>
  </div>
<script>
  var options = ['早餐', '午餐', '下午茶', '晚餐', '夜宵'];
  var selected = ['午餐', '晚餐'];
  var row = document.getElementById('row');
  var status = document.getElementById('status');
  function render() {
    row.innerHTML = '';
    options.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (selected.indexOf(o) >= 0 ? ' on' : '');
      b.innerHTML = '<span class="tick">✓</span>' + o;
      b.addEventListener('click', function () {
        var i = selected.indexOf(o);
        if (i >= 0) selected.splice(i, 1); else selected.push(o);
        render();
      });
      row.appendChild(b);
    });
    status.textContent = '已选 ' + selected.length + ' 项：' + (selected.length ? selected.join('、') : '无');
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
    id: 'date-range-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '日期范围选择',
    titleEn: 'Date Range Picker',
    description: '展开月历点两次定起止，区间内日期浅蓝连片，起止点深蓝高亮并显示天数。',
    demoComponent: DateRangePicker,
    promptZh:
      '点击输入框时月历在 180ms 内淡入展开；第一次点击某天定为起点（深蓝底白字），第二次点击定为终点，两天之间的日期以 #e0f2fe 浅蓝连片；若第二次点的日期早于起点，两者自动互换；第三次点击重新开始选区；选满后下方显示共 N 天。',
    promptEn:
      'Tapping the field fades the calendar in within 180ms; the first tap sets the start day (deep blue, white text), the second sets the end, and days between them fill with light blue #e0f2fe; if the second tap is earlier than the start, the two swap automatically; a third tap restarts the range; once complete, the footer shows the total number of days.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .field { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; text-align: left; cursor: pointer; }
  .field.open { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .pop { position: absolute; top: calc(100% + 8px); left: 0; width: 256px; box-sizing: border-box; padding: 12px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 180ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px) scale(.97); } to { opacity: 1; transform: none; } }
  .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 14px; font-weight: 600; }
  .nav { width: 28px; height: 28px; border: 0; border-radius: 8px; background: none; font-size: 15px; cursor: pointer; }
  .nav:hover { background: #f5f5f5; }
  .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; font-size: 11px; color: #a3a3a3; }
  .day { height: 32px; border: 0; border-radius: 8px; background: none; font-size: 12px; color: #404040; cursor: pointer; }
  .day:hover { background: #f5f5f5; }
  .day.in { background: #e0f2fe; color: #0369a1; border-radius: 0; }
  .day.edge { background: #0ea5e9; color: #fff; font-weight: 600; border-radius: 8px; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="field" id="field" type="button"><span id="label" style="color:#a3a3a3">选择日期范围</span></button>
    <div class="pop" id="pop" hidden>
      <div class="head">
        <button class="nav" id="prev" type="button">&#8249;</button>
        <span id="title"></span>
        <button class="nav" id="next" type="button">&#8250;</button>
      </div>
      <div class="grid" id="grid"></div>
    </div>
    <div class="status" id="status">点两次确定起止日期</div>
  </div>
<script>
  var view = new Date();
  view = new Date(view.getFullYear(), view.getMonth(), 1);
  var start = null, end = null;
  var pop = document.getElementById('pop');
  var field = document.getElementById('field');
  var label = document.getElementById('label');
  var title = document.getElementById('title');
  var grid = document.getElementById('grid');
  var status = document.getElementById('status');
  function fmt(d) { return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
  function render() {
    var y = view.getFullYear(), m = view.getMonth();
    title.textContent = y + '年 ' + (m + 1) + '月';
    grid.innerHTML = '';
    ['日','一','二','三','四','五','六'].forEach(function (w) {
      var s = document.createElement('span'); s.textContent = w; s.style.padding = '4px 0'; grid.appendChild(s);
    });
    var first = new Date(y, m, 1).getDay();
    var days = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < first; i++) grid.appendChild(document.createElement('span'));
    for (var d = 1; d <= days; d++) {
      (function (day) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'day'; b.textContent = day;
        var t = new Date(y, m, day).getTime();
        if (start && end && t > start.getTime() && t < end.getTime()) b.classList.add('in');
        if ((start && t === start.getTime()) || (end && t === end.getTime())) b.classList.add('edge');
        b.addEventListener('click', function () {
          var picked = new Date(y, m, day);
          if (!start || (start && end)) { start = picked; end = null; }
          else if (picked.getTime() < start.getTime()) { end = start; start = picked; }
          else { end = picked; }
          if (start && end) {
            label.textContent = fmt(start) + ' → ' + fmt(end);
            label.style.color = '#171717';
            status.textContent = '共 ' + Math.round((end.getTime() - start.getTime()) / 86400000 + 1) + ' 天';
          } else {
            label.textContent = fmt(start) + ' → 选择结束日期';
            status.textContent = '已选起点，再点一天定终点';
          }
          render();
        });
        grid.appendChild(b);
      })(d);
    }
  }
  field.addEventListener('click', function () {
    pop.hidden = !pop.hidden;
    field.classList.toggle('open', !pop.hidden);
    if (!pop.hidden) render();
  });
  document.getElementById('prev').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); });
  document.getElementById('next').addEventListener('click', function () { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'time-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '时间选择器',
    titleEn: 'Time Picker',
    description: '展开后时、分两列可滚动点选，选中项蓝底白字，回填为 HH:MM 格式。',
    demoComponent: TimePicker,
    promptZh:
      '点击框体时时、分两列面板在 180ms 内从透明度 0、y 偏移 -6px 淡入展开；点某小时或某分钟后该项立即变为 #0ea5e9 底白字，框体回填为 HH:MM（两位数补零）；面板保持展开可继续改另一列，再点框体收起。',
    promptEn:
      'Tapping the field opens the hour and minute columns, fading in within 180ms from opacity 0 and y -6px; tapping an hour or minute turns it #0ea5e9 with white text and fills the field as HH:MM with zero padding; the panel stays open so the other column can be changed, and tapping the field again closes it.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .field { display: flex; justify-content: space-between; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; cursor: pointer; }
  .field.open { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .pop { position: absolute; top: calc(100% + 8px); left: 0; display: flex; gap: 8px; width: 224px; box-sizing: border-box; padding: 12px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 180ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
  .col { flex: 1; height: 160px; overflow-y: auto; }
  .col button { display: block; width: 100%; padding: 6px 0; border: 0; border-radius: 8px; background: none; font-size: 13px; color: #404040; cursor: pointer; }
  .col button:hover { background: #f5f5f5; }
  .col button.sel { background: #0ea5e9; color: #fff; font-weight: 600; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="field" id="field" type="button"><span id="label" style="font-weight:600">09:30</span><span style="color:#a3a3a3">&#9719;</span></button>
    <div class="pop" id="pop" hidden>
      <div class="col" id="hours"></div>
      <div class="col" id="mins"></div>
    </div>
  </div>
<script>
  var hour = 9, minute = 30;
  var field = document.getElementById('field');
  var label = document.getElementById('label');
  var pop = document.getElementById('pop');
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function paint() { label.textContent = pad(hour) + ':' + pad(minute); }
  function build(list, el, cur, set) {
    el.innerHTML = '';
    list.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = pad(v);
      if (v === cur) b.classList.add('sel');
      b.addEventListener('click', function () { set(v); paint(); build(list, el, v, set); });
      el.appendChild(b);
    });
  }
  var hours = [], mins = [];
  for (var h = 0; h < 24; h++) hours.push(h);
  [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].forEach(function (m) { mins.push(m); });
  field.addEventListener('click', function () {
    pop.hidden = !pop.hidden;
    field.classList.toggle('open', !pop.hidden);
    if (!pop.hidden) {
      build(hours, document.getElementById('hours'), hour, function (v) { hour = v; });
      build(mins, document.getElementById('mins'), minute, function (v) { minute = v; });
    }
  });
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'image-upload-preview',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '图片上传预览',
    titleEn: 'Image Upload Preview',
    description: '拖放或点选图片后立即生成缩略图预览卡片，可删除重选。',
    demoComponent: ImageUploadPreview,
    promptZh:
      '拖拽图片悬停在虚线区时，区域在 150ms 内边框变 #0ea5e9、背景变 #f0f9ff 并整体放大到 1.03；松开或点选文件后，下方以 spring(stiffness:400, damping:25) 弹出缩略图卡片，显示文件名与大小；点卡片右上角 × 删除预览，可重新选择。',
    promptEn:
      'While an image hovers over the dashed zone, the border turns #0ea5e9, the background #f0f9ff, and the zone scales to 1.03 within 150ms; on drop or file pick, a thumbnail card springs in below with spring(stiffness:400, damping:25), showing the file name and size; tapping the × on the card removes the preview so another image can be chosen.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .drop { width: 300px; box-sizing: border-box; padding: 24px 16px; text-align: center; border: 2px dashed #d4d4d4; border-radius: 16px; background: #fff; cursor: pointer; transition: border-color 150ms ease, background 150ms ease, transform 150ms ease; }
  .drop.over { border-color: #0ea5e9; background: #f0f9ff; transform: scale(1.03); }
  .drop p { margin: 6px 0 0; font-size: 14px; color: #404040; }
  .drop small { color: #a3a3a3; font-size: 12px; }
  .card { display: flex; align-items: center; gap: 12px; width: 300px; box-sizing: border-box; margin-top: 12px; padding: 12px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; animation: pop 250ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(.9) translateY(8px); opacity: 0; } to { transform: none; opacity: 1; } }
  .thumb { flex: 0 0 56px; height: 56px; border-radius: 8px; background: linear-gradient(135deg, #38bdf8, #818cf8); color: #fff; display: grid; place-items: center; font-size: 20px; font-weight: 700; }
  .meta { flex: 1; min-width: 0; font-size: 12px; }
  .meta b { display: block; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .meta span { color: #a3a3a3; }
  .del { flex: 0 0 28px; height: 28px; border: 0; border-radius: 50%; background: #f5f5f5; color: #737373; cursor: pointer; }
  .del:hover { background: #fee2e2; color: #dc2626; }
</style>
</head>
<body>
  <div>
    <div class="drop" id="drop">
      <div style="font-size:22px;color:#a3a3a3">&#8593;</div>
      <p>拖放图片到这里，或点击选择</p>
      <small>JPG / PNG · 演示生成随机预览</small>
      <input type="file" id="picker" accept="image/*" hidden>
    </div>
    <div class="card" id="card" hidden>
      <div class="thumb" id="thumb">图</div>
      <div class="meta"><b id="fname"></b><span>预览已生成 · 1.2 MB</span></div>
      <button class="del" id="del" type="button" aria-label="删除图片">&#10005;</button>
    </div>
  </div>
<script>
  var drop = document.getElementById('drop');
  var picker = document.getElementById('picker');
  var card = document.getElementById('card');
  var fname = document.getElementById('fname');
  var names = ['风景照.jpg', '头像.png', '截图.png'];
  function show(name) {
    fname.textContent = name || names[Math.floor(Math.random() * names.length)];
    card.hidden = false;
  }
  drop.addEventListener('click', function () { picker.click(); });
  picker.addEventListener('change', function () { if (picker.files[0]) show(picker.files[0].name); picker.value = ''; });
  drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', function () { drop.classList.remove('over'); });
  drop.addEventListener('drop', function (e) {
    e.preventDefault();
    drop.classList.remove('over');
    if (e.dataTransfer.files[0]) show(e.dataTransfer.files[0].name); else show(null);
  });
  document.getElementById('del').addEventListener('click', function () { card.hidden = true; });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'form-validation',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '表单验证提示',
    titleEn: 'Form Validation',
    description: '逐项实时校验：通过变绿打勾，失败变红抖动并在下方显示具体原因。',
    demoComponent: FormValidation,
    promptZh:
      '点击提交时逐项校验：姓名为空或少于 2 字、邮箱格式不符时，对应输入框在 400ms 内按 x 位移 [0, -8, 8, -5, 5, 0] 抖动，边框变红并带淡红光晕，下方出现红色错误文字；校验通过的字段边框变绿；全部通过时提交按钮变绿并显示“验证通过”。',
    promptEn:
      'On submit, each field is validated: if the name is empty or under 2 characters, or the email format is wrong, that field shakes in 400ms following x keyframes [0, -8, 8, -5, 5, 0], its border turns red with a light-red glow, and a red error message appears below; passing fields turn green; when all pass, the submit button turns green and shows "Verified".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input.err { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,.15); }
  input.ok { border-color: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,.15); }
  input.shake { animation: shake 400ms ease-in-out; }
  @keyframes shake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-8px); } 40% { transform: translateX(8px); } 60% { transform: translateX(-5px); } 80% { transform: translateX(5px); } }
  .msg { height: 16px; margin: 4px 0 10px; font-size: 12px; color: #ef4444; }
  .btn { width: 100%; border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 10px; font: 600 13px/1 system-ui; cursor: pointer; }
  .btn:active { transform: scale(.97); }
  .btn.done { background: #22c55e; }
</style>
</head>
<body>
  <div class="box">
    <input id="name" type="text" placeholder="姓名（至少 2 个字符）">
    <div class="msg" id="nameMsg"></div>
    <input id="email" type="text" placeholder="邮箱，如 name@example.com">
    <div class="msg" id="emailMsg"></div>
    <button class="btn" id="submit" type="button">提交验证</button>
  </div>
<script>
  var nameEl = document.getElementById('name');
  var emailEl = document.getElementById('email');
  var nameMsg = document.getElementById('nameMsg');
  var emailMsg = document.getElementById('emailMsg');
  var submit = document.getElementById('submit');
  function fail(input, msgEl, msg) {
    msgEl.textContent = msg;
    input.classList.add('err');
    input.classList.remove('ok', 'shake');
    void input.offsetWidth;
    input.classList.add('shake');
  }
  function pass(input, msgEl) {
    msgEl.textContent = '';
    input.classList.remove('err');
    input.classList.add('ok');
  }
  submit.addEventListener('click', function () {
    var ok = true;
    var n = nameEl.value.trim();
    if (!n) { fail(nameEl, nameMsg, '姓名不能为空'); ok = false; }
    else if (n.length < 2) { fail(nameEl, nameMsg, '姓名至少 2 个字符'); ok = false; }
    else pass(nameEl, nameMsg);
    var e = emailEl.value.trim();
    if (!e) { fail(emailEl, emailMsg, '邮箱不能为空'); ok = false; }
    else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(e)) { fail(emailEl, emailMsg, '邮箱格式不正确'); ok = false; }
    else pass(emailEl, emailMsg);
    submit.textContent = ok ? '✓ 验证通过' : '提交验证';
    submit.classList.toggle('done', ok);
  });
  [nameEl, emailEl].forEach(function (el) {
    el.addEventListener('input', function () { el.classList.remove('err'); });
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'password-strength',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '密码强度条',
    titleEn: 'Password Strength',
    description: '随输入实时算分，四段强度条由红变绿，文字同步提示太弱到很强。',
    demoComponent: PasswordStrength,
    promptZh:
      '每输入一个字符即按 5 项规则算分（长度 ≥6、长度 ≥10、大小写混用、含数字、含符号各 1 分），下方 4 段强度条在 300ms 内按得分点亮，颜色从 #ef4444 经 #f59e0b、#eab308 变为 #22c55e；右侧文字同步显示“太弱 / 较弱 / 中等 / 很强”与得分。',
    promptEn:
      'Each keystroke scores the password on 5 rules (length ≥ 6, length ≥ 10, mixed case, digit, symbol — 1 point each); the 4-segment strength bar lights up by score within 300ms, its color shifting from #ef4444 through #f59e0b and #eab308 to #22c55e; the label beside it updates in sync as "Very weak / Weak / Medium / Strong" with the score.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .bars { display: flex; gap: 6px; margin-top: 12px; }
  .seg { flex: 1; height: 6px; border-radius: 999px; background: #e5e5e5; overflow: hidden; }
  .fill { height: 100%; width: 0; border-radius: 999px; transition: width 300ms ease, background 300ms ease; }
  .row { display: flex; justify-content: space-between; margin-top: 8px; font-size: 12px; }
  .tip { margin-top: 8px; font-size: 12px; color: #737373; line-height: 1.7; }
</style>
</head>
<body>
  <div class="box">
    <input id="pwd" type="password" placeholder="输入密码查看强度">
    <div class="bars">
      <div class="seg"><div class="fill" id="f0"></div></div>
      <div class="seg"><div class="fill" id="f1"></div></div>
      <div class="seg"><div class="fill" id="f2"></div></div>
      <div class="seg"><div class="fill" id="f3"></div></div>
    </div>
    <div class="row"><span id="label" style="font-weight:600;color:#a3a3a3">尚未输入</span><span id="score" style="color:#a3a3a3">得分 0 / 5</span></div>
    <div class="tip">加分项：长度 ≥6、长度 ≥10、大小写混用、含数字、含符号</div>
  </div>
<script>
  var pwd = document.getElementById('pwd');
  var label = document.getElementById('label');
  var scoreEl = document.getElementById('score');
  var fills = [0, 1, 2, 3].map(function (i) { return document.getElementById('f' + i); });
  var levels = [
    { label: '太弱', color: '#ef4444' },
    { label: '较弱', color: '#f59e0b' },
    { label: '中等', color: '#eab308' },
    { label: '很强', color: '#22c55e' }
  ];
  pwd.addEventListener('input', function () {
    var v = pwd.value;
    var s = 0;
    if (v.length >= 6) s++;
    if (v.length >= 10) s++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
    if (/\\d/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    var level = v.length === 0 ? -1 : Math.min(3, Math.floor((s - 1) / 1.25));
    fills.forEach(function (f, i) {
      f.style.width = level >= i ? '100%' : '0%';
      f.style.background = level >= 0 ? levels[level].color : '#e5e5e5';
    });
    if (level < 0) {
      label.textContent = '尚未输入';
      label.style.color = '#a3a3a3';
    } else {
      label.textContent = '强度：' + levels[level].label;
      label.style.color = levels[level].color;
    }
    scoreEl.textContent = '得分 ' + s + ' / 5';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'search-suggest',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '搜索建议下拉',
    titleEn: 'Search Suggest',
    description: '输入关键词实时过滤建议，上下键移动高亮，回车或点击填入搜索框。',
    demoComponent: SearchSuggest,
    promptZh:
      '每输入一个字符即按包含关系实时过滤建议列表，列表在 160ms 内从透明度 0、y 偏移 -6px 淡入；按 ↓ / ↑ 键时高亮项以 100ms 步进移动，背景变为 #f0f9ff；按回车或点击某项时将其填入搜索框并收起列表；有内容时右侧出现清空叉。',
    promptEn:
      'Each keystroke filters suggestions live by substring match, and the list fades in within 160ms from opacity 0 and y -6px; pressing ↓ / ↑ moves the highlight in 100ms steps with a #f0f9ff background; pressing Enter or clicking an item fills the search box and closes the list; a clear × appears on the right while there is content.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .bar { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .bar:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; }
  .clear { flex: 0 0 20px; height: 20px; border: 0; border-radius: 50%; background: #f5f5f5; color: #737373; font-size: 10px; cursor: pointer; }
  .list { position: absolute; top: calc(100% + 6px); left: 0; right: 0; margin: 0; padding: 4px; list-style: none; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 160ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
  .list button { display: block; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: none; font-size: 14px; color: #404040; text-align: left; cursor: pointer; }
  .list button.hl { background: #f0f9ff; color: #0369a1; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="bar">
      <span style="color:#a3a3a3">&#8981;</span>
      <input id="q" type="text" placeholder="输入关键词，如“动效”">
      <button class="clear" id="clear" type="button" hidden>&#10005;</button>
    </div>
    <ul class="list" id="list" hidden></ul>
    <div class="status" id="status">试试输入“动效”或“搜索”</div>
  </div>
<script>
  var ALL = ['交互动效案例库', '交互设计规范', '交互原型工具', '动效曲线参考', '动效落地指南', '按钮按压反馈', '表单验证提示', '搜索框展开'];
  var q = document.getElementById('q');
  var list = document.getElementById('list');
  var clear = document.getElementById('clear');
  var status = document.getElementById('status');
  var active = 0;
  function render() {
    var v = q.value.trim();
    var items = ALL.filter(function (s) { return v && s.indexOf(v) >= 0; }).slice(0, 5);
    list.innerHTML = '';
    active = 0;
    if (!items.length) { list.hidden = true; status.textContent = v ? '没有匹配的建议' : '试试输入“动效”或“搜索”'; return; }
    list.hidden = false;
    items.forEach(function (s, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = s;
      if (i === active) b.classList.add('hl');
      b.addEventListener('click', function () { choose(s); });
      b.addEventListener('mouseenter', function () {
        active = i;
        list.querySelectorAll('button').forEach(function (el, j) { el.classList.toggle('hl', j === i); });
      });
      li.appendChild(b);
      list.appendChild(li);
    });
    status.textContent = '找到 ' + items.length + ' 条建议 · ↑↓ 移动，Enter 填入';
  }
  function choose(s) { q.value = s; list.hidden = true; clear.hidden = false; status.textContent = '已选：' + s; }
  q.addEventListener('input', function () { clear.hidden = !q.value; render(); });
  q.addEventListener('keydown', function (e) {
    var btns = list.querySelectorAll('button');
    if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(btns.length - 1, active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(0, active - 1); }
    else if (e.key === 'Enter' && btns[active]) { choose(btns[active].textContent); return; }
    else return;
    btns.forEach(function (el, j) { el.classList.toggle('hl', j === active); });
  });
  clear.addEventListener('click', function () { q.value = ''; clear.hidden = true; render(); q.focus(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'autocomplete-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '自动完成输入',
    titleEn: 'Autocomplete Input',
    description: '边输入边匹配城市名，匹配字高亮显示，点选后填入并收起列表。',
    demoComponent: AutocompleteInput,
    promptZh:
      '输入 1 个字即按包含关系实时匹配城市名，下拉列表在 160ms 内淡入展开，匹配到的字以 #0284c7 加粗高亮；鼠标悬停某项时背景变 #f0f9ff；点击某项后将其填入输入框并收起列表；无匹配时列表不出现，下方提示“没有匹配的城市”。',
    promptEn:
      'Typing one character live-matches city names by substring, and the dropdown fades in within 160ms with matched characters highlighted bold in #0284c7; hovering a row turns its background #f0f9ff; clicking a row fills the input and closes the list; with no match the list stays hidden and the footer says "No matching city".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .list { position: absolute; top: calc(100% + 6px); left: 0; right: 0; margin: 0; padding: 4px; list-style: none; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 160ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
  .list button { display: block; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: none; font-size: 14px; color: #404040; text-align: left; cursor: pointer; }
  .list button:hover { background: #f0f9ff; }
  .list b { color: #0284c7; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <input id="q" type="text" placeholder="输入城市名，如“上”" autocomplete="off">
    <ul class="list" id="list" hidden></ul>
    <div class="status" id="status">输入 1 个字即可自动补全</div>
  </div>
<script>
  var CITIES = ['北京', '上海', '深圳', '广州', '杭州', '成都', '武汉', '南京', '西安', '重庆', '苏州', '天津'];
  var q = document.getElementById('q');
  var list = document.getElementById('list');
  var status = document.getElementById('status');
  function render() {
    var v = q.value.trim();
    var items = CITIES.filter(function (c) { return v && c.indexOf(v) >= 0; }).slice(0, 6);
    list.innerHTML = '';
    if (!items.length) {
      list.hidden = true;
      status.textContent = v ? '没有匹配的城市' : '输入 1 个字即可自动补全';
      return;
    }
    list.hidden = false;
    items.forEach(function (city) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      var idx = city.indexOf(v);
      b.innerHTML = city.slice(0, idx) + '<b>' + city.slice(idx, idx + v.length) + '</b>' + city.slice(idx + v.length);
      b.addEventListener('mousedown', function () { q.value = city; list.hidden = true; status.textContent = '已选城市：' + city; });
      li.appendChild(b);
      list.appendChild(li);
    });
    status.textContent = '匹配到 ' + items.length + ' 个城市';
  }
  q.addEventListener('input', render);
  q.addEventListener('blur', function () { setTimeout(function () { list.hidden = true; }, 120); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'quantity-stepper',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '数量步进器',
    titleEn: 'Quantity Stepper',
    description: '点 − / ＋ 以 1 增减数量，数字纵向滚动翻页，到上下限按钮变灰禁用。',
    demoComponent: QuantityStepper,
    promptZh:
      '点击 ＋ 或 − 时数量在 1–9 之间增减，中央数字以 spring(stiffness:500, damping:30) 从上方（增加）或下方（减少）滑入，旧数字同时滑出；小计金额实时按单价 ¥29 更新；到达 1 或 9 时对应按钮透明度降到 0.3 并禁用。',
    promptEn:
      'Tapping ＋ or − changes the quantity between 1–9; the center number slides in from above (increase) or below (decrease) with spring(stiffness:500, damping:30) while the old number slides out; the subtotal updates live at ¥29 each; at 1 or 9 the corresponding button fades to 0.3 opacity and disables.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; align-items: center; gap: 12px; }
  .step { width: 40px; height: 40px; border: 1px solid #d4d4d4; border-radius: 50%; background: #fff; font-size: 18px; color: #404040; cursor: pointer; transition: transform 120ms ease, opacity 150ms ease; }
  .step:active { transform: scale(.88); }
  .step:disabled { opacity: .3; cursor: not-allowed; }
  .num { width: 48px; height: 40px; overflow: hidden; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; }
  .num span { display: flex; align-items: center; justify-content: center; height: 40px; font-size: 18px; font-weight: 700; font-variant-numeric: tabular-nums; animation: slide 250ms cubic-bezier(.34,1.3,.64,1); }
  .num span.up { animation-name: slideUp; }
  .num span.down { animation-name: slideDown; }
  @keyframes slideUp { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
  @keyframes slideDown { from { transform: translateY(-24px); opacity: 0; } to { transform: none; opacity: 1; } }
  .status { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="row">
      <button class="step" id="minus" type="button" aria-label="减少数量">&minus;</button>
      <div class="num"><span id="num">2</span></div>
      <button class="step" id="plus" type="button" aria-label="增加数量">+</button>
    </div>
    <div class="status" id="status"></div>
  </div>
<script>
  var count = 2, MIN = 1, MAX = 9, PRICE = 29;
  var num = document.getElementById('num');
  var minus = document.getElementById('minus');
  var plus = document.getElementById('plus');
  var status = document.getElementById('status');
  function paint(dir) {
    num.textContent = count;
    num.className = dir > 0 ? 'up' : 'down';
    minus.disabled = count <= MIN;
    plus.disabled = count >= MAX;
    status.textContent = '单价 ¥' + PRICE + ' · 小计 ¥' + (count * PRICE) + ' · 范围 ' + MIN + '–' + MAX + ' 件';
  }
  minus.addEventListener('click', function () { if (count > MIN) { count--; paint(-1); } });
  plus.addEventListener('click', function () { if (count < MAX) { count++; paint(1); } });
  paint(1);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'switch-form-item',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '开关表单项',
    titleEn: 'Switch Form Item',
    description: '表单行右侧带开关，开启时滑块右移变蓝，底部汇总已开启项数。',
    demoComponent: SwitchFormItem,
    promptZh:
      '点击行右侧开关时，圆形滑块以 spring(stiffness:500, damping:32) 在 200ms 内从左滑到右，轨道背景从 #d4d4d4 变为 #0ea5e9；再次点击滑回左侧并恢复灰色；每行开关独立，底部实时汇总“已开启 N / 3 项”。',
    promptEn:
      'Tapping a row switch slides the knob from left to right within 200ms with spring(stiffness:500, damping:32) while the track turns from #d4d4d4 to #0ea5e9; tapping again slides it back and restores gray; each row toggles independently, and the footer live-tallies "N / 3 enabled".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 300px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; }
  .row + .row { border-top: 1px solid #f5f5f5; }
  .row b { display: block; font-size: 14px; font-weight: 500; }
  .row small { color: #a3a3a3; font-size: 12px; }
  .sw { position: relative; flex: 0 0 48px; height: 28px; border: 0; border-radius: 999px; background: #d4d4d4; cursor: pointer; transition: background 200ms ease; }
  .sw.on { background: #0ea5e9; }
  .knob { position: absolute; left: 4px; top: 4px; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: transform 200ms cubic-bezier(.34,1.3,.64,1); }
  .sw.on .knob { transform: translateX(20px); }
  .status { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card"></div>
    <div class="status" id="status"></div>
  </div>
<script>
  var items = [
    { key: 'notify', label: '新消息通知', hint: '开启后收到订单与活动提醒', on: true },
    { key: 'sound', label: '提示音', hint: '通知到达时播放提示音', on: false },
    { key: 'auto', label: '自动同步', hint: '每小时自动同步一次数据', on: true }
  ];
  var card = document.getElementById('card');
  var status = document.getElementById('status');
  function render() {
    card.innerHTML = '';
    items.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'row';
      var text = document.createElement('div');
      var b = document.createElement('b');
      b.textContent = item.label;
      var s = document.createElement('small');
      s.textContent = item.hint;
      text.appendChild(b);
      text.appendChild(s);
      var sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'sw' + (item.on ? ' on' : '');
      sw.setAttribute('role', 'switch');
      sw.setAttribute('aria-checked', item.on);
      sw.setAttribute('aria-label', item.label);
      var knob = document.createElement('span');
      knob.className = 'knob';
      sw.appendChild(knob);
      sw.addEventListener('click', function () {
        item.on = !item.on;
        render();
      });
      row.appendChild(text);
      row.appendChild(sw);
      card.appendChild(row);
    });
    var n = items.filter(function (i) { return i.on; }).length;
    status.textContent = '已开启 ' + n + ' / ' + items.length + ' 项';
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
    id: 'multi-select-tags',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '多选标签组',
    titleEn: 'Multi-Select Tags',
    description: '点标签切换选中态，选中标签变蓝并上浮 2px，底部汇总已选标签。',
    demoComponent: MultiSelectTags,
    promptZh:
      '点击标签时在 150ms 内切换选中态：选中时背景变为 #0ea5e9、文字变白，并以 spring(stiffness:400, damping:22) 上浮 2px、带淡蓝阴影；取消时落回原位恢复白底灰字；底部实时更新“已选 N 个”与标签名列表。',
    promptEn:
      'Tapping a tag toggles it within 150ms: when selected, its background turns #0ea5e9 with white text and it lifts 2px with a light-blue shadow using spring(stiffness:400, damping:22); deselecting drops it back to white with gray text; the footer live-updates the count and the selected tag names.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; width: 300px; }
  .tag { padding: 6px 14px; border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; font-size: 14px; color: #404040; cursor: pointer; transition: all 150ms ease; }
  .tag:active { transform: scale(.9); }
  .tag.on { border-color: #0ea5e9; background: #0ea5e9; color: #fff; font-weight: 500; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(14,165,233,.35); }
  .status { margin-top: 14px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="row" id="row"></div>
    <div class="status" id="status"></div>
  </div>
<script>
  var TAGS = ['设计', '动效', '前端', '产品', '运营', '数据', '插画', '视频'];
  var selected = ['设计', '动效'];
  var row = document.getElementById('row');
  var status = document.getElementById('status');
  function render() {
    row.innerHTML = '';
    TAGS.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tag' + (selected.indexOf(t) >= 0 ? ' on' : '');
      b.textContent = t;
      b.addEventListener('click', function () {
        var i = selected.indexOf(t);
        if (i >= 0) selected.splice(i, 1); else selected.push(t);
        render();
      });
      row.appendChild(b);
    });
    status.textContent = '已选 ' + selected.length + ' 个：' + (selected.length ? selected.join('、') : '未选');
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
    id: 'rating-stars-input',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '星级评分输入',
    titleEn: 'Star Rating Input',
    description: '悬停预览星级，点击锁定，星星逐个放大弹入并变为金色。',
    demoComponent: RatingStarsInput,
    promptZh:
      '鼠标悬停到第 N 颗星时，前 N 颗星在 120ms 内变为金色 #f59e0b 并放大到 1.15；点击后锁定该星级，星星以 spring(stiffness:500, damping:18) 从 scale(0.6) 逐个弹入；移开鼠标后恢复到已锁定的星级；下方文字同步显示“ N 星 · 很差 / 一般 / 不错 / 很好 / 超棒”。',
    promptEn:
      'Hovering the Nth star turns the first N stars gold #f59e0b and scales them to 1.15 within 120ms; clicking locks that rating, with each star springing in from scale(0.6) using spring(stiffness:500, damping:18); moving the mouse away restores the locked rating; the label below updates as "N stars · Terrible / OK / Good / Great / Excellent".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .stars { display: flex; gap: 4px; justify-content: center; }
  .star { border: 0; background: none; padding: 0; font-size: 32px; line-height: 1; color: #d4d4d4; cursor: pointer; transition: transform 120ms ease, color 120ms ease; }
  .star:hover { transform: scale(1.15); }
  .star.on { color: #f59e0b; }
  .star.pop { animation: pop 250ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(.6); } to { transform: scale(1); } }
  .status { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="stars" id="stars"></div>
    <div class="status" id="status"></div>
  </div>
<script>
  var LABELS = ['很差', '一般', '不错', '很好', '超棒'];
  var value = 4, hover = 0;
  var starsEl = document.getElementById('stars');
  var status = document.getElementById('status');
  function paint() {
    var shown = hover || value;
    var btns = starsEl.querySelectorAll('.star');
    btns.forEach(function (b, i) { b.classList.toggle('on', i < shown); });
    status.textContent = shown ? shown + ' 星 · ' + LABELS[shown - 1] : '点一颗星打分，悬停可预览';
  }
  for (var n = 1; n <= 5; n++) {
    (function (star) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'star';
      b.textContent = '★';
      b.setAttribute('aria-label', '评 ' + star + ' 星');
      b.addEventListener('mouseenter', function () { hover = star; paint(); });
      b.addEventListener('mouseleave', function () { hover = 0; paint(); });
      b.addEventListener('click', function () {
        value = star;
        b.classList.remove('pop');
        void b.offsetWidth;
        b.classList.add('pop');
        paint();
      });
      starsEl.appendChild(b);
    })(n);
  }
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dual-range-slider',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '双滑块区间选择',
    titleEn: 'Dual Range Slider',
    description: '两个滑块分别定下限与上限，中间区间高亮蓝条，数值实时回填。',
    demoComponent: DualRangeSlider,
    promptZh:
      '拖动左侧滑块改下限、右侧滑块改上限，两滑块最小间距 ¥50，互相顶住不交叉；两滑块之间的轨道段实时显示为 #0ea5e9 蓝条，其余段为 #e5e5e5；上方两个蓝色数值牌实时同步显示当前下限与上限。',
    promptEn:
      'Dragging the left thumb sets the minimum and the right thumb the maximum, with a ¥50 minimum gap so they cannot cross; the track segment between them fills live in #0ea5e9 while the rest stays #e5e5e5; two blue value chips above update in real time with the current min and max.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .vals { display: flex; justify-content: space-between; margin-bottom: 16px; }
  .chip { background: #0ea5e9; color: #fff; padding: 4px 10px; border-radius: 8px; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .track { position: relative; height: 8px; }
  .rail { position: absolute; inset: 0; border-radius: 999px; background: #e5e5e5; }
  .fill { position: absolute; top: 0; height: 8px; border-radius: 999px; background: #0ea5e9; }
  input[type="range"] { position: absolute; inset: -6px 0; width: 100%; -webkit-appearance: none; appearance: none; background: transparent; pointer-events: none; margin: 0; }
  input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 2px solid #0ea5e9; box-shadow: 0 1px 4px rgba(0,0,0,.2); pointer-events: auto; cursor: pointer; }
  input[type="range"]::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 2px solid #0ea5e9; pointer-events: auto; cursor: pointer; }
  .status { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="vals"><span class="chip" id="lowChip">¥200</span><span class="chip" id="highChip">¥750</span></div>
    <div class="track">
      <div class="rail"></div>
      <div class="fill" id="fill"></div>
      <input type="range" id="low" min="0" max="1000" step="10" value="200" aria-label="最低价">
      <input type="range" id="high" min="0" max="1000" step="10" value="750" aria-label="最高价">
    </div>
    <div class="status">拖动两个圆点调整区间，最小间距 ¥50</div>
  </div>
<script>
  var low = document.getElementById('low');
  var high = document.getElementById('high');
  var fill = document.getElementById('fill');
  var lowChip = document.getElementById('lowChip');
  var highChip = document.getElementById('highChip');
  function paint() {
    var l = Number(low.value), h = Number(high.value);
    fill.style.left = (l / 10) + '%';
    fill.style.width = ((h - l) / 10) + '%';
    lowChip.textContent = '¥' + l;
    highChip.textContent = '¥' + h;
  }
  low.addEventListener('input', function () {
    if (Number(low.value) > Number(high.value) - 50) low.value = Number(high.value) - 50;
    paint();
  });
  high.addEventListener('input', function () {
    if (Number(high.value) < Number(low.value) + 50) high.value = Number(low.value) + 50;
    paint();
  });
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'credit-card-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '信用卡号输入',
    titleEn: 'Credit Card Input',
    description: '每 4 位自动加空格分组，并按卡号前缀识别 Visa / Mastercard / 银联。',
    demoComponent: CreditCardInput,
    promptZh:
      '输入数字时自动按每 4 位一组加空格，最多 16 位；卡片预览区的号码实时同步更新，未输入时显示 •••• 占位；根据首位数字识别卡组织：4 开头为 Visa、5 开头为 Mastercard、62 开头为银联、3 开头为 Amex，识别结果显示在卡片右上角。',
    promptEn:
      'Digits auto-group with a space every 4 characters, up to 16 digits; the card preview updates live, showing •••• placeholders while empty; the card brand is detected from the prefix: 4 for Visa, 5 for Mastercard, 62 for UnionPay, 3 for Amex, shown at the top-right of the card.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .card { padding: 16px; border-radius: 16px; background: linear-gradient(135deg, #262626, #171717); color: #fff; box-shadow: 0 8px 24px rgba(0,0,0,.25); }
  .card .top { display: flex; justify-content: space-between; font-size: 12px; color: #d4d4d4; }
  .brand { background: rgba(255,255,255,.15); padding: 2px 8px; border-radius: 6px; font-weight: 600; color: #fff; }
  .num { margin-top: 16px; font-size: 18px; font-weight: 600; letter-spacing: 2px; font-variant-numeric: tabular-nums; }
  input { width: 100%; box-sizing: border-box; margin-top: 12px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; font-variant-numeric: tabular-nums; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="card">
      <div class="top"><span>信用卡</span><span class="brand" id="brand">未知卡组织</span></div>
      <div class="num" id="preview">•••• •••• •••• ••••</div>
      <div style="margin-top:12px;font-size:12px;color:#a3a3a3">持卡人 · CARD HOLDER</div>
    </div>
    <input id="input" type="text" inputmode="numeric" placeholder="输入 16 位卡号，自动按 4 位分组">
    <div class="status" id="status">已输入 0 / 16 位 · 试试以 4 或 5 开头</div>
  </div>
<script>
  var input = document.getElementById('input');
  var preview = document.getElementById('preview');
  var brand = document.getElementById('brand');
  var status = document.getElementById('status');
  input.addEventListener('input', function () {
    var digits = input.value.replace(/\\D/g, '').slice(0, 16);
    var grouped = digits.replace(/(\\d{4})(?=\\d)/g, '$1 ');
    input.value = grouped;
    preview.textContent = grouped || '•••• •••• •••• ••••';
    brand.textContent = digits.charAt(0) === '4' ? 'Visa'
      : digits.charAt(0) === '5' ? 'Mastercard'
      : digits.slice(0, 2) === '62' ? '银联'
      : digits.charAt(0) === '3' ? 'Amex' : '未知卡组织';
    status.textContent = '已输入 ' + digits.length + ' / 16 位 · 试试以 4 或 5 开头';
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'phone-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '电话号码输入',
    titleEn: 'Phone Number Input',
    description: '左侧区号下拉 + 右侧号码输入，号码按 3-4-4 自动分组，满 11 位变绿。',
    demoComponent: PhoneInput,
    promptZh:
      '左侧下拉切换国家区号（+86 / +852 / +886 / +1 / +81），右侧输入号码时自动按 3-4-4 分组，最多 11 位；输入不足 11 位时边框变红提示，满 11 位时边框变绿并带淡绿光晕，下方显示“号码格式正确”。',
    promptEn:
      'The left dropdown switches the country code (+86 / +852 / +886 / +1 / +81); typing in the right field auto-groups the number as 3-4-4, up to 11 digits; under 11 digits the border turns red, and at exactly 11 digits it turns green with a light-green glow and the footer shows "Valid number".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; gap: 8px; width: 300px; }
  select { flex: 0 0 108px; padding: 10px 8px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input { flex: 1; min-width: 0; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; font-variant-numeric: tabular-nums; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input.err { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,.15); }
  input.ok { border-color: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,.15); }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="row">
      <select id="area" aria-label="国家区号">
        <option value="+86">+86 中国大陆</option>
        <option value="+852">+852 中国香港</option>
        <option value="+886">+886 中国台湾</option>
        <option value="+1">+1 美国</option>
        <option value="+81">+81 日本</option>
      </select>
      <input id="num" type="text" inputmode="tel" placeholder="输入 11 位手机号">
    </div>
    <div class="status" id="status">已输入 0 / 11 位</div>
  </div>
<script>
  var area = document.getElementById('area');
  var num = document.getElementById('num');
  var status = document.getElementById('status');
  function paint() {
    var digits = num.value.replace(/\\D/g, '').slice(0, 11);
    num.value = digits.replace(/(\\d{3})(\\d{0,4})(\\d{0,4})/, function (m, a, b, c) {
      return [a, b, c].filter(Boolean).join(' ');
    });
    num.classList.toggle('err', digits.length > 0 && digits.length < 11);
    num.classList.toggle('ok', digits.length === 11);
    status.textContent = digits.length === 11
      ? '✓ 号码格式正确：' + area.value + ' ' + num.value
      : '已输入 ' + digits.length + ' / 11 位';
  }
  num.addEventListener('input', paint);
  area.addEventListener('change', paint);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'email-suffix-suggest',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '邮箱后缀补全',
    titleEn: 'Email Suffix Suggest',
    description: '输入 @ 后弹出常用域名后缀，点选自动补全，域名部分高亮显示。',
    demoComponent: EmailSuffixSuggest,
    promptZh:
      '输入 @ 后立即在 160ms 内淡入弹出 6 个常用域名后缀（qq.com、163.com、gmail.com 等），并按已输入的后缀字母实时过滤；点选某项后补全为“用户名@域名”并收起列表，域名部分以 #0284c7 高亮；删除 @ 后列表消失。',
    promptEn:
      'Typing @ immediately fades in 6 common domain suffixes (qq.com, 163.com, gmail.com, etc.) within 160ms, filtered live by the letters typed after @; picking one completes the address as "user@domain" and closes the list, with the domain highlighted in #0284c7; deleting @ hides the list.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .list { position: absolute; top: calc(100% + 6px); left: 0; right: 0; margin: 0; padding: 4px; list-style: none; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 160ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
  .list button { display: block; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: none; font-size: 14px; color: #404040; text-align: left; cursor: pointer; }
  .list button:hover { background: #f0f9ff; }
  .list b { color: #0284c7; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <input id="email" type="text" placeholder="输入邮箱，输 @ 看后缀补全" autocomplete="off">
    <ul class="list" id="list" hidden></ul>
    <div class="status" id="status">先输入用户名，再输入 @</div>
  </div>
<script>
  var DOMAINS = ['qq.com', '163.com', 'gmail.com', 'outlook.com', 'foxmail.com', '126.com'];
  var input = document.getElementById('email');
  var list = document.getElementById('list');
  var status = document.getElementById('status');
  function render() {
    var v = input.value;
    var at = v.indexOf('@');
    list.innerHTML = '';
    if (at < 0 || at === 0) {
      list.hidden = true;
      status.textContent = at >= 0 ? '先输入用户名，再输入 @' : '先输入用户名，再输入 @';
      return;
    }
    var prefix = v.slice(0, at);
    var typed = v.slice(at + 1);
    var items = DOMAINS.filter(function (d) { return d.indexOf(typed) === 0; });
    if (!items.length) { list.hidden = true; status.textContent = '没有匹配的域名后缀'; return; }
    list.hidden = false;
    items.forEach(function (d) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = prefix + '<b>@' + d + '</b>';
      b.addEventListener('mousedown', function () {
        input.value = prefix + '@' + d;
        list.hidden = true;
        status.textContent = '已补全：' + input.value;
      });
      li.appendChild(b);
      list.appendChild(li);
    });
    status.textContent = '已匹配 ' + items.length + ' 个域名后缀';
  }
  input.addEventListener('input', render);
  input.addEventListener('blur', function () { setTimeout(function () { list.hidden = true; }, 120); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'search-history',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '搜索历史记录',
    titleEn: 'Search History',
    description: '搜索过的词存为历史芯片，点芯片重新搜索，点 × 逐条删除或一键清空。',
    demoComponent: SearchHistory,
    promptZh:
      '按回车或点搜索后，关键词以 spring(stiffness:500, damping:25) 从 scale(0.8) 弹入历史区，重复词不重复记录并置顶，最多保留 6 条；点芯片把词填回搜索框；点芯片上的 × 时该芯片以 150ms 缩小淡出删除；点“清空全部”一次性清空所有历史。',
    promptEn:
      'On Enter or tapping Search, the keyword springs into the history area from scale(0.8) with spring(stiffness:500, damping:25); duplicates are moved to the top instead of repeated, capped at 6 items; tapping a chip fills the search box with it; tapping its × shrinks and fades it out in 150ms; "Clear all" removes every item at once.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .bar { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .bar:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; }
  .go { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 6px 12px; font-size: 12px; font-weight: 600; cursor: pointer; }
  .go:active { transform: scale(.95); }
  .head { display: flex; justify-content: space-between; margin-top: 12px; font-size: 12px; }
  .head button { border: 0; background: none; color: #a3a3a3; font-size: 12px; cursor: pointer; }
  .head button:hover { color: #ef4444; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .chip { display: flex; align-items: center; gap: 4px; padding: 4px 4px 4px 12px; border: 1px solid #e5e5e5; border-radius: 999px; background: #fff; font-size: 12px; color: #404040; animation: pop 200ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .chip .x { width: 16px; height: 16px; border: 0; border-radius: 50%; background: #f5f5f5; color: #737373; font-size: 9px; cursor: pointer; }
  .chip .x:hover { background: #fee2e2; color: #dc2626; }
</style>
</head>
<body>
  <div class="box">
    <div class="bar">
      <span style="color:#a3a3a3">&#8981;</span>
      <input id="q" type="text" placeholder="搜索后会记入历史">
      <button class="go" id="go" type="button">搜索</button>
    </div>
    <div class="head"><span style="font-weight:600;color:#737373">搜索历史</span><button id="clearAll" type="button">清空全部</button></div>
    <div class="chips" id="chips"></div>
  </div>
<script>
  var history = ['动效曲线', '弹簧参数', '表单验证'];
  var q = document.getElementById('q');
  var chips = document.getElementById('chips');
  function render() {
    chips.innerHTML = '';
    if (!history.length) {
      chips.innerHTML = '<span style="font-size:12px;color:#a3a3a3">暂无搜索历史</span>';
      return;
    }
    history.forEach(function (h) {
      var c = document.createElement('span');
      c.className = 'chip';
      var label = document.createElement('button');
      label.type = 'button';
      label.textContent = h;
      label.style.cssText = 'border:0;background:none;padding:0;font-size:12px;color:#404040;cursor:pointer';
      label.addEventListener('click', function () { q.value = h; q.focus(); });
      var x = document.createElement('button');
      x.type = 'button';
      x.className = 'x';
      x.textContent = '✕';
      x.setAttribute('aria-label', '删除历史 ' + h);
      x.addEventListener('click', function () {
        history = history.filter(function (item) { return item !== h; });
        render();
      });
      c.appendChild(label);
      c.appendChild(x);
      chips.appendChild(c);
    });
  }
  function search() {
    var term = q.value.trim();
    if (!term) return;
    history = [term].concat(history.filter(function (h) { return h !== term; })).slice(0, 6);
    q.value = '';
    render();
  }
  document.getElementById('go').addEventListener('click', search);
  q.addEventListener('keydown', function (e) { if (e.key === 'Enter') search(); });
  document.getElementById('clearAll').addEventListener('click', function () { history = []; render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'amount-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '金额输入框',
    titleEn: 'Amount Input',
    description: '输入数字实时按千分位分组，带 ¥ 前缀，超单笔上限标红提示。',
    demoComponent: AmountInput,
    promptZh:
      '输入数字时实时按千分位加逗号分组（12,800），左侧固定显示 ¥ 前缀、右侧显示 CNY；下方大号金额实时同步；超过单笔上限 ¥100,000 时边框变红并带淡红光晕，提示文字变为“超出单笔上限”；仅允许输入数字。',
    promptEn:
      'Digits group live with thousand separators (12,800), with a fixed ¥ prefix on the left and CNY on the right; a large formatted amount below updates in sync; above the ¥100,000 single-transaction limit the border turns red with a light-red glow and the note becomes "Over the single-transaction limit"; only digits are accepted.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .field { display: flex; align-items: center; gap: 4px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .field:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .field.over { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,.15); }
  .field b { font-size: 14px; color: #737373; }
  .field small { color: #a3a3a3; font-size: 12px; }
  input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; font-variant-numeric: tabular-nums; }
  .big { margin-top: 10px; padding: 10px; border-radius: 12px; background: #f5f5f5; text-align: center; font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .note { margin-top: 8px; text-align: center; font-size: 12px; color: #737373; }
  .note.over { color: #ef4444; font-weight: 600; }
</style>
</head>
<body>
  <div class="box">
    <div class="field" id="field"><b>¥</b><input id="amount" type="text" inputmode="numeric" placeholder="输入金额"><small>CNY</small></div>
    <div class="big" id="big">¥12,800</div>
    <div class="note" id="note">格式化后实时同步 · 单笔上限 ¥100,000</div>
  </div>
<script>
  var MAX = 100000;
  var amount = document.getElementById('amount');
  var big = document.getElementById('big');
  var note = document.getElementById('note');
  var field = document.getElementById('field');
  amount.value = '12800';
  function paint() {
    var digits = amount.value.replace(/\\D/g, '').slice(0, 7);
    amount.value = digits;
    var num = digits ? Number(digits) : 0;
    var formatted = num.toLocaleString('en-US');
    big.textContent = '¥' + formatted;
    var over = num > MAX;
    field.classList.toggle('over', over);
    note.classList.toggle('over', over);
    note.textContent = over ? '超出单笔上限 ¥100,000' : '格式化后：¥' + formatted;
  }
  amount.addEventListener('input', paint);
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'agreement-checkbox',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '协议勾选',
    titleEn: 'Agreement Checkbox',
    description: '勾选服务协议后提交按钮才可用，未勾选点提交时复选框抖动提示。',
    demoComponent: AgreementCheckbox,
    promptZh:
      '未勾选协议时提交按钮为灰色禁用态；点击复选框时对勾以 spring(stiffness:500, damping:18) 从 scale(0) 弹入，框体变蓝，提交按钮同时变蓝可用；未勾选就点提交时，复选框在 400ms 内按 x 位移 [0, -8, 8, -5, 5, 0] 抖动一次提醒。',
    promptEn:
      'Without agreement the submit button stays gray and disabled; tapping the checkbox springs the check mark in from scale(0) with spring(stiffness:500, damping:18), turns the box blue, and enables the blue submit button; tapping submit while unchecked shakes the checkbox once in 400ms following x keyframes [0, -8, 8, -5, 5, 0].',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 300px; box-sizing: border-box; padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; }
  .card b { font-size: 14px; }
  .card p { margin: 4px 0 0; font-size: 12px; line-height: 1.7; color: #737373; }
  .agree { display: flex; align-items: flex-start; gap: 8px; margin-top: 16px; border: 0; background: none; padding: 0; text-align: left; font-size: 12px; line-height: 1.7; color: #525252; cursor: pointer; }
  .agree a { color: #0284c7; font-weight: 500; }
  .box { flex: 0 0 20px; height: 20px; border: 2px solid #d4d4d4; border-radius: 6px; background: #fff; color: #fff; font-size: 12px; display: grid; place-items: center; transition: all 150ms ease; }
  .agree.on .box { border-color: #0ea5e9; background: #0ea5e9; }
  .agree.on .box span { animation: pop 200ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { transform: scale(0); } to { transform: scale(1); } }
  .agree.shake { animation: shake 400ms ease-in-out; }
  @keyframes shake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-8px); } 40% { transform: translateX(8px); } 60% { transform: translateX(-5px); } 80% { transform: translateX(5px); } }
  .btn { width: 100%; margin-top: 16px; border: 0; border-radius: 999px; background: #d4d4d4; color: #fff; padding: 10px; font: 600 13px/1 system-ui; cursor: not-allowed; transition: background 200ms ease; }
  .btn.on { background: #0ea5e9; cursor: pointer; }
  .btn.on:active { transform: scale(.97); }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="card">
      <b>注册账号</b>
      <p>创建账号即表示你已阅读并同意相关条款。</p>
      <button class="agree" id="agree" type="button">
        <span class="box"><span id="tick" hidden>✓</span></span>
        <span>我已阅读并同意<a>《服务协议》</a>与<a>《隐私政策》</a></span>
      </button>
      <button class="btn" id="submit" type="button">请先勾选协议</button>
    </div>
    <div class="status" id="status">未勾选时点提交，复选框会抖动提醒</div>
  </div>
<script>
  var agreed = false;
  var agree = document.getElementById('agree');
  var tick = document.getElementById('tick');
  var submit = document.getElementById('submit');
  var status = document.getElementById('status');
  function paint() {
    agree.classList.toggle('on', agreed);
    tick.hidden = !agreed;
    submit.classList.toggle('on', agreed);
    submit.textContent = agreed ? '创建账号' : '请先勾选协议';
    status.textContent = agreed ? '已同意协议，可以提交' : '未勾选时点提交，复选框会抖动提醒';
  }
  agree.addEventListener('click', function () { agreed = !agreed; paint(); });
  submit.addEventListener('click', function () {
    if (agreed) { status.textContent = '✓ 已提交注册'; return; }
    agree.classList.remove('shake');
    void agree.offsetWidth;
    agree.classList.add('shake');
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'select-all-checkbox',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '全选复选框',
    titleEn: 'Select All Checkbox',
    description: '全选框随子项状态在未选 / 半选 / 全选之间切换，半选显示横线。',
    demoComponent: SelectAllCheckbox,
    promptZh:
      '点全选框时全部子项在 150ms 内同步勾选或取消；只选部分子项时全选框变为半选态，显示横线“–”而非对勾；子项逐个点选满后全选框自动变为全选态；顶部实时显示“已选 N / 4”。',
    promptEn:
      'Tapping the master checkbox checks or unchecks all children in sync within 150ms; with only some children checked it shows an indeterminate state with a "–" dash instead of a check; checking every child manually flips it to fully checked; the header live-shows "N / 4 selected".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 300px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; overflow: hidden; }
  .row { display: flex; align-items: center; gap: 10px; width: 100%; box-sizing: border-box; padding: 10px 16px; border: 0; background: none; text-align: left; font-size: 14px; cursor: pointer; }
  .row:hover { background: #fafafa; }
  .row.head { border-bottom: 1px solid #f5f5f5; font-weight: 600; }
  .box { flex: 0 0 20px; height: 20px; border: 2px solid #d4d4d4; border-radius: 6px; background: #fff; color: #fff; font-size: 12px; display: grid; place-items: center; transition: all 150ms ease; }
  .box.on, .box.half { border-color: #0ea5e9; background: #0ea5e9; }
  .count { margin-left: auto; font-size: 12px; color: #a3a3a3; font-weight: 400; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="card" id="card"></div>
    <div class="status" id="status"></div>
  </div>
<script>
  var ITEMS = ['设计稿.pdf', '原型图.fig', '动效参考.mp4', '需求文档.docx'];
  var checked = ['设计稿.pdf'];
  var card = document.getElementById('card');
  var status = document.getElementById('status');
  function boxEl(state) {
    var s = document.createElement('span');
    s.className = 'box' + (state === 'on' ? ' on' : state === 'half' ? ' half' : '');
    s.textContent = state === 'on' ? '✓' : state === 'half' ? '–' : '';
    return s;
  }
  function render() {
    card.innerHTML = '';
    var all = checked.length === ITEMS.length;
    var some = checked.length > 0 && !all;
    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'row head';
    head.appendChild(boxEl(all ? 'on' : some ? 'half' : 'off'));
    var t = document.createElement('span');
    t.textContent = '全选';
    head.appendChild(t);
    var c = document.createElement('span');
    c.className = 'count';
    c.textContent = checked.length + ' / ' + ITEMS.length;
    head.appendChild(c);
    head.addEventListener('click', function () {
      checked = all ? [] : ITEMS.slice();
      render();
    });
    card.appendChild(head);
    ITEMS.forEach(function (item) {
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'row';
      row.appendChild(boxEl(checked.indexOf(item) >= 0 ? 'on' : 'off'));
      var label = document.createElement('span');
      label.textContent = item;
      row.appendChild(label);
      row.addEventListener('click', function () {
        var i = checked.indexOf(item);
        if (i >= 0) checked.splice(i, 1); else checked.push(item);
        render();
      });
      card.appendChild(row);
    });
    status.textContent = all ? '已全选' : some ? '已选部分（半选态）' : '未选任何文件';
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
    id: 'prefix-suffix-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '前后缀输入框',
    titleEn: 'Prefix Suffix Input',
    description: '前缀固定显示域名或货币符号，后缀带单位切换，输入区自动适配宽度。',
    demoComponent: PrefixSuffixInput,
    promptZh:
      '输入框左侧固定显示 https:// 前缀、右侧固定显示 .com 后缀，中间输入区只接受字母数字与横线；第二组输入框左侧为“身高”标签，右侧单位可在 cm / m / km 之间切换；聚焦任一组时整组边框在 150ms 内变 #0ea5e9 并带 3px 淡蓝光晕；下方实时拼接显示完整网址与身高。',
    promptEn:
      'The first field has a fixed https:// prefix and .com suffix, accepting only letters, digits and hyphens in between; the second field has a "身高" label on the left and a cm / m / km unit switcher on the right; focusing either group turns its border #0ea5e9 with a 3px light-blue glow within 150ms; the footer live-assembles the full URL and height.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .group { display: flex; align-items: center; overflow: hidden; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; margin-bottom: 12px; transition: border-color 150ms ease, box-shadow 150ms ease; }
  .group:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .affix { padding: 10px 12px; background: #f5f5f5; font-size: 14px; color: #737373; white-space: nowrap; }
  input { flex: 1; min-width: 0; padding: 10px 8px; border: 0; outline: 0; font-size: 14px; }
  select { border: 0; background: #f5f5f5; padding: 10px 8px; font-size: 14px; color: #525252; outline: none; cursor: pointer; }
  .status { text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="group"><span class="affix">https://</span><input id="url" type="text" value="my-site" placeholder="输入域名"><span class="affix">.com</span></div>
    <div class="group">
      <span class="affix">身高</span>
      <input id="len" type="text" inputmode="numeric" value="180" placeholder="输入数字">
      <select id="unit" aria-label="长度单位"><option>cm</option><option>m</option><option>km</option></select>
    </div>
    <div class="status" id="status"></div>
  </div>
<script>
  var url = document.getElementById('url');
  var len = document.getElementById('len');
  var unit = document.getElementById('unit');
  var status = document.getElementById('status');
  function paint() {
    status.textContent = '网址：https://' + (url.value || '…') + '.com · 身高：' + (len.value || '—') + unit.value;
  }
  url.addEventListener('input', function () {
    url.value = url.value.replace(/[^a-zA-Z0-9-]/g, '');
    paint();
  });
  len.addEventListener('input', function () {
    len.value = len.value.replace(/\\D/g, '').slice(0, 4);
    paint();
  });
  unit.addEventListener('change', paint);
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'masked-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '掩码输入框',
    titleEn: 'Masked Input',
    description: '输入身份证号时中间 8 位实时显示为星号，仅首尾可见，聚焦才显示原始输入。',
    demoComponent: MaskedInput,
    promptZh:
      '输入 18 位身份证号时，第 7–14 位实时显示为 8 个星号，仅保留前 6 位与后 4 位可见；点击聚焦时临时显示原始输入，失焦后立即恢复掩码；下方实时显示已输入位数与完整掩码结果。',
    promptEn:
      'While typing an 18-digit ID number, digits 7–14 show live as 8 asterisks, keeping only the first 6 and last 4 visible; focusing the field temporarily reveals the raw input, and blurring restores the mask at once; the footer live-shows the typed count and the fully masked result.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  label { display: block; margin-bottom: 6px; font-size: 12px; font-weight: 600; color: #737373; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; letter-spacing: 1px; outline: none; font-variant-numeric: tabular-nums; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .row { display: flex; justify-content: space-between; margin-top: 8px; font-size: 12px; color: #a3a3a3; }
  .row .on { color: #0284c7; font-weight: 600; }
  .mask { margin-top: 8px; padding: 8px 12px; border-radius: 8px; background: #f5f5f5; text-align: center; font-size: 12px; color: #525252; }
</style>
</head>
<body>
  <div class="box">
    <label>身份证号</label>
    <input id="idnum" type="text" inputmode="numeric" value="110101199001011234" placeholder="输入 18 位身份证号">
    <div class="row"><span id="count"></span><span id="hint">失焦：中间 8 位已掩码</span></div>
    <div class="mask" id="mask"></div>
  </div>
<script>
  var input = document.getElementById('idnum');
  var count = document.getElementById('count');
  var hint = document.getElementById('hint');
  var mask = document.getElementById('mask');
  var focused = false;
  function masked(digits) {
    if (digits.length <= 6) return digits;
    var mid = '********'.slice(0, Math.min(8, digits.length - 6));
    return digits.slice(0, 6) + mid + digits.slice(14);
  }
  function paint() {
    var digits = input.value.replace(/\\D/g, '').slice(0, 18);
    input.value = focused ? digits : masked(digits);
    count.textContent = '已输入 ' + digits.length + ' / 18 位';
    mask.textContent = '掩码后：' + (masked(digits) || '—');
    hint.textContent = focused ? '聚焦中：显示原始输入' : '失焦：中间 8 位已掩码';
    hint.className = focused ? 'on' : '';
  }
  input.addEventListener('input', paint);
  input.addEventListener('focus', function () { focused = true; paint(); });
  input.addEventListener('blur', function () { focused = false; paint(); });
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'mention-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '提及输入框',
    titleEn: 'Mention Input',
    description: '输入 @ 弹出成员列表，点选插入蓝色 @提及，提及以整体芯片显示。',
    demoComponent: MentionInput,
    promptZh:
      '输入 @ 后成员列表在 160ms 内淡入展开，并按 @ 后已输入的字实时过滤；点选成员后插入“@姓名 ”并收起列表，已插入的提及以 #e0f2fe 浅蓝底、#0369a1 蓝字整体高亮显示；继续输入普通文字时提及样式保持不变。',
    promptEn:
      'Typing @ fades the member list in within 160ms, filtered live by the characters after @; picking a member inserts "@Name " and closes the list, and inserted mentions render as a whole in light blue #e0f2fe with #0369a1 text; typing normal text afterwards leaves the mention styling intact.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .box { border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; padding: 10px 12px; }
  .box:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .view { min-height: 24px; font-size: 14px; line-height: 1.7; }
  .view .m { background: #e0f2fe; color: #0369a1; border-radius: 4px; padding: 0 4px; font-weight: 500; }
  textarea { width: 100%; box-sizing: border-box; margin-top: 4px; border: 0; outline: 0; font: 14px/1.7 system-ui; resize: none; }
  .list { position: absolute; top: calc(100% + 6px); left: 0; right: 0; margin: 0; padding: 4px; list-style: none; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 160ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
  .list button { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: none; font-size: 14px; color: #404040; text-align: left; cursor: pointer; }
  .list button:hover { background: #f0f9ff; }
  .av { flex: 0 0 24px; height: 24px; border-radius: 50%; background: #e0f2fe; color: #0369a1; display: grid; place-items: center; font-size: 12px; font-weight: 600; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="box">
      <div class="view" id="view"></div>
      <textarea id="ta" rows="2" placeholder="输入 @ 提及同事">大家好，</textarea>
    </div>
    <ul class="list" id="list" hidden></ul>
    <div class="status">输入 @ 弹出成员列表，点选插入提及</div>
  </div>
<script>
  var MEMBERS = ['小明', '小红', '阿强', '莉莉', '大伟', '小美'];
  var ta = document.getElementById('ta');
  var view = document.getElementById('view');
  var list = document.getElementById('list');
  function paint() {
    var v = ta.value;
    view.innerHTML = '';
    v.split(/(@[^\\s@]+)/g).forEach(function (p) {
      var s = document.createElement('span');
      if (p.charAt(0) === '@') s.className = 'm';
      s.textContent = p || ' ';
      view.appendChild(s);
    });
    var at = v.lastIndexOf('@');
    var query = at >= 0 ? v.slice(at + 1) : '';
    var show = at >= 0 && !/\\s/.test(query);
    var items = MEMBERS.filter(function (m) { return show && m.indexOf(query) >= 0; });
    list.innerHTML = '';
    if (!items.length) { list.hidden = true; return; }
    list.hidden = false;
    items.forEach(function (m) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      var av = document.createElement('span');
      av.className = 'av';
      av.textContent = m.charAt(0);
      b.appendChild(av);
      b.appendChild(document.createTextNode(m));
      b.addEventListener('mousedown', function () {
        ta.value = v.slice(0, at) + '@' + m + ' ' + v.slice(at + 1 + query.length);
        paint();
        ta.focus();
      });
      li.appendChild(b);
      list.appendChild(li);
    });
  }
  ta.addEventListener('input', paint);
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'voice-input-button',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '语音输入按钮',
    titleEn: 'Voice Input Button',
    description: '按住录音，波形条随时间跳动，松开后模拟识别出文字填入输入框。',
    demoComponent: VoiceInputButton,
    promptZh:
      '按住圆形按钮开始录音：按钮在 800ms 周期内以 scale(1 → 1.08 → 1) 呼吸缩放，下方 7 根波形条以 0.7–1.05s 的不同周期上下跳动，计时逐秒增加；松开后停止录音并模拟识别出一句文字填入输入框，波形与呼吸同时停止。',
    promptEn:
      'Holding the round button starts recording: the button breathes at scale(1 → 1.08 → 1) on an 800ms cycle, 7 waveform bars below bounce up and down on staggered 0.7–1.05s cycles, and a timer counts up each second; releasing stops recording and simulates recognition by filling the input with a sentence, stopping the bars and breathing at once.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; text-align: center; }
  .field { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; text-align: left; }
  input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; }
  .mic { width: 64px; height: 64px; margin-top: 16px; border: 0; border-radius: 50%; background: #0ea5e9; color: #fff; font-size: 24px; cursor: pointer; box-shadow: 0 8px 20px rgba(14,165,233,.35); touch-action: none; user-select: none; }
  .mic.rec { background: #ef4444; box-shadow: 0 8px 20px rgba(239,68,68,.35); animation: breathe 800ms ease-in-out infinite; }
  @keyframes breathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
  .bars { display: flex; align-items: flex-end; justify-content: center; gap: 4px; height: 32px; margin-top: 12px; }
  .bar { width: 4px; height: 6px; border-radius: 999px; background: #f87171; }
  .rec .bar { animation: wave 700ms ease-in-out infinite alternate; }
  .bar:nth-child(2) { animation-duration: 800ms; }
  .bar:nth-child(3) { animation-duration: 900ms; }
  .bar:nth-child(4) { animation-duration: 750ms; }
  .bar:nth-child(5) { animation-duration: 950ms; }
  .bar:nth-child(6) { animation-duration: 850ms; }
  .bar:nth-child(7) { animation-duration: 1050ms; }
  @keyframes wave { from { height: 6px; } to { height: 28px; } }
  .status { margin-top: 10px; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box" id="box">
    <div class="field"><span style="color:#a3a3a3">&#8981;</span><input id="text" type="text" placeholder="按住下方按钮语音输入"></div>
    <button class="mic" id="mic" type="button" aria-label="按住说话">&#9834;</button>
    <div class="bars" id="bars" hidden>
      <span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span>
    </div>
    <div class="status" id="status">按住说话，松开识别</div>
  </div>
<script>
  var PHRASES = ['今天天气真不错', '帮我记一下开会时间', '搜索附近的咖啡店'];
  var mic = document.getElementById('mic');
  var bars = document.getElementById('bars');
  var status = document.getElementById('status');
  var text = document.getElementById('text');
  var box = document.getElementById('box');
  var timer = null, seconds = 0;
  function start() {
    seconds = 0;
    mic.classList.add('rec');
    box.classList.add('rec');
    bars.hidden = false;
    status.textContent = '正在录音 0s · 松开发送';
    timer = setInterval(function () {
      seconds++;
      status.textContent = '正在录音 ' + seconds + 's · 松开发送';
    }, 1000);
  }
  function stop() {
    if (!mic.classList.contains('rec')) return;
    clearInterval(timer);
    mic.classList.remove('rec');
    box.classList.remove('rec');
    bars.hidden = true;
    text.value = PHRASES[Math.floor(Math.random() * PHRASES.length)];
    status.textContent = '识别完成，已填入输入框';
  }
  mic.addEventListener('pointerdown', start);
  mic.addEventListener('pointerup', stop);
  mic.addEventListener('pointerleave', stop);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'multi-step-form',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '分步表单',
    titleEn: 'Multi-Step Form',
    description: '三步依次填写，顶部步骤条随进度推进，下一步前校验当前步内容。',
    demoComponent: MultiStepForm,
    promptZh:
      '共三步：基本信息 → 联系方式 → 完成确认；点击“下一步”时先校验当前步（姓名至少 2 字、手机号 11 位），不通过则在输入框下方显示红色错误文字，不跳转；通过后内容区在 200ms 内从右侧滑入下一页，顶部步骤圆点变为绿色对勾，连接线在 300ms 内填充为绿色。',
    promptEn:
      'Three steps: Basic info → Contact → Done; tapping "Next" validates the current step first (name ≥ 2 characters, phone exactly 11 digits) and shows a red error below the field without advancing if it fails; on success the content slides in from the right within 200ms, the step dot turns into a green check, and the connector fills green in 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .steps { display: flex; align-items: flex-start; margin-bottom: 16px; }
  .step { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .dot { width: 28px; height: 28px; border-radius: 50%; background: #e5e5e5; color: #737373; display: grid; place-items: center; font-size: 12px; font-weight: 600; transition: all 200ms ease; }
  .dot.cur { background: #0ea5e9; color: #fff; }
  .dot.done { background: #22c55e; color: #fff; }
  .step small { font-size: 11px; color: #a3a3a3; white-space: nowrap; }
  .line { flex: 1; height: 2px; margin: 14px 4px 0; background: #e5e5e5; border-radius: 999px; overflow: hidden; }
  .line i { display: block; height: 100%; width: 0; background: #22c55e; transition: width 300ms ease; }
  .page { animation: slide 200ms ease-out; }
  @keyframes slide { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: none; } }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .err { height: 16px; margin-top: 4px; font-size: 12px; color: #ef4444; }
  .done { padding: 12px; border-radius: 12px; background: #f0fdf4; color: #15803d; font-size: 14px; text-align: center; }
  .btns { display: flex; gap: 8px; margin-top: 8px; }
  .btn { flex: 1; border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; padding: 9px; font: 600 13px/1 system-ui; cursor: pointer; }
  .btn.primary { border-color: #0ea5e9; background: #0ea5e9; color: #fff; }
  .btn:active { transform: scale(.95); }
  .btn:disabled { opacity: .4; cursor: not-allowed; }
</style>
</head>
<body>
  <div class="box">
    <div class="steps" id="steps"></div>
    <div id="page"></div>
    <div class="err" id="err"></div>
    <div class="btns">
      <button class="btn" id="prev" type="button">上一步</button>
      <button class="btn primary" id="next" type="button">下一步</button>
    </div>
  </div>
<script>
  var STEPS = ['基本信息', '联系方式', '完成确认'];
  var step = 0;
  var name = '', phone = '';
  var stepsEl = document.getElementById('steps');
  var page = document.getElementById('page');
  var err = document.getElementById('err');
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  function render() {
    stepsEl.innerHTML = '';
    STEPS.forEach(function (label, i) {
      var s = document.createElement('div');
      s.className = 'step';
      var d = document.createElement('span');
      d.className = 'dot' + (i < step ? ' done' : i === step ? ' cur' : '');
      d.textContent = i < step ? '✓' : (i + 1);
      var t = document.createElement('small');
      t.textContent = label;
      s.appendChild(d);
      s.appendChild(t);
      stepsEl.appendChild(s);
      if (i < STEPS.length - 1) {
        var line = document.createElement('div');
        line.className = 'line';
        var fill = document.createElement('i');
        fill.style.width = i < step ? '100%' : '0%';
        line.appendChild(fill);
        stepsEl.appendChild(line);
      }
    });
    page.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'page';
    if (step === 0) {
      var a = document.createElement('input');
      a.type = 'text'; a.placeholder = '输入姓名'; a.value = name;
      a.addEventListener('input', function () { name = a.value; });
      wrap.appendChild(a);
    } else if (step === 1) {
      var b = document.createElement('input');
      b.type = 'text'; b.placeholder = '输入 11 位手机号'; b.value = phone; b.inputMode = 'tel';
      b.addEventListener('input', function () { phone = b.value.replace(/\\D/g, '').slice(0, 11); b.value = phone; });
      wrap.appendChild(b);
    } else {
      var d = document.createElement('div');
      d.className = 'done';
      d.textContent = '✓ 提交成功：' + name + ' · ' + phone;
      wrap.appendChild(d);
    }
    page.appendChild(wrap);
    prev.disabled = step === 0;
    next.textContent = step === 2 ? '重新填写' : '下一步';
  }
  next.addEventListener('click', function () {
    if (step === 0 && name.trim().length < 2) { err.textContent = '姓名至少 2 个字符'; return; }
    if (step === 1 && phone.length !== 11) { err.textContent = '手机号需为 11 位'; return; }
    err.textContent = '';
    if (step === 2) { step = 0; name = ''; phone = ''; render(); return; }
    step++;
    render();
  });
  prev.addEventListener('click', function () { err.textContent = ''; step = Math.max(0, step - 1); render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'multi-file-upload',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '多文件上传',
    titleEn: 'Multi File Upload',
    description: '一次选多个文件，列表逐个模拟上传进度，完成后变绿可删除。',
    demoComponent: MultiFileUpload,
    promptZh:
      '点击或拖放后一次加入 1–2 个文件，每条以 150ms 间隔模拟上传，进度按每次 5–15% 随机上涨；进度条到达 100% 后变绿并显示“上传完成”；点条目右上角 × 可随时删除该条，列表用 layout 动画自动补位。',
    promptEn:
      'Clicking or dropping adds 1–2 files at once; each row simulates upload on a 150ms tick, rising by a random 5–15% per tick; at 100% the bar turns green and shows "Upload complete"; tapping the × on a row removes it at any time, and the list reflows with a layout animation.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .drop { padding: 16px; text-align: center; border: 2px dashed #d4d4d4; border-radius: 16px; background: #fff; cursor: pointer; transition: border-color 150ms ease, background 150ms ease; }
  .drop.over { border-color: #0ea5e9; background: #f0f9ff; }
  .drop p { margin: 4px 0 0; font-size: 14px; color: #404040; }
  .item { margin-top: 8px; padding: 10px 12px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; animation: pop 200ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes pop { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  .top { display: flex; justify-content: space-between; font-size: 12px; }
  .top b { font-weight: 500; }
  .top span { color: #a3a3a3; }
  .del { border: 0; border-radius: 50%; background: #f5f5f5; width: 20px; height: 20px; font-size: 9px; color: #737373; cursor: pointer; }
  .del:hover { background: #fee2e2; color: #dc2626; }
  .bar { height: 6px; margin-top: 8px; border-radius: 999px; background: #f5f5f5; overflow: hidden; }
  .fill { height: 100%; background: #0ea5e9; transition: width 150ms linear; }
  .fill.done { background: #22c55e; }
  .st { margin-top: 4px; font-size: 11px; color: #a3a3a3; }
</style>
</head>
<body>
  <div class="box">
    <div class="drop" id="drop">
      <div style="font-size:20px;color:#a3a3a3">&#8593;</div>
      <p>点击或拖放，批量添加文件</p>
      <input type="file" id="picker" multiple hidden>
    </div>
    <div id="list"></div>
  </div>
<script>
  var POOL = [
    { name: '设计稿.pdf', size: '2.4 MB' },
    { name: '原型图.png', size: '1.1 MB' },
    { name: '需求文档.docx', size: '0.8 MB' },
    { name: '动效参考.mp4', size: '8.6 MB' }
  ];
  var drop = document.getElementById('drop');
  var picker = document.getElementById('picker');
  var list = document.getElementById('list');
  var nextId = 1;
  function addFiles() {
    var count = 1 + Math.floor(Math.random() * 2);
    for (var i = 0; i < count; i++) {
      (function () {
        var p = POOL[Math.floor(Math.random() * POOL.length)];
        var id = nextId++;
        var el = document.createElement('div');
        el.className = 'item';
        el.innerHTML = '<div class="top"><b>' + p.name + '</b><span>' + p.size + ' <button class="del" type="button" aria-label="删除">&#10005;</button></span></div><div class="bar"><div class="fill" style="width:0%"></div></div><div class="st">上传中 0%</div>';
        var fill = el.querySelector('.fill');
        var st = el.querySelector('.st');
        el.querySelector('.del').addEventListener('click', function () { el.remove(); });
        list.appendChild(el);
        var prog = 0;
        var timer = setInterval(function () {
          prog = Math.min(100, prog + 5 + Math.random() * 10);
          fill.style.width = prog + '%';
          if (prog >= 100) {
            clearInterval(timer);
            fill.classList.add('done');
            st.textContent = '✓ 上传完成';
          } else {
            st.textContent = '上传中 ' + Math.floor(prog) + '%';
          }
        }, 150);
      })();
    }
  }
  drop.addEventListener('click', function () { picker.click(); });
  picker.addEventListener('change', function () { addFiles(); picker.value = ''; });
  drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', function () { drop.classList.remove('over'); });
  drop.addEventListener('drop', function (e) { e.preventDefault(); drop.classList.remove('over'); addFiles(); });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'month-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '月份选择器',
    titleEn: 'Month Picker',
    description: '展开 12 个月份网格，点选后收起并回填“某年某月”，支持切换年份。',
    demoComponent: MonthPicker,
    promptZh:
      '点击框体时 12 个月份网格在 180ms 内淡入展开；点 ‹ › 切换年份，当前月份以 #e0f2fe 浅蓝底高亮；点某月后该月变为 #0ea5e9 底白字，面板收起，框体回填“某年某月”。',
    promptEn:
      'Tapping the field fades in a 12-month grid within 180ms; ‹ › switch the year, and the current month is highlighted in light blue #e0f2fe; tapping a month turns it #0ea5e9 with white text, closes the panel, and fills the field as "YYYY年M月".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .field { display: flex; justify-content: space-between; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; cursor: pointer; }
  .field.open { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .pop { position: absolute; top: calc(100% + 8px); left: 0; width: 256px; box-sizing: border-box; padding: 12px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 180ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px) scale(.97); } to { opacity: 1; transform: none; } }
  .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 14px; font-weight: 600; }
  .nav { width: 28px; height: 28px; border: 0; border-radius: 8px; background: none; font-size: 15px; cursor: pointer; }
  .nav:hover { background: #f5f5f5; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .m { padding: 8px 0; border: 0; border-radius: 8px; background: none; font-size: 13px; color: #404040; cursor: pointer; transition: transform 120ms ease; }
  .m:hover { background: #f5f5f5; }
  .m:active { transform: scale(.92); }
  .m.cur { background: #e0f2fe; color: #0369a1; font-weight: 600; }
  .m.sel { background: #0ea5e9; color: #fff; font-weight: 600; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="field" id="field" type="button"><span id="label">2026年 12月</span><span style="color:#a3a3a3">&#9662;</span></button>
    <div class="pop" id="pop" hidden>
      <div class="head">
        <button class="nav" id="prev" type="button">&#8249;</button>
        <span id="title">2026年</span>
        <button class="nav" id="next" type="button">&#8250;</button>
      </div>
      <div class="grid" id="grid"></div>
    </div>
    <div class="status" id="status">已选 2026年 12月</div>
  </div>
<script>
  var now = new Date();
  var year = 2026, month = 11;
  var MONTHS = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  var pop = document.getElementById('pop');
  var field = document.getElementById('field');
  var label = document.getElementById('label');
  var title = document.getElementById('title');
  var grid = document.getElementById('grid');
  var status = document.getElementById('status');
  function render() {
    title.textContent = year + '年';
    grid.innerHTML = '';
    MONTHS.forEach(function (m, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'm';
      b.textContent = m;
      if (year === now.getFullYear() && i === now.getMonth()) b.classList.add('cur');
      if (i === month) b.classList.add('sel');
      b.addEventListener('click', function () {
        month = i;
        label.textContent = year + '年 ' + MONTHS[i];
        status.textContent = '已选 ' + year + '年 ' + MONTHS[i];
        pop.hidden = true;
        field.classList.remove('open');
      });
      grid.appendChild(b);
    });
  }
  field.addEventListener('click', function () {
    pop.hidden = !pop.hidden;
    field.classList.toggle('open', !pop.hidden);
    if (!pop.hidden) render();
  });
  document.getElementById('prev').addEventListener('click', function () { year--; render(); });
  document.getElementById('next').addEventListener('click', function () { year++; render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'marked-slider',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '刻度滑块',
    titleEn: 'Marked Slider',
    description: '滑块带 0 / 25 / 50 / 75 / 100 五档刻度，松开后吸附到最近刻度。',
    demoComponent: MarkedSlider,
    promptZh:
      '拖动滑块时数值在 0–100 之间实时变化，左侧填充条按数值百分比变蓝；松开手指或鼠标后，滑块在 150ms 内平滑吸附到最近的刻度（0 / 25 / 50 / 75 / 100）；直接点击下方刻度数字也可跳到该档。',
    promptEn:
      'Dragging the thumb updates the value live between 0–100 with the left fill turning blue by percentage; on release, the thumb glides to the nearest tick (0 / 25 / 50 / 75 / 100) within 150ms; tapping a tick label below jumps straight to that value.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; text-align: center; }
  .num { font-size: 36px; font-weight: 700; font-variant-numeric: tabular-nums; }
  input[type="range"] { width: 100%; -webkit-appearance: none; appearance: none; height: 8px; border-radius: 999px; background: #e5e5e5; outline: none; cursor: pointer; margin-top: 16px; }
  input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 2px solid #0ea5e9; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
  input[type="range"]::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 2px solid #0ea5e9; }
  .marks { position: relative; height: 20px; margin-top: 6px; }
  .marks button { position: absolute; transform: translateX(-50%); border: 0; background: none; font-size: 12px; color: #a3a3a3; cursor: pointer; font-variant-numeric: tabular-nums; }
  .marks button:hover { color: #0284c7; }
  .status { margin-top: 8px; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div><span class="num" id="num">50</span><span style="font-size:14px;color:#a3a3a3"> / 100</span></div>
    <input type="range" id="range" min="0" max="100" value="50">
    <div class="marks" id="marks"></div>
    <div class="status">拖动后松开吸附到最近刻度，也可直接点刻度</div>
  </div>
<script>
  var MARKS = [0, 25, 50, 75, 100];
  var range = document.getElementById('range');
  var num = document.getElementById('num');
  var marks = document.getElementById('marks');
  function paint() {
    var v = Number(range.value);
    num.textContent = v;
    range.style.background = 'linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ' + v + '%, #e5e5e5 ' + v + '%, #e5e5e5 100%)';
  }
  function snap() {
    var v = Number(range.value);
    var nearest = MARKS.reduce(function (a, b) { return Math.abs(b - v) < Math.abs(a - v) ? b : a; });
    range.value = nearest;
    paint();
  }
  MARKS.forEach(function (m) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = m;
    b.style.left = m + '%';
    b.addEventListener('click', function () { range.value = m; paint(); });
    marks.appendChild(b);
  });
  range.addEventListener('input', paint);
  range.addEventListener('change', snap);
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'number-keypad',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '数字键盘输入',
    titleEn: 'Number Keypad',
    description: '自定义九宫格数字键盘，点数字逐位填入金额，点退格删除最后一位。',
    demoComponent: NumberKeypad,
    promptZh:
      '点击九宫格数字键时逐位填入金额，上方金额牌实时更新为 ¥N.NN 格式；每个按键按下时以 120ms 缩放到 0.92 松开回弹；点 ⌫ 删除最后一位，删到只剩一位时回到 ¥0；金额最多 8 位，小数点只能输入一次。',
    promptEn:
      'Tapping the 3×3 keypad enters the amount digit by digit, with the amount card above updating live as ¥N.NN; each key scales to 0.92 in 120ms while pressed and springs back on release; ⌫ deletes the last digit, returning to ¥0 when one digit remains; the amount caps at 8 characters and allows only one decimal point.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .screen { padding: 12px 16px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; text-align: right; }
  .screen small { display: block; font-size: 11px; color: #a3a3a3; text-align: left; }
  .screen b { font-size: 24px; font-variant-numeric: tabular-nums; }
  .pad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 8px; }
  .key { height: 44px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 16px; font-weight: 500; cursor: pointer; transition: transform 120ms ease; }
  .key:active { transform: scale(.92); background: #f5f5f5; }
  .key.del { background: #f5f5f5; color: #737373; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="screen"><small>金额</small><b id="amount">¥0</b></div>
    <div class="pad" id="pad"></div>
    <div class="status">点键盘输入金额，⌫ 删除最后一位</div>
  </div>
<script>
  var value = '0';
  var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];
  var pad = document.getElementById('pad');
  var amount = document.getElementById('amount');
  function paint() { amount.textContent = '¥' + value; }
  keys.forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'key' + (k === '⌫' ? ' del' : '');
    b.textContent = k;
    b.setAttribute('aria-label', k === '⌫' ? '删除' : '输入 ' + k);
    b.addEventListener('click', function () {
      if (k === '⌫') {
        value = value.length <= 1 ? '0' : value.slice(0, -1);
      } else {
        if (k === '.' && value.indexOf('.') >= 0) return;
        var next = value === '0' && k !== '.' ? k : value + k;
        if (next.length > 8) return;
        value = next;
      }
      paint();
    });
    pad.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'address-picker',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '地区选择器',
    titleEn: 'Address Picker',
    description: '省 / 市 / 区三级联动，选上级后下级列表刷新并自动重置。',
    demoComponent: AddressPicker,
    promptZh:
      '点击框体展开省、市、区三列面板；点某省后市列在 120ms 内刷新为该省的城市并自动选中第一个，区列同步重置；点某市后区列同样刷新；点某区后面板收起，框体回填“省 市 区”；选中项始终蓝底白字。',
    promptEn:
      'Tapping the field opens three columns for province, city and district; picking a province refreshes the city column within 120ms and auto-selects its first city, resetting districts in sync; picking a city refreshes districts the same way; picking a district closes the panel and fills the field as "Province City District"; the active item stays blue with white text.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .field { display: flex; justify-content: space-between; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; cursor: pointer; }
  .field.open { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .pop { position: absolute; top: calc(100% + 8px); left: 0; right: 0; display: flex; gap: 8px; padding: 12px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: in 180ms ease-out; }
  @keyframes in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
  .col { flex: 1; }
  .col p { margin: 0 0 4px; text-align: center; font-size: 11px; color: #a3a3a3; }
  .col div { max-height: 144px; overflow-y: auto; }
  .col button { display: block; width: 100%; padding: 6px 0; border: 0; border-radius: 8px; background: none; font-size: 13px; color: #404040; cursor: pointer; }
  .col button:hover { background: #f5f5f5; }
  .col button.sel { background: #0ea5e9; color: #fff; font-weight: 600; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <button class="field" id="field" type="button"><span id="label">浙江省 杭州市 西湖区</span><span style="color:#a3a3a3">&#9662;</span></button>
    <div class="pop" id="pop" hidden>
      <div class="col"><p>省</p><div id="provs"></div></div>
      <div class="col"><p>市</p><div id="cities"></div></div>
      <div class="col"><p>区</p><div id="dists"></div></div>
    </div>
    <div class="status">三级联动：改省份后市、区自动重置</div>
  </div>
<script>
  var DATA = {
    '浙江省': { '杭州市': ['西湖区', '余杭区', '滨江区'], '宁波市': ['海曙区', '鄞州区', '江北区'] },
    '江苏省': { '南京市': ['玄武区', '秦淮区', '江宁区'], '苏州市': ['姑苏区', '吴中区', '昆山市'] },
    '广东省': { '广州市': ['天河区', '越秀区', '海珠区'], '深圳市': ['南山区', '福田区', '宝安区'] }
  };
  var province = '浙江省', city = '杭州市', district = '西湖区';
  var field = document.getElementById('field');
  var label = document.getElementById('label');
  var pop = document.getElementById('pop');
  function build(el, list, cur, onPick) {
    el.innerHTML = '';
    list.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = v;
      if (v === cur) b.classList.add('sel');
      b.addEventListener('click', function () { onPick(v); });
      el.appendChild(b);
    });
  }
  function render() {
    build(document.getElementById('provs'), Object.keys(DATA), province, function (p) {
      province = p;
      city = Object.keys(DATA[p])[0];
      district = DATA[p][city][0];
      render();
    });
    build(document.getElementById('cities'), Object.keys(DATA[province]), city, function (c) {
      city = c;
      district = DATA[province][c][0];
      render();
    });
    build(document.getElementById('dists'), DATA[province][city], district, function (d) {
      district = d;
      label.textContent = province + ' ' + city + ' ' + district;
      pop.hidden = true;
      field.classList.remove('open');
    });
  }
  field.addEventListener('click', function () {
    pop.hidden = !pop.hidden;
    field.classList.toggle('open', !pop.hidden);
    if (!pop.hidden) render();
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
    id: 'rich-text-toolbar',
    componentCategory: '输入与表单',
    interactionType: '按压/点击反馈',
    titleZh: '富文本工具栏',
    titleEn: 'Rich Text Toolbar',
    description: '点 B / I / U 切换加粗斜体下划线，选中态按钮变蓝，预览区实时生效。',
    demoComponent: RichTextToolbar,
    promptZh:
      '点击 B、I、U 按钮时对应样式开关：激活态按钮在 120ms 内变为 #0ea5e9 底白字，未激活恢复白底灰字；A− / A＋ 以 2px 步进调整字号（12–24px）；下方文本区实时按当前样式渲染，底部状态行同步显示“加粗 · 斜体 · 字号 Npx”。',
    promptEn:
      'Tapping B, I or U toggles that style: the active button turns #0ea5e9 with white text within 120ms, inactive ones stay white with gray text; A− / A＋ step the font size by 2px (12–24px); the text area below renders live with the current styles, and the footer line updates as "Bold · Italic · Npx".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .bar { display: flex; align-items: center; gap: 4px; padding: 6px 8px; border: 1px solid #e5e5e5; border-bottom: 0; border-radius: 12px 12px 0 0; background: #fafafa; }
  .tbtn { width: 32px; height: 32px; border: 0; border-radius: 8px; background: #fff; font-size: 14px; font-weight: 700; color: #404040; cursor: pointer; transition: all 120ms ease; }
  .tbtn:active { transform: scale(.9); }
  .tbtn.on { background: #0ea5e9; color: #fff; }
  .sep { width: 1px; height: 20px; background: #e5e5e5; margin: 0 4px; }
  .size { margin-left: auto; font-size: 12px; color: #a3a3a3; font-variant-numeric: tabular-nums; }
  textarea { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #e5e5e5; border-radius: 0 0 12px 12px; background: #fff; font: 16px/1.7 system-ui; resize: none; outline: none; }
  textarea:focus { border-color: #0ea5e9; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="bar">
      <button class="tbtn on" id="b" type="button" aria-pressed="true">B</button>
      <button class="tbtn" id="i" type="button" aria-pressed="false"><i>I</i></button>
      <button class="tbtn" id="u" type="button" aria-pressed="false"><u>U</u></button>
      <span class="sep"></span>
      <button class="tbtn" id="smaller" type="button" aria-label="减小字号">A−</button>
      <button class="tbtn" id="bigger" type="button" aria-label="增大字号">A＋</button>
      <span class="size" id="sizeLabel">16px</span>
    </div>
    <textarea id="ta" rows="3">在这里输入文字，工具栏效果实时预览</textarea>
    <div class="status" id="status">加粗 · 字号 16px</div>
  </div>
<script>
  var bold = true, italic = false, underline = false, size = 16;
  var ta = document.getElementById('ta');
  var status = document.getElementById('status');
  var sizeLabel = document.getElementById('sizeLabel');
  function paint() {
    ta.style.fontWeight = bold ? '700' : '400';
    ta.style.fontStyle = italic ? 'italic' : 'normal';
    ta.style.textDecoration = underline ? 'underline' : 'none';
    ta.style.fontSize = size + 'px';
    document.getElementById('b').classList.toggle('on', bold);
    document.getElementById('i').classList.toggle('on', italic);
    document.getElementById('u').classList.toggle('on', underline);
    sizeLabel.textContent = size + 'px';
    var parts = [];
    if (bold) parts.push('加粗');
    if (italic) parts.push('斜体');
    if (underline) parts.push('下划线');
    if (!parts.length) parts.push('常规');
    status.textContent = parts.join(' · ') + ' · 字号 ' + size + 'px';
  }
  document.getElementById('b').addEventListener('click', function () { bold = !bold; paint(); });
  document.getElementById('i').addEventListener('click', function () { italic = !italic; paint(); });
  document.getElementById('u').addEventListener('click', function () { underline = !underline; paint(); });
  document.getElementById('smaller').addEventListener('click', function () { size = Math.max(12, size - 2); paint(); });
  document.getElementById('bigger').addEventListener('click', function () { size = Math.min(24, size + 2); paint(); });
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slider-captcha',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '滑块验证码',
    titleEn: 'Slider Captcha',
    description: '按住滑块拖到最右端验证通过，未到终点松开则以弹簧回弹到起点。',
    demoComponent: SliderCaptcha,
    promptZh:
      '按住圆形滑块向右拖，轨道填充随拖动实时变蓝并显示百分比；拖到最右端 4px 以内即验证通过，滑块变绿打勾，轨道变淡绿；未到终点就松开时，滑块以 spring(stiffness:400, damping:28) 在约 300ms 内回弹到起点；点“重置验证”可重新开始。',
    promptEn:
      'Holding the round thumb and dragging right fills the track in blue live with a percentage; reaching within 4px of the end passes verification — the thumb turns green with a check and the track turns light green; releasing early springs the thumb back to the start in ~300ms with spring(stiffness:400, damping:28); "Reset" starts over.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .track { position: relative; height: 48px; border: 1px solid #d4d4d4; border-radius: 999px; background: #f5f5f5; overflow: hidden; user-select: none; }
  .track.done { border-color: #86efac; background: #f0fdf4; }
  .fill { position: absolute; inset: 0 auto 0 0; width: 0; background: rgba(14,165,233,.18); }
  .hint { position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; color: #737373; pointer-events: none; }
  .thumb { position: absolute; left: 4px; top: 4px; width: 40px; height: 40px; border-radius: 50%; background: #0ea5e9; color: #fff; display: grid; place-items: center; font-size: 18px; cursor: grab; box-shadow: 0 2px 8px rgba(0,0,0,.2); touch-action: none; }
  .thumb.done { background: #22c55e; }
  .reset { width: 100%; margin-top: 12px; border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; padding: 8px; font-size: 12px; color: #525252; cursor: pointer; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="track" id="track">
      <div class="fill" id="fill"></div>
      <div class="hint" id="hint">按住滑块，拖到最右边</div>
      <div class="thumb" id="thumb">&#8250;</div>
    </div>
    <button class="reset" id="reset" type="button">重置验证</button>
    <div class="status" id="status">拖动进度：0%</div>
  </div>
<script>
  var TRACK_W = 300, THUMB_W = 40, MAX_X = TRACK_W - THUMB_W - 8;
  var track = document.getElementById('track');
  var thumb = document.getElementById('thumb');
  var fill = document.getElementById('fill');
  var hint = document.getElementById('hint');
  var status = document.getElementById('status');
  var x = 0, done = false, dragging = false, startClientX = 0, startX = 0;
  function paint(animate) {
    thumb.style.transition = animate ? 'left 300ms cubic-bezier(.34,1.3,.64,1)' : 'none';
    thumb.style.left = (4 + x) + 'px';
    fill.style.width = (x + THUMB_W / 2) + 'px';
    status.textContent = done ? '已通过，可继续下一步' : '拖动进度：' + Math.round(x / MAX_X * 100) + '%';
  }
  thumb.addEventListener('pointerdown', function (e) {
    if (done) return;
    dragging = true;
    startClientX = e.clientX;
    startX = x;
    thumb.setPointerCapture(e.pointerId);
  });
  thumb.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    x = Math.min(MAX_X, Math.max(0, startX + e.clientX - startClientX));
    if (x >= MAX_X - 4) {
      x = MAX_X;
      done = true;
      thumb.classList.add('done');
      thumb.textContent = '✓';
      track.classList.add('done');
      hint.textContent = '✓ 验证通过';
    }
    paint(false);
  });
  thumb.addEventListener('pointerup', function () {
    dragging = false;
    if (!done) { x = 0; paint(true); }
  });
  document.getElementById('reset').addEventListener('click', function () {
    done = false; x = 0;
    thumb.classList.remove('done');
    thumb.textContent = '›';
    track.classList.remove('done');
    hint.textContent = '按住滑块，拖到最右边';
    paint(true);
  });
  paint(false);
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'send-code-button',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '发送验证码按钮',
    titleEn: 'Send Code Button',
    description: '点发送后进入 60 秒倒计时，按钮变灰并逐秒递减，结束恢复可点。',
    demoComponent: SendCodeButton,
    promptZh:
      '点击“发送验证码”后按钮立即变灰禁用，文字变为“60s 后重发”并每秒递减 1，同时下方出现一条 60 秒线性缩短的进度条；倒计时归零时按钮恢复蓝色可点，文字回到“发送验证码”；倒计时进行中再次点击无效。',
    promptEn:
      'Tapping "Send code" immediately grays and disables the button, showing "Resend in 60s" counting down by 1 each second, with a progress bar below shrinking linearly over 60 seconds; at zero the button turns blue and clickable again with the original label; taps during the countdown do nothing.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .row { display: flex; gap: 8px; }
  input { flex: 1; min-width: 0; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; font-variant-numeric: tabular-nums; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .send { flex: 0 0 116px; border: 0; border-radius: 12px; background: #0ea5e9; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; transition: transform 120ms ease, background 200ms ease; }
  .send:active { transform: scale(.95); }
  .send:disabled { background: #e5e5e5; color: #a3a3a3; cursor: not-allowed; }
  .track { height: 6px; margin-top: 12px; border-radius: 999px; background: #f5f5f5; overflow: hidden; }
  .fill { height: 100%; width: 0; background: #0ea5e9; transition: width 1000ms linear; }
  .status { margin-top: 10px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="row">
      <input id="code" type="text" inputmode="numeric" placeholder="输入 6 位验证码">
      <button class="send" id="send" type="button">发送验证码</button>
    </div>
    <div class="track"><div class="fill" id="fill"></div></div>
    <div class="status" id="status">点发送开始 60 秒倒计时</div>
  </div>
<script>
  var TOTAL = 60;
  var left = 0, timer = null;
  var send = document.getElementById('send');
  var fill = document.getElementById('fill');
  var status = document.getElementById('status');
  var code = document.getElementById('code');
  code.addEventListener('input', function () {
    code.value = code.value.replace(/\\D/g, '').slice(0, 6);
    if (left === 0 && code.value.length === 6) status.textContent = '已输入 6 位验证码';
  });
  send.addEventListener('click', function () {
    if (left > 0) return;
    left = TOTAL;
    send.disabled = true;
    send.textContent = left + 's 后重发';
    fill.style.width = '100%';
    status.textContent = '验证码已发送，' + left + ' 秒后可重发';
    timer = setInterval(function () {
      left--;
      if (left <= 0) {
        clearInterval(timer);
        left = 0;
        send.disabled = false;
        send.textContent = '发送验证码';
        fill.style.width = '0%';
        status.textContent = '可以重新发送验证码';
        return;
      }
      send.textContent = left + 's 后重发';
      fill.style.width = (left / TOTAL * 100) + '%';
      status.textContent = '验证码已发送，' + left + ' 秒后可重发';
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
    id: 'weekday-picker',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '星期选择器',
    titleEn: 'Weekday Picker',
    description: '一周七天可多选，选中天变蓝上浮，周六日以橙色区分，常用于重复提醒。',
    demoComponent: WeekdayPicker,
    promptZh:
      '点击某天切换选中态：选中时在 150ms 内变为 #0ea5e9 底白字，并以 spring(stiffness:400, damping:22) 上浮 3px 带淡蓝阴影；周六、周日未选中时为橙色底区分周末；下方三个快捷按钮可一键全选、工作日或清空，底部实时显示“已选 N 天”。',
    promptEn:
      'Tapping a day toggles it: when selected it turns #0ea5e9 with white text within 150ms and lifts 3px with a light-blue shadow using spring(stiffness:400, damping:22); Saturday and Sunday show an orange tint while unselected to mark the weekend; shortcut buttons select all, workdays, or clear, and the footer live-shows "N days selected".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .days { display: flex; gap: 6px; }
  .day { flex: 1; height: 44px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 12px; color: #404040; cursor: pointer; transition: all 150ms ease; }
  .day:active { transform: scale(.88); }
  .day.we { background: #fff7ed; color: #ea580c; border-color: #fed7aa; }
  .day.on { border-color: #0ea5e9; background: #0ea5e9; color: #fff; font-weight: 600; transform: translateY(-3px); box-shadow: 0 4px 12px rgba(14,165,233,.35); }
  .quick { display: flex; gap: 8px; justify-content: center; margin-top: 12px; }
  .quick button { padding: 4px 12px; border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; font-size: 12px; color: #525252; cursor: pointer; }
  .quick button:active { transform: scale(.95); }
  .status { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="box">
    <div class="days" id="days"></div>
    <div class="quick">
      <button id="all" type="button">全选</button>
      <button id="work" type="button">工作日</button>
      <button id="none" type="button">清空</button>
    </div>
    <div class="status" id="status"></div>
  </div>
<script>
  var DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  var selected = ['周一', '周三', '周五'];
  var daysEl = document.getElementById('days');
  var status = document.getElementById('status');
  function render() {
    daysEl.innerHTML = '';
    DAYS.forEach(function (d, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'day' + (i >= 5 ? ' we' : '') + (selected.indexOf(d) >= 0 ? ' on' : '');
      b.textContent = d;
      b.setAttribute('aria-pressed', selected.indexOf(d) >= 0);
      b.addEventListener('click', function () {
        var idx = selected.indexOf(d);
        if (idx >= 0) selected.splice(idx, 1); else selected.push(d);
        render();
      });
      daysEl.appendChild(b);
    });
    status.textContent = '已选 ' + selected.length + ' 天：' + (selected.length ? selected.join('、') : '未选');
  }
  document.getElementById('all').addEventListener('click', function () { selected = DAYS.slice(); render(); });
  document.getElementById('work').addEventListener('click', function () { selected = DAYS.slice(0, 5); render(); });
  document.getElementById('none').addEventListener('click', function () { selected = []; render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'form-fill-progress',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '表单填写进度',
    titleEn: 'Form Fill Progress',
    description: '根据已填字段实时算完成度，进度条由灰变蓝，100% 时变绿显示可提交。',
    demoComponent: FormFillProgress,
    promptZh:
      '每填写或清空一个字段即重新计算完成度：进度条宽度在 350ms 内以 ease-out 平滑过渡到新百分比，颜色保持 #0ea5e9；字段左侧圆点在填入内容时变为绿色对勾；4 项全部填满时进度条变绿，右侧文字变为“✓ 100% · 可以提交”。',
    promptEn:
      'Each filled or cleared field recalculates completion: the progress bar width glides to the new percentage within 350ms with ease-out in #0ea5e9; a filled field\'s left dot turns into a green check; when all 4 fields are filled the bar turns green and the label becomes "✓ 100% · Ready to submit".',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .head { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 12px; }
  .head b { font-weight: 600; color: #404040; }
  .head span { font-weight: 600; color: #0284c7; font-variant-numeric: tabular-nums; }
  .head span.done { color: #16a34a; }
  .track { height: 8px; border-radius: 999px; background: #e5e5e5; overflow: hidden; }
  .fill { height: 100%; width: 0; border-radius: 999px; background: #0ea5e9; transition: width 350ms ease-out, background 350ms ease; }
  .fill.done { background: #22c55e; }
  .row { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
  .dot { flex: 0 0 20px; height: 20px; border-radius: 50%; background: #d4d4d4; color: #fff; font-size: 10px; display: grid; place-items: center; transition: background 200ms ease; }
  .dot.ok { background: #22c55e; }
  input { flex: 1; min-width: 0; padding: 8px 12px; border: 1px solid #d4d4d4; border-radius: 8px; background: #fff; font-size: 13px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
</style>
</head>
<body>
  <div class="box">
    <div class="head"><b>填写进度</b><span id="pct">0% · 已填 0 / 4 项</span></div>
    <div class="track"><div class="fill" id="fill"></div></div>
    <div id="fields"></div>
  </div>
<script>
  var FIELDS = ['姓名', '邮箱', '手机号', '城市'];
  var values = ['', '', '', ''];
  var fieldsEl = document.getElementById('fields');
  var fill = document.getElementById('fill');
  var pct = document.getElementById('pct');
  function paint() {
    var filled = values.filter(function (v) { return v.trim().length > 0; }).length;
    var p = Math.round(filled / FIELDS.length * 100);
    fill.style.width = p + '%';
    fill.classList.toggle('done', p === 100);
    pct.classList.toggle('done', p === 100);
    pct.textContent = p === 100 ? '✓ 100% · 可以提交' : p + '% · 已填 ' + filled + ' / ' + FIELDS.length + ' 项';
    fieldsEl.querySelectorAll('.dot').forEach(function (d, i) {
      var ok = values[i].trim().length > 0;
      d.classList.toggle('ok', ok);
      d.textContent = ok ? '✓' : '·';
    });
  }
  FIELDS.forEach(function (label, i) {
    var row = document.createElement('div');
    row.className = 'row';
    var dot = document.createElement('span');
    dot.className = 'dot';
    dot.textContent = '·';
    var input = document.createElement('input');
    input.type = 'text';
    input.placeholder = '输入' + label;
    input.addEventListener('input', function () { values[i] = input.value; paint(); });
    row.appendChild(dot);
    row.appendChild(input);
    fieldsEl.appendChild(row);
  });
  paint();
</script>
</body>
</html>`,
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'underline-focus-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '下划线聚焦输入框',
    titleEn: 'Underline Focus Input',
    description: '无边框输入框，聚焦时底部 2px 强调线从中心向两侧展开，标签同步上浮缩小。',
    demoComponent: UnderlineFocusInput,
    promptZh:
      '输入框聚焦时，底部 2px 强调线在 300ms 内以 cubic-bezier(0.2,1.5,0.35,1) 弹簧曲线从 scaleX(0) 展开到 scaleX(1)，从中心向两侧生长；标签在 200ms 内从框内 14px 上浮到框顶 11px 并变为 #0284c7；失焦且为空时下划线与标签在 200ms 内复位。',
    promptEn:
      'On focus, the 2px accent underline grows from scaleX(0) to scaleX(1) within 300ms with cubic-bezier(0.2,1.5,0.35,1), expanding from the center outward; the label floats from 14px inside to 11px above in 200ms and turns #0284c7; on blur with empty content both reset within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .field { position: relative; width: 300px; }
  .field input { width: 100%; box-sizing: border-box; padding: 10px 0; border: 0; border-bottom: 1px solid #d4d4d4; background: transparent; font-size: 14px; outline: none; }
  .field label { position: absolute; left: 0; top: 10px; font-size: 14px; color: #a3a3a3; pointer-events: none; transition: all 200ms ease; }
  .field input:focus + label, .field input:not(:placeholder-shown) + label { top: -12px; font-size: 11px; font-weight: 600; color: #0284c7; }
  .line { position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; background: #0ea5e9; transform: scaleX(0); transition: transform 300ms cubic-bezier(.2,1.5,.35,1); }
  .field:focus-within .line { transform: scaleX(1); }
  .note { margin-top: 16px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="field">
      <input id="email" type="text" placeholder=" ">
      <label for="email">邮箱地址</label>
      <span class="line"></span>
    </div>
    <div class="note">聚焦时下划线从中心向两侧生长，300ms 弹簧曲线</div>
  </div>
</body>
</html>`,
    sourceUrl: 'https://animationpatterns.art/animations/animated-form-inputs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'glow-border-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '辉光边框输入框',
    titleEn: 'Glow Border Input',
    description: '聚焦时青→品红→琥珀渐变边框点亮并泛起彩色光晕，失焦后回到灰度。',
    demoComponent: GlowBorderInput,
    promptZh:
      '输入框聚焦时，边框在 300ms 内从灰色渐变为青→品红→琥珀三色渐变，同时泛起 24px 青色光晕与 48px 品红光晕，饱和度从 0.4 升到 1；失焦时渐变与光晕在 300ms 内淡回灰度。',
    promptEn:
      'On focus, the border transitions from gray to a cyan → magenta → amber gradient within 300ms, while a 24px cyan glow and a 48px magenta glow bloom and saturation rises from 0.4 to 1; on blur the gradient and glow fade back to gray within 300ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .glow { width: 300px; padding: 2px; border-radius: 14px; background: linear-gradient(120deg, #d4d4d4, #d4d4d4); filter: saturate(.4); transition: background 300ms ease, filter 300ms ease, box-shadow 300ms ease; }
  .glow:focus-within { background: linear-gradient(120deg, #22d3ee, #e879f9, #fbbf24); filter: saturate(1); box-shadow: 0 0 24px rgba(56,189,248,.45), 0 0 48px rgba(232,121,249,.2); }
  .glow input { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 0; border-radius: 12px; font-size: 14px; outline: none; }
  .note { margin-top: 16px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="glow"><input type="text" placeholder="聚焦我，边框会发光"></div>
    <div class="note">聚焦时渐变边框点亮并泛起彩色光晕，300ms 淡入</div>
  </div>
</body>
</html>`,
    sourceUrl: 'https://animationpatterns.art/animations/animated-form-inputs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'outlined-notch-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '缺口描边输入框',
    titleEn: 'Outlined Notch Input',
    description: 'Material 风格描边输入框，标签上浮时顶边自动留出缺口，聚焦边框加粗变蓝。',
    demoComponent: OutlinedNotchInput,
    promptZh:
      '输入框聚焦或有内容时，标签在 200ms 内从框内 14px 上浮到顶边 11px，同时顶边为标签留出等宽缺口；边框聚焦时从 1px #d4d4d4 变为 2px #0ea5e9，标签同步变为 #0284c7；失焦且为空时标签落回框内、缺口在 200ms 内闭合。',
    promptEn:
      'When the field is focused or has content, the label floats from 14px inside to 11px on the top edge within 200ms, while the top border opens a notch exactly as wide as the label; the focused border changes from 1px #d4d4d4 to 2px #0ea5e9 and the label turns #0284c7; on blur with empty content the label falls back inside and the notch closes within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .notch { width: 300px; margin: 0; padding: 0 12px 4px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; transition: border-color 200ms ease; }
  .notch:focus-within, .notch.filled { border: 2px solid #0ea5e9; padding: 0 11px 3px; }
  .notch legend { padding: 0 4px; font-size: 11px; font-weight: 600; color: #a3a3a3; max-width: 0; overflow: hidden; white-space: nowrap; transition: max-width 200ms ease, color 200ms ease; }
  .notch:focus-within legend, .notch.filled legend { max-width: 80px; color: #0284c7; }
  .notch input { width: 100%; box-sizing: border-box; border: 0; padding: 8px 0; font-size: 14px; outline: none; }
  .note { margin-top: 16px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <fieldset class="notch" id="notch">
      <legend>用户名</legend>
      <input type="text" placeholder="用户名" id="input">
    </fieldset>
    <div class="note">聚焦时标签上浮进顶边缺口，边框加粗变蓝</div>
  </div>
<script>
  var f = document.getElementById('notch');
  var i = document.getElementById('input');
  i.addEventListener('input', function () { f.classList.toggle('filled', !!i.value); });
</script>
</body>
</html>`,
    sourceUrl: 'https://animationpatterns.art/animations/animated-form-inputs/',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'color-swatch-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '颜色选择输入框',
    titleEn: 'Color Swatch Input',
    description: '点色块选中颜色，黑色圆环以弹簧滑到新色块，顶部预览区颜色 300ms 平滑过渡。',
    demoComponent: ColorSwatchInput,
    promptZh:
      '点击任一色块时，黑色选中圆环以 spring(stiffness:400, damping:28) 滑到该色块，顶部预览区背景色在 300ms 内以 ease-out 平滑过渡到新颜色，色值文字同步更新为大写十六进制；悬停色块放大 1.1 倍，按下缩到 0.9。',
    promptEn:
      'Tapping a swatch slides the black selection ring to it with spring(stiffness:400, damping:28), while the preview area background eases to the new color within 300ms with ease-out and the hex label updates to uppercase; hovering a swatch scales it to 1.1, pressing to 0.9.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .preview { display: flex; justify-content: space-between; align-items: center; width: 300px; box-sizing: border-box; padding: 20px 16px; border-radius: 12px; background: #0ea5e9; color: #fff; font-size: 14px; font-weight: 600; transition: background 300ms ease-out; }
  .preview code { padding: 4px 8px; border-radius: 6px; background: rgba(0,0,0,.2); font-size: 12px; }
  .row { display: flex; gap: 12px; margin-top: 16px; justify-content: center; }
  .sw { position: relative; width: 36px; height: 36px; border: 0; border-radius: 50%; cursor: pointer; transition: transform 150ms ease; }
  .sw:hover { transform: scale(1.1); }
  .sw:active { transform: scale(.9); }
  .sw.sel::after { content: ''; position: absolute; inset: -6px; border: 2px solid #171717; border-radius: 50%; }
</style>
</head>
<body>
  <div>
    <div class="preview" id="preview"><span>当前颜色</span><code id="code">#0EA5E9</code></div>
    <div class="row" id="row"></div>
  </div>
<script>
  var colors = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
  var row = document.getElementById('row');
  var preview = document.getElementById('preview');
  var code = document.getElementById('code');
  colors.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sw' + (c === colors[0] ? ' sel' : '');
    b.style.background = c;
    b.setAttribute('aria-label', '选择颜色 ' + c);
    b.addEventListener('click', function () {
      row.querySelectorAll('.sw').forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
      preview.style.background = c;
      code.textContent = c.toUpperCase();
    });
    row.appendChild(b);
  });
</script>
</body>
</html>`,
    sourceUrl: 'http://vibary.ai/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'segmented-form-control',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '分段选择表单',
    titleEn: 'Segmented Form Control',
    description: 'iOS 风格分段选择器，白色胶囊高亮以弹簧滑动跟随所选段并自适应宽度。',
    demoComponent: SegmentedFormControl,
    promptZh:
      '点击某一段时，白色胶囊高亮以 spring(stiffness:400, damping:32) 在约 300ms 内滑动到该段并自适应其宽度，所选段文字变为 #171717，未选段为 #737373；下方文字同步显示当前所选视图。',
    promptEn:
      'Tapping a segment slides the white capsule highlight to it with spring(stiffness:400, damping:32) in ~300ms, resizing to that segment width; the selected label turns #171717 while unselected ones stay #737373; the caption below updates to the chosen view.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .seg { position: relative; display: flex; padding: 4px; border-radius: 999px; background: #e5e5e5; }
  .pill { position: absolute; top: 4px; bottom: 4px; border-radius: 999px; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.2); transition: left 300ms cubic-bezier(.34,1.3,.64,1), width 300ms cubic-bezier(.34,1.3,.64,1); }
  .seg button { position: relative; z-index: 1; border: 0; background: none; padding: 8px 20px; font-size: 14px; font-weight: 500; color: #737373; cursor: pointer; }
  .seg button.sel { color: #171717; }
  .note { margin-top: 16px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="seg" id="seg">
      <span class="pill" id="pill"></span>
      <button type="button" class="sel">日视图</button>
      <button type="button">周视图</button>
      <button type="button">月视图</button>
      <button type="button">年视图</button>
    </div>
    <div class="note" id="note">当前按「日」查看</div>
  </div>
<script>
  var seg = document.getElementById('seg');
  var pill = document.getElementById('pill');
  var note = document.getElementById('note');
  var btns = Array.prototype.slice.call(seg.querySelectorAll('button'));
  function place(btn) {
    pill.style.left = btn.offsetLeft + 'px';
    pill.style.width = btn.offsetWidth + 'px';
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
      place(b);
      note.textContent = '当前按「' + b.textContent.replace('视图', '') + '」查看';
    });
  });
  place(btns[0]);
</script>
</body>
</html>`,
    sourceUrl: 'https://gsapvault.com/ui-elements/category/inputs-controls',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'inline-edit-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '行内编辑输入框',
    titleEn: 'Inline Edit Input',
    description: '点文字就地变成输入框，回车或失焦保存并打勾确认，Esc 取消恢复原值。',
    demoComponent: InlineEditInput,
    promptZh:
      '点击文字时它在 180ms 内以 ease-out 淡入变为带蓝框的输入框并自动聚焦、全选文字；按回车或失焦保存新值，下方显示“已保存为…”并在 1200ms 后消失；按 Esc 取消并恢复原值。',
    promptEn:
      'Clicking the text turns it in place into a blue-bordered input within 180ms with ease-out, auto-focusing and selecting the text; pressing Enter or blurring saves the new value and shows "Saved as…" below, fading after 1200ms; pressing Esc cancels and restores the original value.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .view { width: 300px; padding: 10px 12px; border: 1px solid transparent; border-radius: 12px; font-size: 14px; font-weight: 500; cursor: pointer; transition: border-color 150ms ease, background 150ms ease; }
  .view:hover { border-color: #d4d4d4; background: #fff; }
  .view span { float: right; font-size: 12px; font-weight: 400; color: #a3a3a3; }
  .edit { display: none; width: 300px; box-sizing: border-box; padding: 10px 12px; border: 1px solid #0ea5e9; border-radius: 12px; background: #fff; font-size: 14px; outline: none; box-shadow: 0 0 0 3px rgba(14,165,233,.2); animation: fade 180ms ease-out; }
  @keyframes fade { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
  .note { margin-top: 16px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="view" id="view">我的项目名称 <span>点击编辑</span></div>
    <input class="edit" id="edit" type="text">
    <div class="note" id="note">点文字就地编辑，回车保存，Esc 取消</div>
  </div>
<script>
  var view = document.getElementById('view');
  var edit = document.getElementById('edit');
  var note = document.getElementById('note');
  view.addEventListener('click', function () {
    edit.value = view.firstChild.textContent.trim();
    view.style.display = 'none';
    edit.style.display = 'block';
    edit.focus();
    edit.select();
  });
  function save() {
    var v = edit.value.trim();
    if (v) view.firstChild.textContent = v + ' ';
    view.style.display = 'block';
    edit.style.display = 'none';
    note.textContent = '已保存为「' + view.firstChild.textContent.trim() + '」';
  }
  edit.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') { view.style.display = 'block'; edit.style.display = 'none'; }
  });
  edit.addEventListener('blur', save);
</script>
</body>
</html>`,
    sourceUrl: 'https://reactmotionkit.com/docs/components/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'autosave-input',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '自动保存输入框',
    titleEn: 'Autosave Input',
    description: '停止输入 800ms 后自动保存，边框泛起一次绿色脉冲并写下保存时间。',
    demoComponent: AutosaveInput,
    promptZh:
      '输入时状态显示“输入中…”；停止输入 800ms 后状态变为“正在保存…”，400ms 后写入当前时间并显示“已自动保存于 HH:MM:SS”，同时边框泛起一次 600ms 的绿色脉冲环从 0 扩散到 6px 后消失。',
    promptEn:
      'While typing the status reads "Typing…"; 800ms after typing stops it changes to "Saving…", then after 400ms writes the current time as "Autosaved at HH:MM:SS" while the border emits one 600ms green pulse ring expanding from 0 to 6px and fading out.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  input { width: 300px; box-sizing: border-box; padding: 10px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 14px; outline: none; }
  input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  input.pulse { animation: pulse 600ms ease-out; }
  @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.45); } 100% { box-shadow: 0 0 0 6px rgba(34,197,94,0); } }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <input id="input" type="text" placeholder="输入内容，停下 800ms 自动保存">
    <div class="note" id="note">尚未输入</div>
  </div>
<script>
  var input = document.getElementById('input');
  var note = document.getElementById('note');
  var timer = null;
  input.addEventListener('input', function () {
    note.textContent = '输入中…';
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      note.textContent = '正在保存…';
      setTimeout(function () {
        var now = new Date();
        var t = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0');
        note.textContent = '已自动保存于 ' + t;
        input.classList.remove('pulse');
        void input.offsetWidth;
        input.classList.add('pulse');
      }, 400);
    }, 800);
  });
</script>
</body>
</html>`,
    sourceUrl: 'http://vibary.ai/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'conditional-form-section',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '条件展开表单',
    titleEn: 'Conditional Form Section',
    description: '选“需要发票”后发票信息区以 250ms 高度动画展开，未选时收起隐藏。',
    demoComponent: ConditionalFormSection,
    promptZh:
      '点击“需要发票”时，下方发票抬头与纳税人识别号字段区在 250ms 内以 ease-out 从高度 0、透明度 0 展开到自适应高度、透明度 1；切回“不需要”时在 250ms 内收起；按钮切换带 150ms 按压缩放。',
    promptEn:
      'Tapping "Need invoice" expands the invoice title and tax ID fields below from height 0 and opacity 0 to auto height and opacity 1 within 250ms with ease-out; switching back to "No invoice" collapses them in 250ms; the toggle buttons scale down on press within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 300px; padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.05); }
  .card b { font-size: 14px; }
  .opts { display: flex; gap: 8px; margin-top: 10px; }
  .opts button { border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; padding: 6px 16px; font-size: 12px; font-weight: 500; cursor: pointer; transition: all 150ms ease; }
  .opts button:active { transform: scale(.95); }
  .opts button.sel { border-color: #0ea5e9; background: #f0f9ff; color: #0369a1; }
  .extra { max-height: 0; overflow: hidden; opacity: 0; transition: max-height 250ms ease-out, opacity 250ms ease-out; }
  .extra.open { max-height: 140px; opacity: 1; }
  .extra .inner { margin-top: 12px; padding-top: 12px; border-top: 1px solid #f5f5f5; }
  .extra input { display: block; width: 100%; box-sizing: border-box; margin-bottom: 8px; padding: 8px 12px; border: 1px solid #d4d4d4; border-radius: 8px; font-size: 14px; outline: none; }
  .extra input:focus { border-color: #0ea5e9; }
</style>
</head>
<body>
  <div class="card">
    <b>是否需要开具发票？</b>
    <div class="opts">
      <button type="button" class="sel" id="no">不需要</button>
      <button type="button" id="yes">需要发票</button>
    </div>
    <div class="extra" id="extra">
      <div class="inner">
        <input type="text" placeholder="发票抬头">
        <input type="text" placeholder="纳税人识别号">
      </div>
    </div>
  </div>
<script>
  var no = document.getElementById('no');
  var yes = document.getElementById('yes');
  var extra = document.getElementById('extra');
  no.addEventListener('click', function () { no.classList.add('sel'); yes.classList.remove('sel'); extra.classList.remove('open'); });
  yes.addEventListener('click', function () { yes.classList.add('sel'); no.classList.remove('sel'); extra.classList.add('open'); });
</script>
</body>
</html>`,
    sourceUrl: 'http://vibary.ai/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'typeform-style-form',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '问答式表单',
    titleEn: 'Typeform Style Form',
    description: '一次只问一题，卡片 250ms 从右侧滑入，顶部进度条随回答推进，答完汇总。',
    demoComponent: TypeformStyleForm,
    promptZh:
      '每题卡片在 250ms 内以 ease-out 从 x 偏移 48px、透明度 0 滑入，离开时向左滑出；顶部进度条按“已答题数 / 3”在 300ms 内平滑推进；最后一题提交后显示汇总卡片，可一键再答一次；回车可直接进入下一题。',
    promptEn:
      'Each question card slides in within 250ms with ease-out from x offset 48px and opacity 0, and exits sliding left; the top progress bar advances smoothly in 300ms by answered / 3; after the last question a summary card appears with a restart button; pressing Enter moves to the next question.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { width: 300px; }
  .track { height: 6px; border-radius: 999px; background: #e5e5e5; overflow: hidden; margin-bottom: 12px; }
  .fill { height: 100%; width: 0; background: #0ea5e9; transition: width 300ms ease; }
  .card { padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.05); animation: slide 250ms ease-out; }
  @keyframes slide { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: none; } }
  .card small { color: #a3a3a3; font-size: 11px; }
  .card b { display: block; margin: 4px 0 12px; font-size: 14px; }
  .card input { width: 100%; box-sizing: border-box; padding: 8px 12px; border: 1px solid #d4d4d4; border-radius: 8px; font-size: 14px; outline: none; }
  .card input:focus { border-color: #0ea5e9; }
  .row { display: flex; justify-content: space-between; margin-top: 12px; }
  .row button { border: 0; border-radius: 999px; padding: 6px 16px; font-size: 12px; font-weight: 600; cursor: pointer; }
  .back { background: none; color: #737373; }
  .next { background: #171717; color: #fff; }
  .next:disabled { opacity: .3; }
</style>
</head>
<body>
  <div class="box">
    <div class="track"><div class="fill" id="fill"></div></div>
    <div class="card" id="card"></div>
  </div>
<script>
  var qs = [
    { q: '你叫什么名字？', p: '输入你的名字' },
    { q: '你目前的职业是？', p: '如：产品经理' },
    { q: '今年最想实现的目标？', p: '一句话描述' }
  ];
  var answers = ['', '', ''];
  var step = 0;
  var card = document.getElementById('card');
  var fill = document.getElementById('fill');
  function progress() {
    fill.style.width = (answers.filter(function (a) { return a; }).length / qs.length * 100) + '%';
  }
  function render() {
    progress();
    if (step >= qs.length) {
      card.innerHTML = '';
      var done = document.createElement('div');
      done.innerHTML = '<b>已完成，谢谢 ' + (answers[0] || '你') + '！</b><div style="font-size:12px;color:#737373;line-height:1.8">职业：' + (answers[1] || '未填') + '<br>目标：' + (answers[2] || '未填') + '</div>';
      var again = document.createElement('button');
      again.className = 'next';
      again.style.marginTop = '12px';
      again.textContent = '再答一次';
      again.addEventListener('click', function () { answers = ['', '', '']; step = 0; render(); });
      card.appendChild(done);
      card.appendChild(again);
      return;
    }
    card.innerHTML = '';
    var small = document.createElement('small');
    small.textContent = '第 ' + (step + 1) + ' / ' + qs.length + ' 题';
    var b = document.createElement('b');
    b.textContent = qs[step].q;
    var input = document.createElement('input');
    input.type = 'text';
    input.placeholder = qs[step].p;
    input.value = answers[step];
    input.addEventListener('input', function () { answers[step] = input.value; next.disabled = !input.value.trim(); progress(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && input.value.trim()) { step++; render(); } });
    var row = document.createElement('div');
    row.className = 'row';
    var back = document.createElement('button');
    back.className = 'back';
    back.textContent = '← 上一题';
    back.disabled = step === 0;
    back.addEventListener('click', function () { step--; render(); });
    var next = document.createElement('button');
    next.className = 'next';
    next.textContent = step === qs.length - 1 ? '提交 ✓' : '下一题 →';
    next.disabled = !answers[step].trim();
    next.addEventListener('click', function () { step++; render(); });
    row.appendChild(back);
    row.appendChild(next);
    card.appendChild(small);
    card.appendChild(b);
    card.appendChild(input);
    card.appendChild(row);
    setTimeout(function () { input.focus(); }, 50);
  }
  render();
</script>
</body>
</html>`,
    sourceUrl: 'https://vibecodecomponents.com/form-components',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'ruler-picker-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '刻度尺选择输入框',
    titleEn: 'Ruler Picker Input',
    description: '横向拖动刻度尺选 0–100 的值，中央蓝色指针锁定数值，松手吸附到整数。',
    demoComponent: RulerPickerInput,
    promptZh:
      '左右拖动刻度尺时，顶部大号数字实时跟随中央指针所指刻度变化；每 5 格一根中刻度、每 10 格一根长刻度并标注数字；松手后刻度尺在 200ms 内平滑滚动吸附到最近整数刻度。',
    promptEn:
      'Dragging the ruler horizontally updates the large number live to the value under the fixed center needle; medium ticks appear every 5 units and long labeled ticks every 10; on release the ruler scrolls smoothly within 200ms to snap to the nearest integer tick.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .num { text-align: center; font-size: 36px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .num small { font-size: 12px; font-weight: 400; color: #a3a3a3; }
  .wrap { position: relative; width: 300px; margin-top: 12px; }
  .needle { position: absolute; left: 50%; top: 0; z-index: 2; width: 2px; height: 100%; background: #0ea5e9; transform: translateX(-50%); }
  .ruler { display: flex; height: 64px; overflow-x: auto; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; scrollbar-width: none; }
  .ruler::-webkit-scrollbar { display: none; }
  .tick { flex: 0 0 8px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 8px; }
  .tick i { display: block; width: 1px; background: #d4d4d4; }
  .tick span { margin-top: 4px; font-size: 9px; color: #a3a3a3; }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="num"><span id="num">42</span> <small>/ 100</small></div>
    <div class="wrap">
      <div class="needle"></div>
      <div class="ruler" id="ruler"></div>
    </div>
    <div class="note">拖动刻度尺，松手吸附到最近整数</div>
  </div>
<script>
  var ruler = document.getElementById('ruler');
  var num = document.getElementById('num');
  var pad = document.createElement('div');
  pad.style.cssText = 'flex:0 0 150px';
  ruler.appendChild(pad);
  for (var t = 0; t <= 100; t++) {
    var d = document.createElement('div');
    d.className = 'tick';
    var h = t % 10 === 0 ? 32 : t % 5 === 0 ? 20 : 12;
    d.innerHTML = '<i style="height:' + h + 'px"></i>' + (t % 10 === 0 ? '<span>' + t + '</span>' : '');
    ruler.appendChild(d);
  }
  var pad2 = document.createElement('div');
  pad2.style.cssText = 'flex:0 0 150px';
  ruler.appendChild(pad2);
  var snapTimer = null;
  function value() {
    var center = ruler.scrollLeft + ruler.clientWidth / 2 - 150;
    return Math.max(0, Math.min(100, Math.round(center / 8)));
  }
  ruler.addEventListener('scroll', function () {
    num.textContent = value();
    if (snapTimer) clearTimeout(snapTimer);
    snapTimer = setTimeout(function () {
      ruler.scrollTo({ left: 150 + value() * 8 - ruler.clientWidth / 2, behavior: 'smooth' });
    }, 120);
  });
  ruler.scrollLeft = 150 + 42 * 8 - ruler.clientWidth / 2;
</script>
</body>
</html>`,
    sourceUrl: 'https://www.nexus-ui.com/components/category/inputs-controls',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'time-scrubber-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '时间刻度选择输入框',
    titleEn: 'Time Scrubber Input',
    description: '拖动 24 小时时间标尺，固定指针划过刻度，顶部天空贴片随时间在夜晚/清晨/白天间变色。',
    demoComponent: TimeScrubberInput,
    promptZh:
      '横向拖动时间标尺时，每 15 分钟一格，中央指针所指时间实时显示为 HH:MM；顶部贴片按时间段在 300ms 内变色：0–6 点深蓝夜晚、6–10 点橙色清晨、10–18 点浅蓝白天；松手后 200ms 吸附到最近 15 分钟刻度。',
    promptEn:
      'Dragging the time ruler horizontally moves in 15-minute steps, with the time under the fixed center needle shown live as HH:MM; the sky chip recolors within 300ms by period — dark-blue night 00–06, orange dawn 06–10, light-blue day 10–18; on release it snaps to the nearest 15-minute tick within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .sky { display: flex; justify-content: space-between; align-items: center; width: 300px; box-sizing: border-box; padding: 12px 16px; border-radius: 12px; background: #38bdf8; color: #fff; transition: background 300ms ease; }
  .sky b { font-size: 24px; font-variant-numeric: tabular-nums; }
  .sky span { padding: 4px 10px; border-radius: 999px; background: rgba(0,0,0,.2); font-size: 12px; }
  .wrap { position: relative; width: 300px; margin-top: 12px; }
  .needle { position: absolute; left: 50%; top: 0; z-index: 2; width: 2px; height: 100%; background: #0ea5e9; transform: translateX(-50%); }
  .ruler { display: flex; height: 56px; overflow-x: auto; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; scrollbar-width: none; }
  .ruler::-webkit-scrollbar { display: none; }
  .tick { flex: 0 0 24px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 8px; }
  .tick i { display: block; width: 1px; background: #d4d4d4; }
  .tick span { margin-top: 4px; font-size: 9px; color: #a3a3a3; }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="sky" id="sky"><b id="time">09:00</b><span id="label">白天</span></div>
    <div class="wrap">
      <div class="needle"></div>
      <div class="ruler" id="ruler"></div>
    </div>
    <div class="note">拖动时间标尺，每 15 分钟一格，松手吸附</div>
  </div>
<script>
  var ruler = document.getElementById('ruler');
  var timeEl = document.getElementById('time');
  var label = document.getElementById('label');
  var sky = document.getElementById('sky');
  var pad = document.createElement('div');
  pad.style.cssText = 'flex:0 0 150px';
  ruler.appendChild(pad);
  for (var t = 0; t < 96; t++) {
    var m = t * 15;
    var d = document.createElement('div');
    d.className = 'tick';
    var hour = m % 60 === 0;
    d.innerHTML = '<i style="height:' + (hour ? 28 : 16) + 'px"></i>' + (hour ? '<span>' + String(m / 60).padStart(2, '0') + '</span>' : '');
    ruler.appendChild(d);
  }
  var pad2 = document.createElement('div');
  pad2.style.cssText = 'flex:0 0 150px';
  ruler.appendChild(pad2);
  function step() {
    var center = ruler.scrollLeft + ruler.clientWidth / 2 - 150;
    return Math.max(0, Math.min(95, Math.round(center / 24)));
  }
  function paint() {
    var s = step();
    var m = s * 15;
    var hh = String(Math.floor(m / 60)).padStart(2, '0');
    var mm = String(m % 60).padStart(2, '0');
    timeEl.textContent = hh + ':' + mm;
    if (m < 360) { sky.style.background = '#1e293b'; label.textContent = '夜晚'; }
    else if (m < 600) { sky.style.background = '#fb923c'; label.textContent = '清晨'; }
    else if (m < 1080) { sky.style.background = '#38bdf8'; label.textContent = '白天'; }
    else { sky.style.background = '#1e293b'; label.textContent = '夜晚'; }
  }
  var snapTimer = null;
  ruler.addEventListener('scroll', function () {
    paint();
    if (snapTimer) clearTimeout(snapTimer);
    snapTimer = setTimeout(function () {
      ruler.scrollTo({ left: 150 + step() * 24 - ruler.clientWidth / 2, behavior: 'smooth' });
    }, 120);
  });
  ruler.scrollLeft = 150 + 36 * 24 - ruler.clientWidth / 2;
  paint();
</script>
</body>
</html>`,
    sourceUrl: 'https://www.nexus-ui.com/components/category/inputs-controls',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tick-slider-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '刻度条滑块输入框',
    titleEn: 'Tick Slider Input',
    description: '一排 40 根刻度随数值逐个点亮变蓝，指针向移动方向倾斜 ±10°，停下 250ms 回正。',
    demoComponent: TickSliderInput,
    promptZh:
      '按住拖动刻度条时，数值 0–40 实时变化，已越过的刻度逐根变蓝并增高到 22px，靠近指针的刻度放大 1.25 倍；指针向移动方向倾斜 10°，停下 250ms 后回正；数字以 150ms 淡入更新。',
    promptEn:
      'While dragging the tick bar, the value 0–40 updates live; passed ticks turn blue one by one and grow to 22px, ticks near the needle scale to 1.25; the needle leans 10° in the direction of movement and straightens 250ms after stopping; the number cross-fades within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .num { text-align: center; font-size: 36px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .num small { font-size: 12px; font-weight: 400; color: #a3a3a3; }
  .track { position: relative; display: flex; align-items: flex-end; justify-content: space-between; width: 300px; box-sizing: border-box; margin-top: 12px; padding: 16px 12px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; cursor: pointer; touch-action: none; }
  .tick { width: 4px; border-radius: 999px; background: #d4d4d4; transition: height 150ms ease, background 150ms ease; }
  .tick.on { background: #0ea5e9; }
  .needle { position: absolute; top: -6px; width: 2px; height: 16px; background: #171717; border-radius: 999px; transform: translateX(-50%); transition: left 120ms ease, transform 250ms ease; }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="num"><span id="num">18</span> <small>/ 40</small></div>
    <div class="track" id="track"><div class="needle" id="needle"></div></div>
    <div class="note">按住拖动，指针随方向倾斜，停下 250ms 回正</div>
  </div>
<script>
  var track = document.getElementById('track');
  var needle = document.getElementById('needle');
  var num = document.getElementById('num');
  var COUNT = 40;
  var value = 18;
  var leanTimer = null;
  for (var i = 0; i < COUNT; i++) {
    var t = document.createElement('div');
    t.className = 'tick';
    t.style.height = '12px';
    track.appendChild(t);
  }
  var ticks = Array.prototype.slice.call(track.querySelectorAll('.tick'));
  function paint(lean) {
    num.textContent = value;
    ticks.forEach(function (t, i) {
      t.classList.toggle('on', i < value);
      t.style.height = i < value ? '22px' : '12px';
    });
    needle.style.left = (12 + (value / COUNT) * (track.clientWidth - 24)) + 'px';
    needle.style.transform = 'translateX(-50%) rotate(' + (lean || 0) + 'deg)';
  }
  function update(clientX) {
    var rect = track.getBoundingClientRect();
    var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    var next = Math.round(ratio * COUNT);
    var lean = next > value ? 10 : next < value ? -10 : 0;
    value = next;
    paint(lean);
    if (leanTimer) clearTimeout(leanTimer);
    leanTimer = setTimeout(function () { paint(0); }, 250);
  }
  track.addEventListener('pointerdown', function (e) { track.setPointerCapture(e.pointerId); update(e.clientX); });
  track.addEventListener('pointermove', function (e) { if (e.buttons === 1) update(e.clientX); });
  paint(0);
</script>
</body>
</html>`,
    sourceUrl: 'https://www.nexus-ui.com/components/category/inputs-controls',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pricing-slider-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '定价滑块输入框',
    titleEn: 'Pricing Slider Input',
    description: '拖动人数滑块，总价实时滚动累加并显示档位，松手 4 人内吸附到最近档位。',
    demoComponent: PricingSliderInput,
    promptZh:
      '拖动 1–100 人滑块时，总价按每人 ¥12 实时计算，大号金额以 150ms 上滚动画更新，档位标签在小团队/成长版/业务版/企业版之间切换；松手时若与 10/25/50/75/100 档位相差 4 人以内，滑块自动吸附到该档位。',
    promptEn:
      'Dragging the 1–100 seat slider recomputes the total live at ¥12 per seat, the large amount rolling up with a 150ms animation, and the tier label switching between Small / Growth / Business / Enterprise; on release, if within 4 seats of a 10/25/50/75/100 tier, the slider snaps to that tier.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .price { text-align: center; font-size: 36px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .price small { font-size: 12px; font-weight: 400; color: #a3a3a3; }
  .tier { display: inline-block; margin: 8px 0 16px; padding: 4px 12px; border-radius: 999px; background: #f0f9ff; color: #0369a1; font-size: 12px; font-weight: 500; }
  .wrap { text-align: center; }
  input[type="range"] { width: 300px; accent-color: #0ea5e9; cursor: pointer; }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="price">¥<span id="price">240</span> <small>/ 月</small></div>
    <div class="tier" id="tier">小团队 · 20 人 × ¥12</div>
    <br>
    <input type="range" id="range" min="1" max="100" value="20">
    <div class="note">拖动滑块改人数，松手吸附到 10 / 25 / 50 / 75 / 100 档</div>
  </div>
<script>
  var range = document.getElementById('range');
  var price = document.getElementById('price');
  var tier = document.getElementById('tier');
  function paint() {
    var n = Number(range.value);
    price.textContent = n * 12;
    var t = n <= 25 ? '小团队' : n <= 50 ? '成长版' : n <= 75 ? '业务版' : '企业版';
    tier.textContent = t + ' · ' + n + ' 人 × ¥12';
  }
  range.addEventListener('input', paint);
  range.addEventListener('change', function () {
    var points = [10, 25, 50, 75, 100];
    var n = Number(range.value);
    var best = points[0];
    points.forEach(function (p) { if (Math.abs(p - n) < Math.abs(best - n)) best = p; });
    if (Math.abs(best - n) <= 4) { range.value = best; paint(); }
  });
  paint();
</script>
</body>
</html>`,
    sourceUrl: 'https://gsapvault.com/ui-elements/category/inputs-controls',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-stepper-input',
    componentCategory: '输入与表单',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性步进输入框',
    titleEn: 'Elastic Stepper Input',
    description: '点 ＋/− 时数字像计数轮一样以弹簧滚动切换，圆点轨道同步拉伸点亮。',
    demoComponent: ElasticStepperInput,
    promptZh:
      '点击 ＋/− 时，数字以 spring(stiffness:400, damping:28) 从上方或下方 24px 处滚动进入，旧数字反向滑出；下方 10 个圆点中已达数量的圆点放大到 1.35 倍并变蓝；按钮按下时 scale(0.85)，到 0 或 10 时禁用。',
    promptEn:
      'Tapping ＋/− rolls the number in like a counter wheel with spring(stiffness:400, damping:28), entering from 24px above or below while the old number slides out the opposite way; the filled dots among the 10 below scale to 1.35 and turn blue; buttons scale to 0.85 while pressed and disable at 0 or 10.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .row { display: flex; align-items: center; gap: 16px; }
  .btn { width: 40px; height: 40px; border: 1px solid #d4d4d4; border-radius: 50%; background: #fff; font-size: 18px; cursor: pointer; transition: transform 120ms ease; }
  .btn:active { transform: scale(.85); }
  .btn:disabled { opacity: .3; }
  .numbox { width: 64px; height: 48px; overflow: hidden; text-align: center; }
  .num { display: block; font-size: 32px; font-weight: 700; line-height: 48px; font-variant-numeric: tabular-nums; animation: roll 250ms cubic-bezier(.34,1.56,.64,1); }
  @keyframes roll { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
  .dots { display: flex; gap: 6px; margin-top: 16px; justify-content: center; }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: #d4d4d4; transition: all 200ms cubic-bezier(.34,1.56,.64,1); }
  .dot.on { background: #0ea5e9; transform: scale(1.35); }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="row">
      <button class="btn" id="minus" type="button">−</button>
      <div class="numbox"><span class="num" id="num">3</span></div>
      <button class="btn" id="plus" type="button">＋</button>
    </div>
    <div class="dots" id="dots"></div>
    <div class="note">点 ＋/−，数字以弹簧滚动切换，圆点同步点亮</div>
  </div>
<script>
  var value = 3;
  var num = document.getElementById('num');
  var dots = document.getElementById('dots');
  var minus = document.getElementById('minus');
  var plus = document.getElementById('plus');
  for (var i = 0; i < 10; i++) {
    var d = document.createElement('span');
    d.className = 'dot';
    dots.appendChild(d);
  }
  function paint() {
    num.textContent = value;
    num.style.animation = 'none';
    void num.offsetWidth;
    num.style.animation = '';
    dots.querySelectorAll('.dot').forEach(function (d, i) { d.classList.toggle('on', i < value); });
    minus.disabled = value === 0;
    plus.disabled = value === 10;
  }
  minus.addEventListener('click', function () { value = Math.max(0, value - 1); paint(); });
  plus.addEventListener('click', function () { value = Math.min(10, value + 1); paint(); });
  paint();
</script>
</body>
</html>`,
    sourceUrl: 'https://www.nexus-ui.com/components/category/inputs-controls',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-number-input',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽数字输入框',
    titleEn: 'Drag Number Input',
    description: '按住数字左右拖动 scrub 数值，每 2px 改 1 单位，拖动时卡片放大并显示实时速度。',
    demoComponent: DragNumberInput,
    promptZh:
      '按住数字左右拖动时，数值按每 2px 变化 1 单位在 0–999 之间增减，卡片放大到 1.03 并出现蓝色边框与光晕；下方实时显示拖动速度 px/ms；松手后卡片在 150ms 内恢复原样。',
    promptEn:
      'Holding the number and dragging sideways scrubs the value by 1 unit per 2px between 0–999, while the card scales to 1.03 with a blue border and glow; the current drag speed in px/ms shows live below; on release the card settles back within 150ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .num { padding: 16px 24px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; font-size: 36px; font-weight: 700; font-variant-numeric: tabular-nums; cursor: ew-resize; user-select: none; transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease; }
  .num small { font-size: 12px; font-weight: 400; color: #a3a3a3; }
  .num.drag { transform: scale(1.03); border-color: #0ea5e9; background: #f0f9ff; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="num" id="num">24 <small>px</small></div>
    <div class="note" id="note">按住数字左右拖动 scrub 数值</div>
  </div>
<script>
  var el = document.getElementById('num');
  var note = document.getElementById('note');
  var value = 24;
  var startX = 0, startV = 0, lastX = 0, lastT = 0, dragging = false;
  el.addEventListener('pointerdown', function (e) {
    dragging = true;
    startX = e.clientX; startV = value; lastX = e.clientX; lastT = performance.now();
    el.setPointerCapture(e.pointerId);
    el.classList.add('drag');
  });
  el.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var now = performance.now();
    var v = Math.round(((e.clientX - lastX) / Math.max(1, now - lastT)) * 100) / 100;
    lastX = e.clientX; lastT = now;
    value = Math.max(0, Math.min(999, Math.round(startV + (e.clientX - startX) / 2)));
    el.firstChild.textContent = value + ' ';
    note.textContent = '拖动中 · 速度 ' + v + ' px/ms，每 2px 改 1 单位';
  });
  el.addEventListener('pointerup', function () {
    dragging = false;
    el.classList.remove('drag');
    note.textContent = '按住数字左右拖动 scrub 数值';
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://reactmotionkit.com/docs/components/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'input-dissolve',
    componentCategory: '输入与表单',
    interactionType: '状态切换',
    titleZh: '发送消散输入框',
    titleEn: 'Input Dissolve',
    description: '点发送后文字从末字起每 30ms 依次碎成微粒向上飘散，输入框随之清空。',
    demoComponent: InputDissolve,
    promptZh:
      '点击发送后，输入框文字从最后一个字起每 30ms 依次向上飘散：每个字在 700ms 内以 ease-out 上移 28–44px、横向偏移 ±6–18px、缩小到 0.4 倍并淡出；全部飘散后输入框清空，可继续输入。',
    promptEn:
      'On send, the field text dissolves letter by letter starting from the last one every 30ms: each character drifts up 28–44px, sideways ±6–18px, shrinks to 0.4× and fades out over 700ms with ease-out; once all letters are gone the field is cleared and ready for new input.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .box { position: relative; display: flex; align-items: center; gap: 8px; width: 300px; padding: 8px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .box:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .box input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; }
  .box button { border: 0; border-radius: 999px; background: #171717; color: #fff; padding: 6px 14px; font-size: 12px; font-weight: 600; cursor: pointer; }
  .box button:active { transform: scale(.9); }
  .burst { position: absolute; left: 12px; bottom: 100%; margin-bottom: 4px; display: flex; pointer-events: none; }
  .burst span { display: inline-block; font-size: 14px; color: #737373; transition: transform 700ms ease-out, opacity 700ms ease-out; }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="box" id="box">
      <input id="input" type="text" value="你好，今天天气真好">
      <button id="send" type="button">发送</button>
    </div>
    <div class="note">点发送，文字从末字起每 30ms 依次碎散飘走</div>
  </div>
<script>
  var box = document.getElementById('box');
  var input = document.getElementById('input');
  document.getElementById('send').addEventListener('click', function () {
    var text = input.value;
    if (!text.trim()) return;
    var burst = document.createElement('div');
    burst.className = 'burst';
    text.split('').forEach(function (ch) {
      var s = document.createElement('span');
      s.textContent = ch === ' ' ? ' ' : ch;
      burst.appendChild(s);
    });
    box.appendChild(burst);
    input.value = '';
    var spans = Array.prototype.slice.call(burst.querySelectorAll('span'));
    spans.forEach(function (s, i) {
      var delay = (spans.length - 1 - i) * 30;
      var dx = (i % 2 === 0 ? -1 : 1) * (6 + (i % 4) * 4);
      var dy = -28 - (i % 3) * 8;
      setTimeout(function () {
        s.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(.4)';
        s.style.opacity = '0';
      }, delay);
    });
    setTimeout(function () { burst.remove(); }, 700 + spans.length * 30 + 100);
  });
</script>
</body>
</html>`,
    sourceUrl: 'https://beamline-staging.dprvda.workers.dev/components/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'emoji-picker-input',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '表情选择输入框',
    titleEn: 'Emoji Picker Input',
    description: '点笑脸按钮弹出 12 格表情网格，选中后表情以弹簧缩放回填，气泡 180ms 淡入。',
    demoComponent: EmojiPickerInput,
    promptZh:
      '点击笑脸按钮时，表情网格气泡在 180ms 内以 ease-out 从透明度 0、y 偏移 -6px、scale(0.97) 淡入展开；点击任一表情后气泡收起，按钮上的表情以 spring(stiffness:500, damping:18) 从 scale(0.5) 旋转弹入；悬停表情放大 1.25 倍。',
    promptEn:
      'Tapping the smiley opens the 12-emoji grid popover, fading in within 180ms with ease-out from opacity 0, y -6px, scale(0.97); picking an emoji closes the popover and the button emoji springs in from scale(0.5) with a rotation using spring(stiffness:500, damping:18); hovering an emoji scales it to 1.25.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { position: relative; width: 300px; }
  .field { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid #d4d4d4; border-radius: 12px; background: #fff; }
  .field:focus-within { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .field input { flex: 1; min-width: 0; border: 0; outline: 0; font-size: 14px; }
  .emo { border: 0; background: none; font-size: 22px; line-height: 1; cursor: pointer; transition: transform 150ms cubic-bezier(.34,1.56,.64,1); }
  .emo:active { transform: scale(.85); }
  .pop { position: absolute; left: 0; top: calc(100% + 8px); display: grid; grid-template-columns: repeat(6, 1fr); gap: 4px; width: 240px; padding: 8px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.15); animation: pop 180ms ease-out; }
  @keyframes pop { from { opacity: 0; transform: translateY(-6px) scale(.97); } to { opacity: 1; transform: none; } }
  .pop button { border: 0; border-radius: 8px; background: none; padding: 6px 0; font-size: 20px; cursor: pointer; transition: transform 100ms ease; }
  .pop button:hover { transform: scale(1.25); background: #f5f5f5; }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="wrap">
      <div class="field">
        <button class="emo" id="emo" type="button">😀</button>
        <input type="text" placeholder="配上表情，说点什么…">
      </div>
      <div class="pop" id="pop" hidden></div>
    </div>
    <div class="note">点笑脸打开表情网格，选中后弹簧弹回按钮</div>
  </div>
<script>
  var emojis = ['😀','😂','😍','🤔','😎','🥳','😴','🤯','😢','👍','🔥','🎉'];
  var emo = document.getElementById('emo');
  var pop = document.getElementById('pop');
  emojis.forEach(function (e) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = e;
    b.addEventListener('click', function () {
      emo.textContent = e;
      pop.hidden = true;
      emo.style.transform = 'scale(.5) rotate(-20deg)';
      setTimeout(function () { emo.style.transform = ''; }, 30);
    });
    pop.appendChild(b);
  });
  emo.addEventListener('click', function () { pop.hidden = !pop.hidden; });
</script>
</body>
</html>`,
    sourceUrl: 'https://beamline-staging.dprvda.workers.dev/components/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'recurrence-picker-form',
    componentCategory: '输入与表单',
    interactionType: '展开/折叠',
    titleZh: '重复规则表单',
    titleEn: 'Recurrence Picker Form',
    description: '选每天/每周/每月后，规则实时写成一句话，周模式可多选星期，胶囊滑动跟随。',
    demoComponent: RecurrencePickerForm,
    promptZh:
      '切换每天/每周/每月时，黑色胶囊以 spring(stiffness:400, damping:30) 滑到所选频率；选“每周”时星期圆钮区在 200ms 内淡入，可多选星期；下方规则句子实时拼成“每周一周三、周五 09:00 重复”，200ms 内淡入更新。',
    promptEn:
      'Switching daily / weekly / monthly slides the black capsule to the chosen frequency with spring(stiffness:400, damping:30); picking "Weekly" fades in the weekday round buttons within 200ms for multi-select; the rule sentence below composes live as "Every Mon, Wed, Fri at 09:00" and cross-fades within 200ms.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .card { width: 300px; padding: 16px; border: 1px solid #e5e5e5; border-radius: 16px; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.05); }
  .freq { display: flex; gap: 8px; }
  .freq button { border: 0; border-radius: 999px; background: #f5f5f5; padding: 6px 16px; font-size: 12px; font-weight: 500; cursor: pointer; transition: all 150ms ease; }
  .freq button.sel { background: #171717; color: #fff; }
  .days { display: flex; gap: 6px; margin-top: 12px; }
  .days button { width: 32px; height: 32px; border: 0; border-radius: 50%; background: #f5f5f5; font-size: 12px; font-weight: 500; cursor: pointer; transition: all 150ms ease; }
  .days button:active { transform: scale(.9); }
  .days button.sel { background: #0ea5e9; color: #fff; }
  .time { display: flex; align-items: center; gap: 8px; margin-top: 12px; font-size: 12px; color: #737373; }
  .time input { padding: 6px 8px; border: 1px solid #d4d4d4; border-radius: 8px; font-size: 14px; outline: none; }
  .sentence { margin-top: 12px; padding: 8px 12px; border-radius: 8px; background: #f0f9ff; color: #0369a1; font-size: 12px; font-weight: 500; }
</style>
</head>
<body>
  <div class="card">
    <div class="freq" id="freq">
      <button type="button">每天</button>
      <button type="button" class="sel">每周</button>
      <button type="button">每月</button>
    </div>
    <div class="days" id="days"></div>
    <div class="time">时间 <input type="time" id="time" value="09:00"></div>
    <div class="sentence" id="sentence"></div>
  </div>
<script>
  var freq = '每周';
  var days = ['一', '三', '五'];
  var timeEl = document.getElementById('time');
  var sentence = document.getElementById('sentence');
  var daysEl = document.getElementById('days');
  var freqBtns = Array.prototype.slice.call(document.querySelectorAll('#freq button'));
  ['一','二','三','四','五','六','日'].forEach(function (d) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = d;
    b.addEventListener('click', function () {
      var i = days.indexOf(d);
      if (i === -1) days.push(d); else days.splice(i, 1);
      paint();
    });
    daysEl.appendChild(b);
  });
  function paint() {
    freqBtns.forEach(function (b) { b.classList.toggle('sel', b.textContent === freq); });
    daysEl.style.display = freq === '每周' ? 'flex' : 'none';
    daysEl.querySelectorAll('button').forEach(function (b) { b.classList.toggle('sel', days.indexOf(b.textContent) !== -1); });
    var s = freq === '每天' ? '每天 ' + timeEl.value + ' 重复'
      : freq === '每周' ? '每周' + (days.length ? ' ' + days.map(function (d) { return '周' + d; }).join('、') : '（未选星期）') + ' ' + timeEl.value + ' 重复'
      : '每月 1 日 ' + timeEl.value + ' 重复';
    sentence.textContent = s;
  }
  freqBtns.forEach(function (b) {
    b.addEventListener('click', function () { freq = b.textContent; paint(); });
  });
  timeEl.addEventListener('change', paint);
  paint();
</script>
</body>
</html>`,
    sourceUrl: 'https://reactmotionkit.com/docs/components/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'transfer-list-form',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '穿梭选择表单',
    titleEn: 'Transfer List Form',
    description: '左右两栏之间点选转移任务，行以 180ms 布局动画滑过，≫/≪ 全部转移。',
    demoComponent: TransferListForm,
    promptZh:
      '点击左侧一行时，该行在 180ms 内以 ease-out 从 scale(0.9)、透明度 0 滑入右侧“已选”栏，同时左侧行以布局动画补位；点击右侧行移回左侧；≫/≪ 按钮一次性转移全部行，空栏显示提示文字。',
    promptEn:
      'Clicking a row on the left slides it into the right "Selected" column within 180ms with ease-out from scale(0.9) and opacity 0, while the remaining left rows reflow with a layout animation; clicking a right row moves it back; the ≫ / ≪ buttons transfer all rows at once, and an empty column shows a hint.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .wrap { display: flex; align-items: flex-start; gap: 8px; }
  .col { width: 128px; padding: 8px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; }
  .col small { display: block; padding: 0 4px 4px; font-size: 11px; font-weight: 500; color: #a3a3a3; }
  .col ul { list-style: none; margin: 0; padding: 0; min-height: 132px; }
  .col li { display: flex; justify-content: space-between; margin-bottom: 4px; padding: 8px 10px; border-radius: 8px; background: #f5f5f5; font-size: 12px; cursor: pointer; animation: in 180ms ease-out; transition: background 150ms ease; }
  .col li:hover { background: #f0f9ff; color: #0369a1; }
  @keyframes in { from { opacity: 0; transform: scale(.9); } to { opacity: 1; transform: none; } }
  .mid { display: flex; flex-direction: column; gap: 8px; padding-top: 32px; }
  .mid button { border: 1px solid #d4d4d4; border-radius: 999px; background: #fff; padding: 6px 10px; font-size: 12px; cursor: pointer; }
  .mid button:active { transform: scale(.9); }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="wrap">
      <div class="col"><small id="leftCount"></small><ul id="left"></ul></div>
      <div class="mid">
        <button type="button" id="allRight">≫</button>
        <button type="button" id="allLeft">≪</button>
      </div>
      <div class="col"><small id="rightCount"></small><ul id="right"></ul></div>
    </div>
    <div class="note">点一行在两栏间转移，≫ / ≪ 全部转移</div>
  </div>
<script>
  var left = ['设计评审', '开发联调', '测试验收', '上线发布', '复盘总结'];
  var right = [];
  var leftEl = document.getElementById('left');
  var rightEl = document.getElementById('right');
  function render() {
    document.getElementById('leftCount').textContent = '待选 · ' + left.length;
    document.getElementById('rightCount').textContent = '已选 · ' + right.length;
    leftEl.innerHTML = '';
    rightEl.innerHTML = '';
    left.forEach(function (item) { leftEl.appendChild(row(item, true)); });
    right.forEach(function (item) { rightEl.appendChild(row(item, false)); });
  }
  function row(item, toRight) {
    var li = document.createElement('li');
    li.textContent = item + ' ';
    var arrow = document.createElement('span');
    arrow.textContent = toRight ? '›' : '‹';
    li.appendChild(arrow);
    li.addEventListener('click', function () {
      if (toRight) { left = left.filter(function (x) { return x !== item; }); right.push(item); }
      else { right = right.filter(function (x) { return x !== item; }); left.push(item); }
      render();
    });
    return li;
  }
  document.getElementById('allRight').addEventListener('click', function () { right = right.concat(left); left = []; render(); });
  document.getElementById('allLeft').addEventListener('click', function () { left = left.concat(right); right = []; render(); });
  render();
</script>
</body>
</html>`,
    sourceUrl: 'https://reactmotionkit.com/docs/components/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'sort-reorder-form',
    componentCategory: '输入与表单',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽排序表单',
    titleEn: 'Sort Reorder Form',
    description: '拖动字段行的手柄上下换位，邻行以弹簧让位滑开，松手落位并更新序号。',
    demoComponent: SortReorderForm,
    promptZh:
      '拖动某行手柄时，经过的行以 spring(stiffness:400, damping:30) 让位滑开，目标位置出现蓝色描边与淡蓝光晕；松手后该行在 150ms 内落位，全部行的“第 N 位”序号同步更新；也可用行尾 ▲/▼ 逐位移动。',
    promptEn:
      'Dragging a row by its handle makes the rows it passes slide aside with spring(stiffness:400, damping:30), while the drop target shows a blue border and light-blue glow; on release the row settles within 150ms and every row "No. N" label updates; the ▲ / ▼ buttons at each row end also move it one step.',
    codeSnippet: `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f5f5f4; font-family: system-ui; }
  .list { width: 300px; }
  .row { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; padding: 10px 12px; border: 1px solid #e5e5e5; border-radius: 12px; background: #fff; font-size: 14px; cursor: grab; box-shadow: 0 1px 4px rgba(0,0,0,.05); transition: border-color 150ms ease, box-shadow 150ms ease; }
  .row.over { border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,.2); }
  .row .grip { color: #a3a3a3; }
  .row .name { flex: 1; }
  .row .pos { padding: 2px 6px; border-radius: 6px; background: #f5f5f5; font-size: 10px; color: #a3a3a3; }
  .note { margin-top: 12px; text-align: center; font-size: 12px; color: #737373; }
</style>
</head>
<body>
  <div>
    <div class="list" id="list"></div>
    <div class="note">拖动手柄上下换位，松手落位并更新序号</div>
  </div>
<script>
  var fields = ['姓名', '邮箱', '手机号', '城市', '备注'];
  var list = document.getElementById('list');
  var dragFrom = -1;
  function render() {
    list.innerHTML = '';
    fields.forEach(function (f, i) {
      var row = document.createElement('div');
      row.className = 'row';
      row.draggable = true;
      row.innerHTML = '<span class="grip">⠿</span><span class="name">' + f + '</span><span class="pos">第 ' + (i + 1) + ' 位</span>';
      row.addEventListener('dragstart', function () { dragFrom = i; });
      row.addEventListener('dragover', function (e) { e.preventDefault(); row.classList.add('over'); });
      row.addEventListener('dragleave', function () { row.classList.remove('over'); });
      row.addEventListener('drop', function (e) {
        e.preventDefault();
        if (dragFrom === -1 || dragFrom === i) return;
        var moved = fields.splice(dragFrom, 1)[0];
        fields.splice(i, 0, moved);
        dragFrom = -1;
        render();
      });
      row.addEventListener('dragend', function () { dragFrom = -1; render(); });
      list.appendChild(row);
    });
  }
  render();
</script>
</body>
</html>`,
    sourceUrl: 'https://reactmotionkit.com/docs/components/category/forms',
    addedAt: '2026-12-08',
    source: 'official',
  },
];






