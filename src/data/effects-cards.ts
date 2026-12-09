import { lazy } from 'react';
const CardStack = lazy(() => import('../demos/cards/CardStack'));
const TiltCard = lazy(() => import('../demos/cards/TiltCard'));
const CardDetailDrawer = lazy(() => import('../demos/cards/CardDetailDrawer'));
const FlipCard = lazy(() => import('../demos/cards/FlipCard'));
const GlassCard = lazy(() => import('../demos/cards/GlassCard'));
const ExpandableCard = lazy(() => import('../demos/cards/ExpandableCard'));
const SpotlightCard = lazy(() => import('../demos/cards/SpotlightCard'));
const AccordionCard = lazy(() => import('../demos/cards/AccordionCard'));
const SwipeCard = lazy(() => import('../demos/cards/SwipeCard'));
const LiquidMagnifier = lazy(() => import('../demos/cards/LiquidMagnifier'));
const ShimmerCard = lazy(() => import('../demos/cards/ShimmerCard'));
const DragSortCards = lazy(() => import('../demos/cards/DragSortCards'));
const PressableCard = lazy(() => import('../demos/cards/PressableCard'));
const HoverLiftCard = lazy(() => import('../demos/cards/HoverLiftCard'));
const ImageZoomCard = lazy(() => import('../demos/cards/ImageZoomCard'));
const PricingToggleCard = lazy(() => import('../demos/cards/PricingToggleCard'));
const ProfileCard = lazy(() => import('../demos/cards/ProfileCard'));
const HorizontalScrollCards = lazy(() => import('../demos/cards/HorizontalScrollCards'));
const CardCarousel = lazy(() => import('../demos/cards/CardCarousel'));
const CardZoomPreview = lazy(() => import('../demos/cards/CardZoomPreview'));
const CardShadowDeep = lazy(() => import('../demos/cards/CardShadowDeep'));
const CardBorderGlow = lazy(() => import('../demos/cards/CardBorderGlow'));
const CardContentExpand = lazy(() => import('../demos/cards/CardContentExpand'));
const CardSkeleton = lazy(() => import('../demos/cards/CardSkeleton'));
const CardFavoriteToggle = lazy(() => import('../demos/cards/CardFavoriteToggle'));
const CardRipple = lazy(() => import('../demos/cards/CardRipple'));
const CardWobble = lazy(() => import('../demos/cards/CardWobble'));
const CardGradientShift = lazy(() => import('../demos/cards/CardGradientShift'));
const CardBorderDraw = lazy(() => import('../demos/cards/CardBorderDraw'));
const CardMagnetic = lazy(() => import('../demos/cards/CardMagnetic'));
const CardParallax = lazy(() => import('../demos/cards/CardParallax'));
const CardSwap = lazy(() => import('../demos/cards/CardSwap'));
const CardShake = lazy(() => import('../demos/cards/CardShake'));
const CardConfetti = lazy(() => import('../demos/cards/CardConfetti'));
const CardSparkle = lazy(() => import('../demos/cards/CardSparkle'));
const CardMorph = lazy(() => import('../demos/cards/CardMorph'));
const CardFold = lazy(() => import('../demos/cards/CardFold'));
const CardFan = lazy(() => import('../demos/cards/CardFan'));
const CardDismiss = lazy(() => import('../demos/cards/CardDismiss'));
const CardToss = lazy(() => import('../demos/cards/CardToss'));
const CardElastic = lazy(() => import('../demos/cards/CardElastic'));
const CardSqueeze = lazy(() => import('../demos/cards/CardSqueeze'));
const CardShuffle = lazy(() => import('../demos/cards/CardShuffle'));
const CardPopIn = lazy(() => import('../demos/cards/CardPopIn'));
const CardGridExpand = lazy(() => import('../demos/cards/CardGridExpand'));
const CardCornerFold = lazy(() => import('../demos/cards/CardCornerFold'));
const CardImageReveal = lazy(() => import('../demos/cards/CardImageReveal'));
const CardSpin = lazy(() => import('../demos/cards/CardSpin'));
const CardBounce = lazy(() => import('../demos/cards/CardBounce'));
const CardAvatarStack = lazy(() => import('../demos/cards/CardAvatarStack'));
const CardHolographicFoil = lazy(() => import('../demos/cards/CardHolographicFoil'));
const CardSpinningBorder = lazy(() => import('../demos/cards/CardSpinningBorder'));
const CardSiblingBlur = lazy(() => import('../demos/cards/CardSiblingBlur'));
const CardSlideUpReveal = lazy(() => import('../demos/cards/CardSlideUpReveal'));
const CardBookOpen = lazy(() => import('../demos/cards/CardBookOpen'));
const CardGlitch = lazy(() => import('../demos/cards/CardGlitch'));
const CardNeonGlow = lazy(() => import('../demos/cards/CardNeonGlow'));
const CardTicketFlip = lazy(() => import('../demos/cards/CardTicketFlip'));
const CardLiquidBlob = lazy(() => import('../demos/cards/CardLiquidBlob'));
const CardElasticLift = lazy(() => import('../demos/cards/CardElasticLift'));
const CardTabSwitch = lazy(() => import('../demos/cards/CardTabSwitch'));
const CardLikeBurst = lazy(() => import('../demos/cards/CardLikeBurst'));
const CardFlipClock = lazy(() => import('../demos/cards/CardFlipClock'));
const CardHorizontalAccordion = lazy(() => import('../demos/cards/CardHorizontalAccordion'));
const CardThemeSwitch = lazy(() => import('../demos/cards/CardThemeSwitch'));
const CardDragSnap = lazy(() => import('../demos/cards/CardDragSnap'));
const CardVerticalSwipe = lazy(() => import('../demos/cards/CardVerticalSwipe'));
const CardExpandFullscreen = lazy(() => import('../demos/cards/CardExpandFullscreen'));
const CardJellyBounce = lazy(() => import('../demos/cards/CardJellyBounce'));
const CardDoubleTapZoom = lazy(() => import('../demos/cards/CardDoubleTapZoom'));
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
    description: '',
    demoComponent: CardStack,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TiltCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardDetailDrawer,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: FlipCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: GlassCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ExpandableCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SpotlightCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: AccordionCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SwipeCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: LiquidMagnifier,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ShimmerCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DragSortCards,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: PressableCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: HoverLiftCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ImageZoomCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: PricingToggleCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ProfileCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: HorizontalScrollCards,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardCarousel,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardZoomPreview,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardShadowDeep,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardBorderGlow,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardContentExpand,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardSkeleton,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardFavoriteToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardRipple,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardWobble,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardGradientShift,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardBorderDraw,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardMagnetic,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardParallax,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardSwap,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardShake,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardConfetti,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardSparkle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardMorph,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardFold,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardFan,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardDismiss,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardToss,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardElastic,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardSqueeze,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardShuffle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardPopIn,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardGridExpand,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardCornerFold,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardImageReveal,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardSpin,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardBounce,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardAvatarStack,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardHolographicFoil,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-spinning-border',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '旋转边框光卡片',
    titleEn: 'Spinning Border Light Card',
    description: '',
    demoComponent: CardSpinningBorder,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-sibling-blur',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片兄弟模糊聚焦',
    titleEn: 'Sibling Blur Focus Card',
    description: '',
    demoComponent: CardSiblingBlur,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-slide-up-reveal',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片滑动上浮详情',
    titleEn: 'Slide-Up Reveal Card',
    description: '',
    demoComponent: CardSlideUpReveal,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardBookOpen,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardGlitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-neon-glow',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片霓虹辉光',
    titleEn: 'Neon Glow Card',
    description: '',
    demoComponent: CardNeonGlow,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardTicketFlip,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-liquid-blob',
    componentCategory: '卡片与容器',
    interactionType: '悬停过渡',
    titleZh: '卡片液态光斑',
    titleEn: 'Liquid Blob Card',
    description: '',
    demoComponent: CardLiquidBlob,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-elastic-lift',
    componentCategory: '卡片与容器',
    interactionType: '物理回弹/惯性',
    titleZh: '卡片弹性抬升',
    titleEn: 'Elastic Lift Card',
    description: '',
    demoComponent: CardElasticLift,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'card-tab-switch',
    componentCategory: '卡片与容器',
    interactionType: '状态切换',
    titleZh: '卡片标签切换',
    titleEn: 'Card Tab Switch',
    description: '',
    demoComponent: CardTabSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardLikeBurst,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardFlipClock,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardHorizontalAccordion,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardThemeSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardDragSnap,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardVerticalSwipe,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardExpandFullscreen,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardJellyBounce,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CardDoubleTapZoom,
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
