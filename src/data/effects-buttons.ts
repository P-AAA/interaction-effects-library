import { lazy } from 'react';
const RippleFollowButton = lazy(() => import('../demos/buttons/RippleFollowButton'));
const MagneticButton = lazy(() => import('../demos/buttons/MagneticButton'));
const CheckDrawButton = lazy(() => import('../demos/buttons/CheckDrawButton'));
const LoadingButton = lazy(() => import('../demos/buttons/LoadingButton'));
const ShineSweepButton = lazy(() => import('../demos/buttons/ShineSweepButton'));
const JellyButton = lazy(() => import('../demos/buttons/JellyButton'));
const LikeBurstButton = lazy(() => import('../demos/buttons/LikeBurstButton'));
const HoldToConfirmButton = lazy(() => import('../demos/buttons/HoldToConfirmButton'));
const SplitButton = lazy(() => import('../demos/buttons/SplitButton'));
const IconMorphButton = lazy(() => import('../demos/buttons/IconMorphButton'));
const NeonGlowButton = lazy(() => import('../demos/buttons/NeonGlowButton'));
const CountdownButton = lazy(() => import('../demos/buttons/CountdownButton'));
const GradientShiftButton = lazy(() => import('../demos/buttons/GradientShiftButton'));
const SlideFillButton = lazy(() => import('../demos/buttons/SlideFillButton'));
const FlipTextButton = lazy(() => import('../demos/buttons/FlipTextButton'));
const GlowPulseButton = lazy(() => import('../demos/buttons/GlowPulseButton'));
const IconSlideButton = lazy(() => import('../demos/buttons/IconSlideButton'));
const SuccessMorphButton = lazy(() => import('../demos/buttons/SuccessMorphButton'));
const ProgressButton = lazy(() => import('../demos/buttons/ProgressButton'));
const PlayPauseMorphButton = lazy(() => import('../demos/buttons/PlayPauseMorphButton'));
const SendFlyButton = lazy(() => import('../demos/buttons/SendFlyButton'));
const CopyFeedbackButton = lazy(() => import('../demos/buttons/CopyFeedbackButton'));
const RefreshSpinButton = lazy(() => import('../demos/buttons/RefreshSpinButton'));
const ShareSpreadButton = lazy(() => import('../demos/buttons/ShareSpreadButton'));
const BorderDrawButton = lazy(() => import('../demos/buttons/BorderDrawButton'));
const ShadowLiftButton = lazy(() => import('../demos/buttons/ShadowLiftButton'));
const Tilt3dButton = lazy(() => import('../demos/buttons/Tilt3dButton'));
const ArrowNudgeButton = lazy(() => import('../demos/buttons/ArrowNudgeButton'));
const UnderlineSlideButton = lazy(() => import('../demos/buttons/UnderlineSlideButton'));
const DoubleLayerButton = lazy(() => import('../demos/buttons/DoubleLayerButton'));
const PressDepthButton = lazy(() => import('../demos/buttons/PressDepthButton'));
const KeyboardKeyButton = lazy(() => import('../demos/buttons/KeyboardKeyButton'));
const DisabledShakeButton = lazy(() => import('../demos/buttons/DisabledShakeButton'));
const BookmarkSaveButton = lazy(() => import('../demos/buttons/BookmarkSaveButton'));
const DownloadButton = lazy(() => import('../demos/buttons/DownloadButton'));
const FollowButton = lazy(() => import('../demos/buttons/FollowButton'));
const AddToCartButton = lazy(() => import('../demos/buttons/AddToCartButton'));
const MicRecordButton = lazy(() => import('../demos/buttons/MicRecordButton'));
const EyeToggleButton = lazy(() => import('../demos/buttons/EyeToggleButton'));
const ExpandFabButton = lazy(() => import('../demos/buttons/ExpandFabButton'));
const MoreOptionsButton = lazy(() => import('../demos/buttons/MoreOptionsButton'));
const SlideUnlockButton = lazy(() => import('../demos/buttons/SlideUnlockButton'));
const SwipeConfirmButton = lazy(() => import('../demos/buttons/SwipeConfirmButton'));
const SpringBounceButton = lazy(() => import('../demos/buttons/SpringBounceButton'));
const WobbleButton = lazy(() => import('../demos/buttons/WobbleButton'));
const ElasticStretchButton = lazy(() => import('../demos/buttons/ElasticStretchButton'));
const StarBurstButton = lazy(() => import('../demos/buttons/StarBurstButton'));
const SparkleButton = lazy(() => import('../demos/buttons/SparkleButton'));
const ScrollDownButton = lazy(() => import('../demos/buttons/ScrollDownButton'));
const LiquidRiseButton = lazy(() => import('../demos/buttons/LiquidRiseButton'));
const SkewSlideButton = lazy(() => import('../demos/buttons/SkewSlideButton'));
const GooeyMergeButton = lazy(() => import('../demos/buttons/GooeyMergeButton'));
const GradientBorderButton = lazy(() => import('../demos/buttons/GradientBorderButton'));
const IconBounceButton = lazy(() => import('../demos/buttons/IconBounceButton'));
const SpotlightFollowButton = lazy(() => import('../demos/buttons/SpotlightFollowButton'));
const ConfettiBurstButton = lazy(() => import('../demos/buttons/ConfettiBurstButton'));
const MorphPillButton = lazy(() => import('../demos/buttons/MorphPillButton'));
const Flip3dButton = lazy(() => import('../demos/buttons/Flip3dButton'));
const ExpandingRingButton = lazy(() => import('../demos/buttons/ExpandingRingButton'));
const ScrambleTextButton = lazy(() => import('../demos/buttons/ScrambleTextButton'));
const FoldCornerButton = lazy(() => import('../demos/buttons/FoldCornerButton'));
const RotatingHaloButton = lazy(() => import('../demos/buttons/RotatingHaloButton'));
const HeartbeatButton = lazy(() => import('../demos/buttons/HeartbeatButton'));
const SnakeBorderButton = lazy(() => import('../demos/buttons/SnakeBorderButton'));
const PowerGlowButton = lazy(() => import('../demos/buttons/PowerGlowButton'));
const ShutterFlashButton = lazy(() => import('../demos/buttons/ShutterFlashButton'));
const BellShakeButton = lazy(() => import('../demos/buttons/BellShakeButton'));
const UploadFlyButton = lazy(() => import('../demos/buttons/UploadFlyButton'));
const ChatPopButton = lazy(() => import('../demos/buttons/ChatPopButton'));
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
    description: '',
    demoComponent: RippleFollowButton,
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
    id: 'magnetic-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '磁吸按钮',
    titleEn: 'Magnetic Button',
    description: '',
    demoComponent: MagneticButton,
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
    id: 'check-draw-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '勾选描边按钮',
    titleEn: 'Check Draw Button',
    description: '',
    demoComponent: CheckDrawButton,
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
    id: 'loading-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '加载按钮',
    titleEn: 'Loading Button',
    description: '',
    demoComponent: LoadingButton,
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
    id: 'shine-sweep-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '流光扫过按钮',
    titleEn: 'Shine Sweep Button',
    description: '',
    demoComponent: ShineSweepButton,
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
    id: 'jelly-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '果冻按钮',
    titleEn: 'Jelly Button',
    description: '',
    demoComponent: JellyButton,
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
    id: 'like-burst-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '点赞粒子爆发',
    titleEn: 'Like Burst Button',
    description: '',
    demoComponent: LikeBurstButton,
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
    id: 'hold-to-confirm',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '长按确认按钮',
    titleEn: 'Hold to Confirm Button',
    description: '',
    demoComponent: HoldToConfirmButton,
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
    id: 'split-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '分段按钮',
    titleEn: 'Split Button',
    description: '',
    demoComponent: SplitButton,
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
    id: 'icon-morph-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '图标形变按钮',
    titleEn: 'Icon Morph Button',
    description: '',
    demoComponent: IconMorphButton,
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
    id: 'neon-glow-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '霓虹光晕按钮',
    titleEn: 'Neon Glow Button',
    description: '',
    demoComponent: NeonGlowButton,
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
    id: 'countdown-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '倒计时按钮',
    titleEn: 'Countdown Button',
    description: '',
    demoComponent: CountdownButton,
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
    id: 'gradient-shift-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '渐变流动按钮',
    titleEn: 'Gradient Shift Button',
    description: '',
    demoComponent: GradientShiftButton,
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
    id: 'slide-fill-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '滑动填充按钮',
    titleEn: 'Slide Fill Button',
    description: '',
    demoComponent: SlideFillButton,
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
    id: 'flip-text-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '文字翻转按钮',
    titleEn: 'Flip Text Button',
    description: '',
    demoComponent: FlipTextButton,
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
    id: 'glow-pulse-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '辉光脉冲按钮',
    titleEn: 'Glow Pulse Button',
    description: '',
    demoComponent: GlowPulseButton,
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
    id: 'icon-slide-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '图标滑动按钮',
    titleEn: 'Icon Slide Button',
    description: '',
    demoComponent: IconSlideButton,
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
    id: 'success-morph-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '成功形变按钮',
    titleEn: 'Success Morph Button',
    description: '',
    demoComponent: SuccessMorphButton,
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
    id: 'progress-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '进度按钮',
    titleEn: 'Progress Button',
    description: '',
    demoComponent: ProgressButton,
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
    id: 'play-pause-morph-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '播放暂停形变按钮',
    titleEn: 'Play Pause Morph Button',
    description: '',
    demoComponent: PlayPauseMorphButton,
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
    id: 'send-fly-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '发送飞行动画按钮',
    titleEn: 'Send Fly Button',
    description: '',
    demoComponent: SendFlyButton,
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
    id: 'copy-feedback-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '复制反馈按钮',
    titleEn: 'Copy Feedback Button',
    description: '',
    demoComponent: CopyFeedbackButton,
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
    id: 'refresh-spin-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '刷新旋转按钮',
    titleEn: 'Refresh Spin Button',
    description: '',
    demoComponent: RefreshSpinButton,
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
    id: 'share-spread-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '分享扩散按钮',
    titleEn: 'Share Spread Button',
    description: '',
    demoComponent: ShareSpreadButton,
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
    id: 'border-draw-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '描边环绕按钮',
    titleEn: 'Border Draw Button',
    description: '',
    demoComponent: BorderDrawButton,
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
    id: 'shadow-lift-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '阴影抬升按钮',
    titleEn: 'Shadow Lift Button',
    description: '',
    demoComponent: ShadowLiftButton,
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
    id: 'tilt-3d-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '3D倾斜按钮',
    titleEn: 'Tilt 3D Button',
    description: '',
    demoComponent: Tilt3dButton,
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
    id: 'arrow-nudge-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '箭头位移按钮',
    titleEn: 'Arrow Nudge Button',
    description: '',
    demoComponent: ArrowNudgeButton,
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
    id: 'underline-slide-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '下划线滑入按钮',
    titleEn: 'Underline Slide Button',
    description: '',
    demoComponent: UnderlineSlideButton,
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
    id: 'double-layer-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '双层叠影按钮',
    titleEn: 'Double Layer Button',
    description: '',
    demoComponent: DoubleLayerButton,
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
    id: 'press-depth-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '按压下沉按钮',
    titleEn: 'Press Depth Button',
    description: '',
    demoComponent: PressDepthButton,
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
    id: 'keyboard-key-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '键盘按键按钮',
    titleEn: 'Keyboard Key Button',
    description: '',
    demoComponent: KeyboardKeyButton,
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
    id: 'disabled-shake-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '禁用抖动按钮',
    titleEn: 'Disabled Shake Button',
    description: '',
    demoComponent: DisabledShakeButton,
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
    id: 'bookmark-save-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '收藏保存按钮',
    titleEn: 'Bookmark Save Button',
    description: '',
    demoComponent: BookmarkSaveButton,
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
    id: 'download-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '下载进度按钮',
    titleEn: 'Download Button',
    description: '',
    demoComponent: DownloadButton,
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
    id: 'follow-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '关注按钮',
    titleEn: 'Follow Button',
    description: '',
    demoComponent: FollowButton,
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
    id: 'add-to-cart-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '加入购物车按钮',
    titleEn: 'Add to Cart Button',
    description: '',
    demoComponent: AddToCartButton,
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
    id: 'mic-record-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '录音按钮',
    titleEn: 'Record Mic Button',
    description: '',
    demoComponent: MicRecordButton,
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
    id: 'eye-toggle-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '显隐切换按钮',
    titleEn: 'Eye Toggle Button',
    description: '',
    demoComponent: EyeToggleButton,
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
    id: 'expand-fab-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '浮动展开按钮',
    titleEn: 'Expand FAB Button',
    description: '',
    demoComponent: ExpandFabButton,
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
    id: 'more-options-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '更多选项按钮',
    titleEn: 'More Options Button',
    description: '',
    demoComponent: MoreOptionsButton,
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
    id: 'slide-unlock-button',
    componentCategory: '按钮与触发器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动解锁按钮',
    titleEn: 'Slide Unlock Button',
    description: '',
    demoComponent: SlideUnlockButton,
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
    id: 'swipe-confirm-button',
    componentCategory: '按钮与触发器',
    interactionType: '拖拽/滑动',
    titleZh: '滑动确认按钮',
    titleEn: 'Swipe Confirm Button',
    description: '',
    demoComponent: SwipeConfirmButton,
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
    id: 'spring-bounce-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '弹簧回弹按钮',
    titleEn: 'Spring Bounce Button',
    description: '',
    demoComponent: SpringBounceButton,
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
    id: 'wobble-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '摇摆按钮',
    titleEn: 'Wobble Button',
    description: '',
    demoComponent: WobbleButton,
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
    id: 'elastic-stretch-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性拉伸按钮',
    titleEn: 'Elastic Stretch Button',
    description: '',
    demoComponent: ElasticStretchButton,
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
    id: 'star-burst-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '星星爆发按钮',
    titleEn: 'Star Burst Button',
    description: '',
    demoComponent: StarBurstButton,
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
    id: 'sparkle-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '闪烁星光按钮',
    titleEn: 'Sparkle Button',
    description: '',
    demoComponent: SparkleButton,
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
    id: 'scroll-down-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '向下滚动按钮',
    titleEn: 'Scroll Down Button',
    description: '',
    demoComponent: ScrollDownButton,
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
    id: 'liquid-rise-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '液体上升按钮',
    titleEn: 'Liquid Rise Button',
    description: '',
    demoComponent: LiquidRiseButton,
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
    id: 'skew-slide-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '斜切滑动按钮',
    titleEn: 'Skew Slide Button',
    description: '',
    demoComponent: SkewSlideButton,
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
    id: 'gooey-merge-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '粘性融合按钮',
    titleEn: 'Gooey Merge Button',
    description: '',
    demoComponent: GooeyMergeButton,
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
    id: 'gradient-border-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '渐变边框按钮',
    titleEn: 'Gradient Border Button',
    description: '',
    demoComponent: GradientBorderButton,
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
    id: 'icon-bounce-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '图标弹跳按钮',
    titleEn: 'Icon Bounce Button',
    description: '',
    demoComponent: IconBounceButton,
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
    id: 'spotlight-follow-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '聚光跟随按钮',
    titleEn: 'Spotlight Follow Button',
    description: '',
    demoComponent: SpotlightFollowButton,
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
    id: 'confetti-burst-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '彩带喷发按钮',
    titleEn: 'Confetti Burst Button',
    description: '',
    demoComponent: ConfettiBurstButton,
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
    id: 'morph-pill-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '胶囊形态按钮',
    titleEn: 'Morph Pill Button',
    description: '',
    demoComponent: MorphPillButton,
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
    id: 'flip-3d-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '3D翻面按钮',
    titleEn: '3D Flip Button',
    description: '',
    demoComponent: Flip3dButton,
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
    id: 'expanding-ring-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '扩散圆环按钮',
    titleEn: 'Expanding Ring Button',
    description: '',
    demoComponent: ExpandingRingButton,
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
    id: 'scramble-text-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '乱码解码按钮',
    titleEn: 'Scramble Text Button',
    description: '',
    demoComponent: ScrambleTextButton,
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
    id: 'fold-corner-button',
    componentCategory: '按钮与触发器',
    interactionType: '形变/变形',
    titleZh: '折角翻起按钮',
    titleEn: 'Fold Corner Button',
    description: '',
    demoComponent: FoldCornerButton,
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
    id: 'rotating-halo-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '旋转光环按钮',
    titleEn: 'Rotating Halo Button',
    description: '',
    demoComponent: RotatingHaloButton,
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
    id: 'heartbeat-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '心跳双跳按钮',
    titleEn: 'Heartbeat Button',
    description: '',
    demoComponent: HeartbeatButton,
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
    id: 'snake-border-button',
    componentCategory: '按钮与触发器',
    interactionType: '悬停过渡',
    titleZh: '蛇形环绕按钮',
    titleEn: 'Snake Border Button',
    description: '',
    demoComponent: SnakeBorderButton,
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
    id: 'power-glow-button',
    componentCategory: '按钮与触发器',
    interactionType: '状态切换',
    titleZh: '电源辉光按钮',
    titleEn: 'Power Glow Button',
    description: '',
    demoComponent: PowerGlowButton,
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
    id: 'shutter-flash-button',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '快门闪光按钮',
    titleEn: 'Shutter Flash Button',
    description: '',
    demoComponent: ShutterFlashButton,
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
    id: 'bell-shake-button',
    componentCategory: '按钮与触发器',
    interactionType: '物理回弹/惯性',
    titleZh: '铃铛摇晃按钮',
    titleEn: 'Bell Shake Button',
    description: '',
    demoComponent: BellShakeButton,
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
    id: 'upload-fly-button',
    componentCategory: '按钮与触发器',
    interactionType: '粒子/特效',
    titleZh: '上传飞入按钮',
    titleEn: 'Upload Fly Button',
    description: '',
    demoComponent: UploadFlyButton,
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
    id: 'chat-pop-button',
    componentCategory: '按钮与触发器',
    interactionType: '展开/折叠',
    titleZh: '聊天弹出按钮',
    titleEn: 'Chat Pop Button',
    description: '',
    demoComponent: ChatPopButton,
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
