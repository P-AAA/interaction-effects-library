import { lazy } from 'react';
const ModalScaleIn = lazy(() => import('../demos/overlays/ModalScaleIn'));
const TooltipBubble = lazy(() => import('../demos/overlays/TooltipBubble'));
const ImageLightbox = lazy(() => import('../demos/overlays/ImageLightbox'));
const ContextMenu = lazy(() => import('../demos/overlays/ContextMenu'));
const PopoverMenu = lazy(() => import('../demos/overlays/PopoverMenu'));
const DrawerLeft = lazy(() => import('../demos/overlays/DrawerLeft'));
const ConfirmDialog = lazy(() => import('../demos/overlays/ConfirmDialog'));
const HoverCard = lazy(() => import('../demos/overlays/HoverCard'));
const ActionSheet = lazy(() => import('../demos/overlays/ActionSheet'));
const FullscreenOverlay = lazy(() => import('../demos/overlays/FullscreenOverlay'));
const NotificationStack = lazy(() => import('../demos/overlays/NotificationStack'));
const ModalDraggable = lazy(() => import('../demos/overlays/ModalDraggable'));
const CenterScaleModal = lazy(() => import('../demos/overlays/CenterScaleModal'));
const FormModal = lazy(() => import('../demos/overlays/FormModal'));
const VideoLightbox = lazy(() => import('../demos/overlays/VideoLightbox'));
const RightDrawer = lazy(() => import('../demos/overlays/RightDrawer'));
const TopNoticeBar = lazy(() => import('../demos/overlays/TopNoticeBar'));
const LoadingMask = lazy(() => import('../demos/overlays/LoadingMask'));
const ActionMenu = lazy(() => import('../demos/overlays/ActionMenu'));
const TooltipGroup = lazy(() => import('../demos/overlays/TooltipGroup'));
const ShareModal = lazy(() => import('../demos/overlays/ShareModal'));
const LoginModal = lazy(() => import('../demos/overlays/LoginModal'));
const GuideMask = lazy(() => import('../demos/overlays/GuideMask'));
const ExitConfirm = lazy(() => import('../demos/overlays/ExitConfirm'));
const SlideUpModal = lazy(() => import('../demos/overlays/SlideUpModal'));
const BlurFadeModal = lazy(() => import('../demos/overlays/BlurFadeModal'));
const TopDrawer = lazy(() => import('../demos/overlays/TopDrawer'));
const BottomToast = lazy(() => import('../demos/overlays/BottomToast'));
const ProgressToast = lazy(() => import('../demos/overlays/ProgressToast'));
const CalendarPopover = lazy(() => import('../demos/overlays/CalendarPopover'));
const SearchOverlay = lazy(() => import('../demos/overlays/SearchOverlay'));
const CommandPalette = lazy(() => import('../demos/overlays/CommandPalette'));
const ImageMagnifier = lazy(() => import('../demos/overlays/ImageMagnifier'));
const DropdownSelect = lazy(() => import('../demos/overlays/DropdownSelect'));
const ColorPickerPopover = lazy(() => import('../demos/overlays/ColorPickerPopover'));
const StepWizardModal = lazy(() => import('../demos/overlays/StepWizardModal'));
const NotificationCenter = lazy(() => import('../demos/overlays/NotificationCenter'));
const NestedContextMenu = lazy(() => import('../demos/overlays/NestedContextMenu'));
const FollowTooltip = lazy(() => import('../demos/overlays/FollowTooltip'));
const LongPressTooltip = lazy(() => import('../demos/overlays/LongPressTooltip'));
const FloatingPanel = lazy(() => import('../demos/overlays/FloatingPanel'));
const ShakeModal = lazy(() => import('../demos/overlays/ShakeModal'));
const FlipModal = lazy(() => import('../demos/overlays/FlipModal'));
const MorphModal = lazy(() => import('../demos/overlays/MorphModal'));
const ConfettiModal = lazy(() => import('../demos/overlays/ConfettiModal'));
const CountdownModal = lazy(() => import('../demos/overlays/CountdownModal'));
const FullscreenMenu = lazy(() => import('../demos/overlays/FullscreenMenu'));
const InfoPopover = lazy(() => import('../demos/overlays/InfoPopover'));
const QuickViewModal = lazy(() => import('../demos/overlays/QuickViewModal'));
const RatingModal = lazy(() => import('../demos/overlays/RatingModal'));
const CouponModal = lazy(() => import('../demos/overlays/CouponModal'));
const ExitIntentModal = lazy(() => import('../demos/overlays/ExitIntentModal'));
const MinimizableModal = lazy(() => import('../demos/overlays/MinimizableModal'));
const ElasticModal = lazy(() => import('../demos/overlays/ElasticModal'));
const RotateModal = lazy(() => import('../demos/overlays/RotateModal'));
const CartDrawer = lazy(() => import('../demos/overlays/CartDrawer'));
const FilterDrawer = lazy(() => import('../demos/overlays/FilterDrawer'));
const NestedDrawer = lazy(() => import('../demos/overlays/NestedDrawer'));
const ChatDrawer = lazy(() => import('../demos/overlays/ChatDrawer'));
const HelpBubble = lazy(() => import('../demos/overlays/HelpBubble'));
const OnboardingBubble = lazy(() => import('../demos/overlays/OnboardingBubble'));
const EmojiPickerPopover = lazy(() => import('../demos/overlays/EmojiPickerPopover'));
const FeedbackModal = lazy(() => import('../demos/overlays/FeedbackModal'));
const ShortcutsModal = lazy(() => import('../demos/overlays/ShortcutsModal'));
const UpdateModal = lazy(() => import('../demos/overlays/UpdateModal'));
const PaymentModal = lazy(() => import('../demos/overlays/PaymentModal'));
const DraggableBubble = lazy(() => import('../demos/overlays/DraggableBubble'));
const CollapsibleModal = lazy(() => import('../demos/overlays/CollapsibleModal'));
const AddressDrawer = lazy(() => import('../demos/overlays/AddressDrawer'));
import type { Effect } from '../types';

/** 覆盖层效果数据（12 条） */
export const effectsOverlays: Effect[] = [
  {
    id: 'modal-scale-in',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '弹窗缩放进入',
    titleEn: 'Modal Scale In',
    description: '',
    demoComponent: ModalScaleIn,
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
    id: 'tooltip-bubble',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '气泡提示',
    titleEn: 'Tooltip Bubble',
    description: '',
    demoComponent: TooltipBubble,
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
    id: 'image-lightbox',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '图片灯箱',
    titleEn: 'Image Lightbox',
    description: '',
    demoComponent: ImageLightbox,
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
    id: 'context-menu',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '右键菜单',
    titleEn: 'Context Menu',
    description: '',
    demoComponent: ContextMenu,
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
    id: 'popover-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '弹出菜单',
    titleEn: 'Popover Menu',
    description: '',
    demoComponent: PopoverMenu,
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
    id: 'drawer-left',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '左侧抽屉',
    titleEn: 'Left Drawer',
    description: '',
    demoComponent: DrawerLeft,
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
    id: 'confirm-dialog',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '确认对话框',
    titleEn: 'Confirm Dialog',
    description: '',
    demoComponent: ConfirmDialog,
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
    id: 'hover-card',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '悬停卡片',
    titleEn: 'Hover Card',
    description: '',
    demoComponent: HoverCard,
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
    id: 'action-sheet',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '动作表单',
    titleEn: 'Action Sheet',
    description: '',
    demoComponent: ActionSheet,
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
    id: 'fullscreen-overlay',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '全屏覆盖层',
    titleEn: 'Fullscreen Overlay',
    description: '',
    demoComponent: FullscreenOverlay,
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
    id: 'notification-stack',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '通知堆叠',
    titleEn: 'Notification Stack',
    description: '',
    demoComponent: NotificationStack,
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
    id: 'modal-draggable',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '可拖拽弹窗',
    titleEn: 'Draggable Modal',
    description: '',
    demoComponent: ModalDraggable,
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
    id: 'modal-center-scale',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '居中缩放弹窗',
    titleEn: 'Center Scale Modal',
    description: '',
    demoComponent: CenterScaleModal,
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
    id: 'modal-form',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '表单弹窗',
    titleEn: 'Form Modal',
    description: '',
    demoComponent: FormModal,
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
    id: 'video-lightbox',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '视频灯箱',
    titleEn: 'Video Lightbox',
    description: '',
    demoComponent: VideoLightbox,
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
    id: 'drawer-right',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '右侧抽屉',
    titleEn: 'Right Drawer',
    description: '',
    demoComponent: RightDrawer,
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
    id: 'top-notice-bar',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '顶部通知条',
    titleEn: 'Top Notice Bar',
    description: '',
    demoComponent: TopNoticeBar,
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
    id: 'loading-mask',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '加载遮罩',
    titleEn: 'Loading Mask',
    description: '',
    demoComponent: LoadingMask,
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
    id: 'action-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '操作菜单',
    titleEn: 'Action Menu',
    description: '',
    demoComponent: ActionMenu,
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
    id: 'tooltip-group',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '提示气泡组',
    titleEn: 'Tooltip Group',
    description: '',
    demoComponent: TooltipGroup,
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
    id: 'share-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '分享弹窗',
    titleEn: 'Share Modal',
    description: '',
    demoComponent: ShareModal,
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
    id: 'login-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '登录弹窗',
    titleEn: 'Login Modal',
    description: '',
    demoComponent: LoginModal,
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
    id: 'guide-mask',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '引导蒙层',
    titleEn: 'Guide Mask',
    description: '',
    demoComponent: GuideMask,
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
    id: 'exit-confirm',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '退出确认',
    titleEn: 'Exit Confirm',
    description: '',
    demoComponent: ExitConfirm,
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
    id: 'modal-slide-up',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '底部上滑弹窗',
    titleEn: 'Slide Up Modal',
    description: '',
    demoComponent: SlideUpModal,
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
    id: 'modal-blur-fade',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '模糊渐显弹窗',
    titleEn: 'Blur Fade Modal',
    description: '',
    demoComponent: BlurFadeModal,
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
    id: 'drawer-top',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '顶部抽屉',
    titleEn: 'Top Drawer',
    description: '',
    demoComponent: TopDrawer,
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
    id: 'toast-bottom',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '底部提示条',
    titleEn: 'Bottom Toast',
    description: '',
    demoComponent: BottomToast,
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
    id: 'toast-progress',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '进度提示条',
    titleEn: 'Progress Toast',
    description: '',
    demoComponent: ProgressToast,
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
    id: 'calendar-popover',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '日历选择浮层',
    titleEn: 'Calendar Popover',
    description: '',
    demoComponent: CalendarPopover,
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
    id: 'search-overlay',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '搜索覆盖层',
    titleEn: 'Search Overlay',
    description: '',
    demoComponent: SearchOverlay,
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
    id: 'command-palette',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '命令面板',
    titleEn: 'Command Palette',
    description: '',
    demoComponent: CommandPalette,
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
    id: 'image-magnifier',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '图片放大镜',
    titleEn: 'Image Magnifier',
    description: '',
    demoComponent: ImageMagnifier,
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
    id: 'select-dropdown-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '下拉选择浮层',
    titleEn: 'Select Dropdown Menu',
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
    id: 'color-picker-popover',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '取色器浮层',
    titleEn: 'Color Picker Popover',
    description: '',
    demoComponent: ColorPickerPopover,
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
    id: 'step-wizard-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '分步引导弹窗',
    titleEn: 'Step Wizard Modal',
    description: '',
    demoComponent: StepWizardModal,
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
    id: 'notification-center',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '通知中心',
    titleEn: 'Notification Center',
    description: '',
    demoComponent: NotificationCenter,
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
    id: 'nested-context-menu',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '嵌套右键菜单',
    titleEn: 'Nested Context Menu',
    description: '',
    demoComponent: NestedContextMenu,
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
    id: 'tooltip-follow',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '跟随提示',
    titleEn: 'Follow Tooltip',
    description: '',
    demoComponent: FollowTooltip,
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
    id: 'tooltip-long-press',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '长按气泡',
    titleEn: 'Long Press Tooltip',
    description: '',
    demoComponent: LongPressTooltip,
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
    id: 'floating-panel',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '悬浮面板',
    titleEn: 'Floating Panel',
    description: '',
    demoComponent: FloatingPanel,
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
    id: 'modal-shake',
    componentCategory: '覆盖层',
    interactionType: '物理回弹/惯性',
    titleZh: '抖动弹窗',
    titleEn: 'Shake Modal',
    description: '',
    demoComponent: ShakeModal,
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
    id: 'modal-flip',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '翻转弹窗',
    titleEn: 'Flip Modal',
    description: '',
    demoComponent: FlipModal,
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
    id: 'modal-morph',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '变形弹窗',
    titleEn: 'Morph Modal',
    description: '',
    demoComponent: MorphModal,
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
    id: 'confetti-modal',
    componentCategory: '覆盖层',
    interactionType: '粒子/特效',
    titleZh: '庆祝弹窗',
    titleEn: 'Confetti Modal',
    description: '',
    demoComponent: ConfettiModal,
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
    id: 'countdown-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '倒计时弹窗',
    titleEn: 'Countdown Modal',
    description: '',
    demoComponent: CountdownModal,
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
    id: 'fullscreen-menu',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '全屏菜单',
    titleEn: 'Fullscreen Menu',
    description: '',
    demoComponent: FullscreenMenu,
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
    id: 'info-popover',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '信息浮层',
    titleEn: 'Info Popover',
    description: '',
    demoComponent: InfoPopover,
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
    id: 'quick-view-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '快速预览弹窗',
    titleEn: 'Quick View Modal',
    description: '',
    demoComponent: QuickViewModal,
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
    id: 'rating-modal',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '评分弹窗',
    titleEn: 'Rating Modal',
    description: '',
    demoComponent: RatingModal,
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
    id: 'coupon-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '优惠券弹窗',
    titleEn: 'Coupon Modal',
    description: '',
    demoComponent: CouponModal,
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
    id: 'exit-intent-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '退出挽留弹窗',
    titleEn: 'Exit Intent Modal',
    description: '',
    demoComponent: ExitIntentModal,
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
    id: 'minimizable-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '可最小化弹窗',
    titleEn: 'Minimizable Modal',
    description: '',
    demoComponent: MinimizableModal,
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
    id: 'elastic-modal',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '弹性回弹弹窗',
    titleEn: 'Elastic Modal',
    description: '',
    demoComponent: ElasticModal,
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
    id: 'rotate-modal',
    componentCategory: '覆盖层',
    interactionType: '形变/变形',
    titleZh: '旋转进入弹窗',
    titleEn: 'Rotate Modal',
    description: '',
    demoComponent: RotateModal,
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
    id: 'cart-drawer',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '购物车抽屉',
    titleEn: 'Cart Drawer',
    description: '',
    demoComponent: CartDrawer,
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
    id: 'filter-drawer',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '筛选抽屉',
    titleEn: 'Filter Drawer',
    description: '',
    demoComponent: FilterDrawer,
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
    id: 'nested-drawer',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '嵌套抽屉',
    titleEn: 'Nested Drawer',
    description: '',
    demoComponent: NestedDrawer,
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
    id: 'chat-drawer',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '聊天抽屉',
    titleEn: 'Chat Drawer',
    description: '',
    demoComponent: ChatDrawer,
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
    id: 'help-bubble',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '帮助气泡',
    titleEn: 'Help Bubble',
    description: '',
    demoComponent: HelpBubble,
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
    id: 'onboarding-bubble',
    componentCategory: '覆盖层',
    interactionType: '悬停过渡',
    titleZh: '引导气泡',
    titleEn: 'Onboarding Bubble',
    description: '',
    demoComponent: OnboardingBubble,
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
    id: 'emoji-picker-popover',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '表情选择气泡',
    titleEn: 'Emoji Picker Popover',
    description: '',
    demoComponent: EmojiPickerPopover,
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
    id: 'feedback-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '反馈弹窗',
    titleEn: 'Feedback Modal',
    description: '',
    demoComponent: FeedbackModal,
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
    id: 'shortcuts-modal',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '快捷键弹窗',
    titleEn: 'Shortcuts Modal',
    description: '',
    demoComponent: ShortcutsModal,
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
    id: 'update-modal',
    componentCategory: '覆盖层',
    interactionType: '状态切换',
    titleZh: '更新提示弹窗',
    titleEn: 'Update Modal',
    description: '',
    demoComponent: UpdateModal,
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
    id: 'payment-modal',
    componentCategory: '覆盖层',
    interactionType: '按压/点击反馈',
    titleZh: '支付确认弹窗',
    titleEn: 'Payment Modal',
    description: '',
    demoComponent: PaymentModal,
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
    id: 'draggable-bubble',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '可拖拽气泡',
    titleEn: 'Draggable Bubble',
    description: '',
    demoComponent: DraggableBubble,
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
    id: 'collapsible-modal',
    componentCategory: '覆盖层',
    interactionType: '展开/折叠',
    titleZh: '折叠弹窗',
    titleEn: 'Collapsible Modal',
    description: '',
    demoComponent: CollapsibleModal,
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
    id: 'address-drawer',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '地址选择抽屉',
    titleEn: 'Address Drawer',
    description: '',
    demoComponent: AddressDrawer,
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
