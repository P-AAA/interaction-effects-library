import { lazy } from 'react';
const ProgressSqueeze = lazy(() => import('../demos/feedback/ProgressSqueeze'));
const SkeletonShimmer = lazy(() => import('../demos/feedback/SkeletonShimmer'));
const ToastSlideIn = lazy(() => import('../demos/feedback/ToastSlideIn'));
const SpinnerMorph = lazy(() => import('../demos/feedback/SpinnerMorph'));
const ProgressRing = lazy(() => import('../demos/feedback/ProgressRing'));
const PullRefresh = lazy(() => import('../demos/feedback/PullRefresh'));
const SuccessCheck = lazy(() => import('../demos/feedback/SuccessCheck'));
const LoadingDots = lazy(() => import('../demos/feedback/LoadingDots'));
const BarLoading = lazy(() => import('../demos/feedback/BarLoading'));
const ConfettiBurst = lazy(() => import('../demos/feedback/ConfettiBurst'));
const ErrorShake = lazy(() => import('../demos/feedback/ErrorShake'));
const TypingIndicator = lazy(() => import('../demos/feedback/TypingIndicator'));
const ProgressSteps = lazy(() => import('../demos/feedback/ProgressSteps'));
const SuccessBanner = lazy(() => import('../demos/feedback/SuccessBanner'));
const ErrorBanner = lazy(() => import('../demos/feedback/ErrorBanner'));
const WarningBanner = lazy(() => import('../demos/feedback/WarningBanner'));
const LoadingWave = lazy(() => import('../demos/feedback/LoadingWave'));
const EmptyState = lazy(() => import('../demos/feedback/EmptyState'));
const CountdownRing = lazy(() => import('../demos/feedback/CountdownRing'));
const SaveToast = lazy(() => import('../demos/feedback/SaveToast'));
const RetryError = lazy(() => import('../demos/feedback/RetryError'));
const SkeletonCard = lazy(() => import('../demos/feedback/SkeletonCard'));
const RatingSubmitFeedback = lazy(() => import('../demos/feedback/RatingSubmitFeedback'));
const StepsComplete = lazy(() => import('../demos/feedback/StepsComplete'));
const LoadingFadeMask = lazy(() => import('../demos/feedback/LoadingFadeMask'));
const UploadProgress = lazy(() => import('../demos/feedback/UploadProgress'));
const PulseDot = lazy(() => import('../demos/feedback/PulseDot'));
const HeartbeatLoader = lazy(() => import('../demos/feedback/HeartbeatLoader'));
const ProgressPie = lazy(() => import('../demos/feedback/ProgressPie'));
const BarberPoleLoader = lazy(() => import('../demos/feedback/BarberPoleLoader'));
const IndeterminateProgress = lazy(() => import('../demos/feedback/IndeterminateProgress'));
const BounceLoader = lazy(() => import('../demos/feedback/BounceLoader'));
const RippleLoader = lazy(() => import('../demos/feedback/RippleLoader'));
const NotificationBadge = lazy(() => import('../demos/feedback/NotificationBadge'));
const CopyFeedback = lazy(() => import('../demos/feedback/CopyFeedback'));
const DeleteUndo = lazy(() => import('../demos/feedback/DeleteUndo'));
const SubmitLoading = lazy(() => import('../demos/feedback/SubmitLoading'));
const SaveIndicator = lazy(() => import('../demos/feedback/SaveIndicator'));
const OfflineBanner = lazy(() => import('../demos/feedback/OfflineBanner'));
const LoadingGrid = lazy(() => import('../demos/feedback/LoadingGrid'));
const OrbitDots = lazy(() => import('../demos/feedback/OrbitDots'));
const ElasticProgress = lazy(() => import('../demos/feedback/ElasticProgress'));
const ImageLoading = lazy(() => import('../demos/feedback/ImageLoading'));
const RetryCountdown = lazy(() => import('../demos/feedback/RetryCountdown'));
const LoadingCurtain = lazy(() => import('../demos/feedback/LoadingCurtain'));
const SuccessRipple = lazy(() => import('../demos/feedback/SuccessRipple'));
const ToastStack = lazy(() => import('../demos/feedback/ToastStack'));
const SegmentedProgress = lazy(() => import('../demos/feedback/SegmentedProgress'));
const EllipsisLoader = lazy(() => import('../demos/feedback/EllipsisLoader'));
const FlipLoader = lazy(() => import('../demos/feedback/FlipLoader'));
const Cube3DLoader = lazy(() => import('../demos/feedback/Cube3DLoader'));
const IosSpinnerLoader = lazy(() => import('../demos/feedback/IosSpinnerLoader'));
const DotPulseRingLoader = lazy(() => import('../demos/feedback/DotPulseRingLoader'));
const MaterialArcLoader = lazy(() => import('../demos/feedback/MaterialArcLoader'));
const GoogleDotsLoader = lazy(() => import('../demos/feedback/GoogleDotsLoader'));
const TopProgressBar = lazy(() => import('../demos/feedback/TopProgressBar'));
const SpringToast = lazy(() => import('../demos/feedback/SpringToast'));
const GooeyToast = lazy(() => import('../demos/feedback/GooeyToast'));
const PromiseToast = lazy(() => import('../demos/feedback/PromiseToast'));
const HourglassLoader = lazy(() => import('../demos/feedback/HourglassLoader'));
const LiquidFillLoader = lazy(() => import('../demos/feedback/LiquidFillLoader'));
const EqualizerLoader = lazy(() => import('../demos/feedback/EqualizerLoader'));
const BatteryLoader = lazy(() => import('../demos/feedback/BatteryLoader'));
const ScanlineLoader = lazy(() => import('../demos/feedback/ScanlineLoader'));
const CircularTextLoader = lazy(() => import('../demos/feedback/CircularTextLoader'));
const CountUpLoader = lazy(() => import('../demos/feedback/CountUpLoader'));
const SwipeToast = lazy(() => import('../demos/feedback/SwipeToast'));
const ElasticBallLoader = lazy(() => import('../demos/feedback/ElasticBallLoader'));
const ShimmerTextLoader = lazy(() => import('../demos/feedback/ShimmerTextLoader'));
const GearLoader = lazy(() => import('../demos/feedback/GearLoader'));
import type { Effect } from '../types';

/** 加载与反馈（13 条） */
export const effectsFeedback: Effect[] = [
  {
    id: 'progress-squeeze',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '进度挤压',
    titleEn: 'Progress Squeeze',
    description: '',
    demoComponent: ProgressSqueeze,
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
    id: 'skeleton-shimmer',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '骨架闪烁',
    titleEn: 'Skeleton Shimmer',
    description: '',
    demoComponent: SkeletonShimmer,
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
    id: 'toast-slide-in',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: 'Toast 滑入',
    titleEn: 'Toast Slide In',
    description: '',
    demoComponent: ToastSlideIn,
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
    id: 'spinner-morph',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '加载旋转形变',
    titleEn: 'Spinner Morph',
    description: '',
    demoComponent: SpinnerMorph,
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
    id: 'progress-ring',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '进度环',
    titleEn: 'Progress Ring',
    description: '',
    demoComponent: ProgressRing,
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
    id: 'pull-refresh',
    componentCategory: '加载与反馈',
    interactionType: '拖拽/滑动',
    titleZh: '下拉刷新',
    titleEn: 'Pull to Refresh',
    description: '',
    demoComponent: PullRefresh,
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
    id: 'success-check',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '成功勾选动画',
    titleEn: 'Success Check',
    description: '',
    demoComponent: SuccessCheck,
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
    id: 'loading-dots',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '加载圆点跳动',
    titleEn: 'Loading Dots',
    description: '',
    demoComponent: LoadingDots,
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
    id: 'bar-loading',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '条形加载',
    titleEn: 'Bar Loading',
    description: '',
    demoComponent: BarLoading,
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
    id: 'confetti-burst',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '彩带爆发',
    titleEn: 'Confetti Burst',
    description: '',
    demoComponent: ConfettiBurst,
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
    id: 'error-shake',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '错误抖动',
    titleEn: 'Error Shake',
    description: '',
    demoComponent: ErrorShake,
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
    id: 'typing-indicator',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '输入中指示器',
    titleEn: 'Typing Indicator',
    description: '',
    demoComponent: TypingIndicator,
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
    id: 'progress-steps',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '步骤进度',
    titleEn: 'Progress Steps',
    description: '',
    demoComponent: ProgressSteps,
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
    id: 'success-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '成功提示条',
    titleEn: 'Success Banner',
    description: '',
    demoComponent: SuccessBanner,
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
    id: 'error-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '错误提示条',
    titleEn: 'Error Banner',
    description: '',
    demoComponent: ErrorBanner,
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
    id: 'warning-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '警告提示条',
    titleEn: 'Warning Banner',
    description: '',
    demoComponent: WarningBanner,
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
    id: 'loading-wave',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '加载波浪条',
    titleEn: 'Loading Wave',
    description: '',
    demoComponent: LoadingWave,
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
    id: 'empty-state',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '空状态',
    titleEn: 'Empty State',
    description: '',
    demoComponent: EmptyState,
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
    id: 'countdown-ring',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '倒计时圆环',
    titleEn: 'Countdown Ring',
    description: '',
    demoComponent: CountdownRing,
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
    id: 'save-toast',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '保存提示',
    titleEn: 'Save Toast',
    description: '',
    demoComponent: SaveToast,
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
    id: 'retry-error',
    componentCategory: '加载与反馈',
    interactionType: '按压/点击反馈',
    titleZh: '网络错误重试',
    titleEn: 'Retry Error',
    description: '',
    demoComponent: RetryError,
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
    id: 'skeleton-card',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '骨架卡片',
    titleEn: 'Skeleton Card',
    description: '',
    demoComponent: SkeletonCard,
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
    id: 'rating-submit-feedback',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '评分提交反馈',
    titleEn: 'Rating Submit Feedback',
    description: '',
    demoComponent: RatingSubmitFeedback,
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
    id: 'steps-complete',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '步骤完成',
    titleEn: 'Steps Complete',
    description: '',
    demoComponent: StepsComplete,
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
    id: 'loading-fade-mask',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '加载渐变遮罩',
    titleEn: 'Loading Fade Mask',
    description: '',
    demoComponent: LoadingFadeMask,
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
    id: 'upload-progress',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '上传进度',
    titleEn: 'Upload Progress',
    description: '',
    demoComponent: UploadProgress,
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
    id: 'pulse-dot',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '脉冲圆点',
    titleEn: 'Pulse Dot',
    description: '',
    demoComponent: PulseDot,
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
    id: 'heartbeat-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '心跳加载',
    titleEn: 'Heartbeat Loader',
    description: '',
    demoComponent: HeartbeatLoader,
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
    id: 'progress-pie',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '饼形进度',
    titleEn: 'Progress Pie',
    description: '',
    demoComponent: ProgressPie,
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
    id: 'barber-pole-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '旋转条纹加载',
    titleEn: 'Barber Pole Loader',
    description: '',
    demoComponent: BarberPoleLoader,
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
    id: 'indeterminate-progress',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '不确定进度',
    titleEn: 'Indeterminate Progress',
    description: '',
    demoComponent: IndeterminateProgress,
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
    id: 'bounce-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹跳加载',
    titleEn: 'Bounce Loader',
    description: '',
    demoComponent: BounceLoader,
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
    id: 'ripple-loader',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '涟漪加载',
    titleEn: 'Ripple Loader',
    description: '',
    demoComponent: RippleLoader,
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
    id: 'notification-badge',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '通知徽标',
    titleEn: 'Notification Badge',
    description: '',
    demoComponent: NotificationBadge,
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
    id: 'copy-feedback',
    componentCategory: '加载与反馈',
    interactionType: '按压/点击反馈',
    titleZh: '复制反馈',
    titleEn: 'Copy Feedback',
    description: '',
    demoComponent: CopyFeedback,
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
    id: 'delete-undo',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '删除撤销',
    titleEn: 'Delete Undo',
    description: '',
    demoComponent: DeleteUndo,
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
    id: 'submit-loading',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '提交加载',
    titleEn: 'Submit Loading',
    description: '',
    demoComponent: SubmitLoading,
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
    id: 'save-indicator',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '保存指示器',
    titleEn: 'Save Indicator',
    description: '',
    demoComponent: SaveIndicator,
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
    id: 'offline-banner',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '离线提示',
    titleEn: 'Offline Banner',
    description: '',
    demoComponent: OfflineBanner,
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
    id: 'loading-grid',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '加载网格',
    titleEn: 'Loading Grid',
    description: '',
    demoComponent: LoadingGrid,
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
    id: 'orbit-dots',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '轨道圆点',
    titleEn: 'Orbit Dots',
    description: '',
    demoComponent: OrbitDots,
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
    id: 'elastic-progress',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性进度',
    titleEn: 'Elastic Progress',
    description: '',
    demoComponent: ElasticProgress,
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
    id: 'image-loading',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '图片加载',
    titleEn: 'Image Loading',
    description: '',
    demoComponent: ImageLoading,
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
    id: 'retry-countdown',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '重试倒计时',
    titleEn: 'Retry Countdown',
    description: '',
    demoComponent: RetryCountdown,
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
    id: 'loading-curtain',
    componentCategory: '加载与反馈',
    interactionType: '展开/折叠',
    titleZh: '加载幕布',
    titleEn: 'Loading Curtain',
    description: '',
    demoComponent: LoadingCurtain,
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
    id: 'success-ripple',
    componentCategory: '加载与反馈',
    interactionType: '粒子/特效',
    titleZh: '成功涟漪',
    titleEn: 'Success Ripple',
    description: '',
    demoComponent: SuccessRipple,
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
    id: 'toast-stack',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '提示堆叠',
    titleEn: 'Toast Stack',
    description: '',
    demoComponent: ToastStack,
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
    id: 'segmented-progress',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '分段进度',
    titleEn: 'Segmented Progress',
    description: '',
    demoComponent: SegmentedProgress,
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
    id: 'ellipsis-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '省略号加载',
    titleEn: 'Ellipsis Loader',
    description: '',
    demoComponent: EllipsisLoader,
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
    id: 'flip-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '翻转加载',
    titleEn: 'Flip Loader',
    description: '',
    demoComponent: FlipLoader,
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
    id: 'cube-3d-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '立体方块加载',
    titleEn: '3D Cube Loader',
    description: '',
    demoComponent: Cube3DLoader,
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
    id: 'ios-spinner-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '辐条旋转加载',
    titleEn: 'iOS Spinner Loader',
    description: '',
    demoComponent: IosSpinnerLoader,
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
    id: 'dot-pulse-ring-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '圆点脉冲环加载',
    titleEn: 'Dot Pulse Ring Loader',
    description: '',
    demoComponent: DotPulseRingLoader,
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
    id: 'material-arc-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '弧线描边加载',
    titleEn: 'Material Arc Loader',
    description: '',
    demoComponent: MaterialArcLoader,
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
    id: 'google-dots-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '四点循环加载',
    titleEn: 'Google Dots Loader',
    description: '',
    demoComponent: GoogleDotsLoader,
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
    id: 'top-progress-bar',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '顶部细条加载',
    titleEn: 'Top Progress Bar',
    description: '',
    demoComponent: TopProgressBar,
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
    id: 'spring-toast',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹簧滑入提示',
    titleEn: 'Spring Toast',
    description: '',
    demoComponent: SpringToast,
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
    id: 'gooey-toast',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '粘液变形提示',
    titleEn: 'Gooey Toast',
    description: '',
    demoComponent: GooeyToast,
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
    id: 'promise-toast',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '异步状态提示',
    titleEn: 'Promise Toast',
    description: '',
    demoComponent: PromiseToast,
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
    id: 'hourglass-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '沙漏翻转加载',
    titleEn: 'Hourglass Loader',
    description: '',
    demoComponent: HourglassLoader,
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
    id: 'liquid-fill-loader',
    componentCategory: '加载与反馈',
    interactionType: '形变/变形',
    titleZh: '液体填充加载',
    titleEn: 'Liquid Fill Loader',
    description: '',
    demoComponent: LiquidFillLoader,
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
    id: 'equalizer-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '音频均衡加载',
    titleEn: 'Equalizer Loader',
    description: '',
    demoComponent: EqualizerLoader,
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
    id: 'battery-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '充电电池加载',
    titleEn: 'Battery Charge Loader',
    description: '',
    demoComponent: BatteryLoader,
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
    id: 'scanline-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '扫描线加载',
    titleEn: 'Scanline Loader',
    description: '',
    demoComponent: ScanlineLoader,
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
    id: 'circular-text-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '环形文字加载',
    titleEn: 'Circular Text Loader',
    description: '',
    demoComponent: CircularTextLoader,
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
    id: 'count-up-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '数字滚动加载',
    titleEn: 'Count Up Loader',
    description: '',
    demoComponent: CountUpLoader,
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
    id: 'swipe-toast',
    componentCategory: '加载与反馈',
    interactionType: '拖拽/滑动',
    titleZh: '滑动关闭提示',
    titleEn: 'Swipe to Dismiss Toast',
    description: '',
    demoComponent: SwipeToast,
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
    id: 'elastic-ball-loader',
    componentCategory: '加载与反馈',
    interactionType: '物理回弹/惯性',
    titleZh: '弹性小球加载',
    titleEn: 'Elastic Ball Loader',
    description: '',
    demoComponent: ElasticBallLoader,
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
    id: 'shimmer-text-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '流光文字加载',
    titleEn: 'Shimmer Text Loader',
    description: '',
    demoComponent: ShimmerTextLoader,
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
    id: 'gear-loader',
    componentCategory: '加载与反馈',
    interactionType: '状态切换',
    titleZh: '齿轮旋转加载',
    titleEn: 'Gear Loader',
    description: '',
    demoComponent: GearLoader,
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
