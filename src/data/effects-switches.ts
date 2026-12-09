import { lazy } from 'react';
const LiquidSlider = lazy(() => import('../demos/switches/LiquidSlider'));
const SegmentedCapsule = lazy(() => import('../demos/switches/SegmentedCapsule'));
const DampingKnob = lazy(() => import('../demos/switches/DampingKnob'));
const IosSwitch = lazy(() => import('../demos/switches/IosSwitch'));
const CheckboxDraw = lazy(() => import('../demos/switches/CheckboxDraw'));
const RadioRipple = lazy(() => import('../demos/switches/RadioRipple'));
const StarRating = lazy(() => import('../demos/switches/StarRating'));
const SegmentedControl = lazy(() => import('../demos/switches/SegmentedControl'));
const ColorSwatchPicker = lazy(() => import('../demos/switches/ColorSwatchPicker'));
const DayNightToggle = lazy(() => import('../demos/switches/DayNightToggle'));
const VolumeSlider = lazy(() => import('../demos/switches/VolumeSlider'));
const ChipMultiSelect = lazy(() => import('../demos/switches/ChipMultiSelect'));
const RangeSlider = lazy(() => import('../demos/switches/RangeSlider'));
const BrightnessSlider = lazy(() => import('../demos/switches/BrightnessSlider'));
const LinkedToggles = lazy(() => import('../demos/switches/LinkedToggles'));
const RadioCards = lazy(() => import('../demos/switches/RadioCards'));
const MultiSelectDropdown = lazy(() => import('../demos/switches/MultiSelectDropdown'));
const RatingSlider = lazy(() => import('../demos/switches/RatingSlider'));
const Stepper = lazy(() => import('../demos/switches/Stepper'));
const OpacitySlider = lazy(() => import('../demos/switches/OpacitySlider'));
const FontSizeSlider = lazy(() => import('../demos/switches/FontSizeSlider'));
const LabeledSwitch = lazy(() => import('../demos/switches/LabeledSwitch'));
const SlideToConfirm = lazy(() => import('../demos/switches/SlideToConfirm'));
const ThemeSwitcher = lazy(() => import('../demos/switches/ThemeSwitcher'));
const ToggleGroup = lazy(() => import('../demos/switches/ToggleGroup'));
const FlipSwitch = lazy(() => import('../demos/switches/FlipSwitch'));
const SwipeToggle = lazy(() => import('../demos/switches/SwipeToggle'));
const CheckboxGroup = lazy(() => import('../demos/switches/CheckboxGroup'));
const DropdownSelect = lazy(() => import('../demos/switches/DropdownSelect'));
const SizeSelector = lazy(() => import('../demos/switches/SizeSelector'));
const QuantityStepper = lazy(() => import('../demos/switches/QuantityStepper'));
const HueSlider = lazy(() => import('../demos/switches/HueSlider'));
const TemperatureSlider = lazy(() => import('../demos/switches/TemperatureSlider'));
const HeartRating = lazy(() => import('../demos/switches/HeartRating'));
const RadioPills = lazy(() => import('../demos/switches/RadioPills'));
const ToggleList = lazy(() => import('../demos/switches/ToggleList'));
const FaceRating = lazy(() => import('../demos/switches/FaceRating'));
const ProgressSlider = lazy(() => import('../demos/switches/ProgressSlider'));
const ToggleButton = lazy(() => import('../demos/switches/ToggleButton'));
const ColorWheelPicker = lazy(() => import('../demos/switches/ColorWheelPicker'));
const TimeSelector = lazy(() => import('../demos/switches/TimeSelector'));
const GridPicker = lazy(() => import('../demos/switches/GridPicker'));
const LikeDislike = lazy(() => import('../demos/switches/LikeDislike'));
const SegmentedTabs = lazy(() => import('../demos/switches/SegmentedTabs'));
const DurationPicker = lazy(() => import('../demos/switches/DurationPicker'));
const ModeSwitcher = lazy(() => import('../demos/switches/ModeSwitcher'));
const LockToggle = lazy(() => import('../demos/switches/LockToggle'));
const ContrastSlider = lazy(() => import('../demos/switches/ContrastSlider'));
const PaymentSelector = lazy(() => import('../demos/switches/PaymentSelector'));
const RotaryDetentSwitch = lazy(() => import('../demos/switches/RotaryDetentSwitch'));
const DialRadioSelector = lazy(() => import('../demos/switches/DialRadioSelector'));
const TriStateSwitch = lazy(() => import('../demos/switches/TriStateSwitch'));
const RockerSwitch = lazy(() => import('../demos/switches/RockerSwitch'));
const PullCordSwitch = lazy(() => import('../demos/switches/PullCordSwitch'));
const ToggleLatchSwitch = lazy(() => import('../demos/switches/ToggleLatchSwitch'));
const WheelPicker = lazy(() => import('../demos/switches/WheelPicker'));
const JellyRadio = lazy(() => import('../demos/switches/JellyRadio'));
const RubberSegmented = lazy(() => import('../demos/switches/RubberSegmented'));
const SquishSwitch = lazy(() => import('../demos/switches/SquishSwitch'));
const BellToggle = lazy(() => import('../demos/switches/BellToggle'));
const CheckIconPillToggle = lazy(() => import('../demos/switches/CheckIconPillToggle'));
const SlideThrowLever = lazy(() => import('../demos/switches/SlideThrowLever'));
const MasterSwitchCascade = lazy(() => import('../demos/switches/MasterSwitchCascade'));
const AbacusBeadSegments = lazy(() => import('../demos/switches/AbacusBeadSegments'));
const FlapBoardSelect = lazy(() => import('../demos/switches/FlapBoardSelect'));
const AddMorphStepper = lazy(() => import('../demos/switches/AddMorphStepper'));
const GlassKeyBank = lazy(() => import('../demos/switches/GlassKeyBank'));
const RotaryVolumeKnob = lazy(() => import('../demos/switches/RotaryVolumeKnob'));
const BristleSlider = lazy(() => import('../demos/switches/BristleSlider'));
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
    description: '',
    demoComponent: LiquidSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SegmentedCapsule,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DampingKnob,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: IosSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CheckboxDraw,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: RadioRipple,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: StarRating,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SegmentedControl,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ColorSwatchPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DayNightToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: VolumeSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ChipMultiSelect,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: RangeSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: BrightnessSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: LinkedToggles,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: RadioCards,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: MultiSelectDropdown,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: RatingSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: Stepper,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: OpacitySlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: FontSizeSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: LabeledSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SlideToConfirm,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ThemeSwitcher,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ToggleGroup,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: FlipSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SwipeToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CheckboxGroup,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DropdownSelect,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SizeSelector,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: QuantityStepper,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: HueSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TemperatureSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: HeartRating,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: RadioPills,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ToggleList,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: FaceRating,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ProgressSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ToggleButton,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ColorWheelPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TimeSelector,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: GridPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: LikeDislike,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SegmentedTabs,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DurationPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ModeSwitcher,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: LockToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ContrastSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: PaymentSelector,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: RotaryDetentSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'dial-radio-selector',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '拨盘单选器',
    titleEn: 'Dial Radio Selector',
    description: '',
    demoComponent: DialRadioSelector,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tri-state-switch',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '三态开关',
    titleEn: 'Tri-State Switch',
    description: '',
    demoComponent: TriStateSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rocker-switch',
    componentCategory: '开关与选择器',
    interactionType: '按压/点击反馈',
    titleZh: '翘板开关',
    titleEn: 'Rocker Switch',
    description: '',
    demoComponent: RockerSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pull-cord-switch',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '拉绳开关',
    titleEn: 'Pull Cord Switch',
    description: '',
    demoComponent: PullCordSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'toggle-latch-switch',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '安全盖锁扣开关',
    titleEn: 'Safety Cover Latch Switch',
    description: '',
    demoComponent: ToggleLatchSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'wheel-picker',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '滚轮选择器',
    titleEn: 'Wheel Picker',
    description: '',
    demoComponent: WheelPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'jelly-radio',
    componentCategory: '开关与选择器',
    interactionType: '物理回弹/惯性',
    titleZh: '果冻单选组',
    titleEn: 'Jelly Radio Group',
    description: '',
    demoComponent: JellyRadio,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rubber-segmented',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '橡皮筋分段选择器',
    titleEn: 'Rubber Segmented Control',
    description: '',
    demoComponent: RubberSegmented,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'squish-switch',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '挤压开关',
    titleEn: 'Squish Switch',
    description: '',
    demoComponent: SquishSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bell-toggle',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '铃铛提醒开关',
    titleEn: 'Bell Reminder Toggle',
    description: '',
    demoComponent: BellToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'check-icon-pill-toggle',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '勾选图标胶囊开关',
    titleEn: 'Check Icon Pill Toggle',
    description: '',
    demoComponent: CheckIconPillToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slide-throw-lever',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动拉杆开关',
    titleEn: 'Slide Throw Lever',
    description: '',
    demoComponent: SlideThrowLever,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'master-switch-cascade',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '主开关级联',
    titleEn: 'Master Switch Cascade',
    description: '',
    demoComponent: MasterSwitchCascade,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'abacus-bead-segments',
    componentCategory: '开关与选择器',
    interactionType: '物理回弹/惯性',
    titleZh: '算盘珠分段选择器',
    titleEn: 'Abacus Bead Segmented Selector',
    description: '',
    demoComponent: AbacusBeadSegments,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flap-board-select',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '翻牌选择器',
    titleEn: 'Flap Board Selector',
    description: '',
    demoComponent: FlapBoardSelect,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'add-morph-stepper',
    componentCategory: '开关与选择器',
    interactionType: '形变/变形',
    titleZh: '添加变形步进器',
    titleEn: 'Add Morph Stepper',
    description: '',
    demoComponent: AddMorphStepper,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'glass-key-bank',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '玻璃按键选择组',
    titleEn: 'Glass Key Bank',
    description: '',
    demoComponent: GlassKeyBank,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rotary-volume-knob',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '音量旋钮',
    titleEn: 'Rotary Volume Knob',
    description: '',
    demoComponent: RotaryVolumeKnob,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bristle-slider',
    componentCategory: '开关与选择器',
    interactionType: '拖拽/滑动',
    titleZh: '刷毛滑块',
    titleEn: 'Bristle Slider',
    description: '',
    demoComponent: BristleSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
];
