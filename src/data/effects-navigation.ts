import { lazy } from 'react';
const TabGlow = lazy(() => import('../demos/navigation/TabGlow'));
const DynamicIsland = lazy(() => import('../demos/navigation/DynamicIsland'));
const MirrorCommandBar = lazy(() => import('../demos/navigation/MirrorCommandBar'));
const BreadcrumbSlide = lazy(() => import('../demos/navigation/BreadcrumbSlide'));
const PillNav = lazy(() => import('../demos/navigation/PillNav'));
const SidebarCollapse = lazy(() => import('../demos/navigation/SidebarCollapse'));
const StepperNav = lazy(() => import('../demos/navigation/StepperNav'));
const ScrollProgress = lazy(() => import('../demos/navigation/ScrollProgress'));
const FloatingActionMenu = lazy(() => import('../demos/navigation/FloatingActionMenu'));
const TabUnderlineSlide = lazy(() => import('../demos/navigation/TabUnderlineSlide'));
const BackToTop = lazy(() => import('../demos/navigation/BackToTop'));
const NavbarShrink = lazy(() => import('../demos/navigation/NavbarShrink'));
const BottomTabBar = lazy(() => import('../demos/navigation/BottomTabBar'));
const SideNavExpand = lazy(() => import('../demos/navigation/SideNavExpand'));
const BreadcrumbDropdown = lazy(() => import('../demos/navigation/BreadcrumbDropdown'));
const TabsScroll = lazy(() => import('../demos/navigation/TabsScroll'));
const NavUnderline = lazy(() => import('../demos/navigation/NavUnderline'));
const Pagination = lazy(() => import('../demos/navigation/Pagination'));
const StepperIndicator = lazy(() => import('../demos/navigation/StepperIndicator'));
const NavSearchExpand = lazy(() => import('../demos/navigation/NavSearchExpand'));
const CategoryFilterNav = lazy(() => import('../demos/navigation/CategoryFilterNav'));
const FloatingNavBall = lazy(() => import('../demos/navigation/FloatingNavBall'));
const NavHighlightFollow = lazy(() => import('../demos/navigation/NavHighlightFollow'));
const NavDotIndicator = lazy(() => import('../demos/navigation/NavDotIndicator'));
const VerticalTabs = lazy(() => import('../demos/navigation/VerticalTabs'));
const MegaMenuNav = lazy(() => import('../demos/navigation/MegaMenuNav'));
const StickyNavHide = lazy(() => import('../demos/navigation/StickyNavHide'));
const SegmentedNav = lazy(() => import('../demos/navigation/SegmentedNav'));
const IconNavRail = lazy(() => import('../demos/navigation/IconNavRail'));
const NavBadgeDot = lazy(() => import('../demos/navigation/NavBadgeDot'));
const DropdownNavMenu = lazy(() => import('../demos/navigation/DropdownNavMenu'));
const ClosableTabs = lazy(() => import('../demos/navigation/ClosableTabs'));
const WizardNav = lazy(() => import('../demos/navigation/WizardNav'));
const ScrollSpyNav = lazy(() => import('../demos/navigation/ScrollSpyNav'));
const NavAvatarMenu = lazy(() => import('../demos/navigation/NavAvatarMenu'));
const TabOverflowMenu = lazy(() => import('../demos/navigation/TabOverflowMenu'));
const TabsDragReorder = lazy(() => import('../demos/navigation/TabsDragReorder'));
const NavNotificationBell = lazy(() => import('../demos/navigation/NavNotificationBell'));
const NavShortcutHint = lazy(() => import('../demos/navigation/NavShortcutHint'));
const SlideDrawerNav = lazy(() => import('../demos/navigation/SlideDrawerNav'));
const NavLogoSpin = lazy(() => import('../demos/navigation/NavLogoSpin'));
const TabCountBadge = lazy(() => import('../demos/navigation/TabCountBadge'));
const BreadcrumbCollapse = lazy(() => import('../demos/navigation/BreadcrumbCollapse'));
const NavLanguageSwitch = lazy(() => import('../demos/navigation/NavLanguageSwitch'));
const VerticalStepper = lazy(() => import('../demos/navigation/VerticalStepper'));
const NavHoverTip = lazy(() => import('../demos/navigation/NavHoverTip'));
const StickyTabBar = lazy(() => import('../demos/navigation/StickyTabBar'));
const NavThemeToggle = lazy(() => import('../demos/navigation/NavThemeToggle'));
const MagneticNav = lazy(() => import('../demos/navigation/MagneticNav'));
const GooeyTabBar = lazy(() => import('../demos/navigation/GooeyTabBar'));
const ArcMenuNav = lazy(() => import('../demos/navigation/ArcMenuNav'));
const TabIconMorph = lazy(() => import('../demos/navigation/TabIconMorph'));
const AccordionSideNav = lazy(() => import('../demos/navigation/AccordionSideNav'));
const TabRipple = lazy(() => import('../demos/navigation/TabRipple'));
const NavUnderlineGrow = lazy(() => import('../demos/navigation/NavUnderlineGrow'));
const SideIconTooltip = lazy(() => import('../demos/navigation/SideIconTooltip'));
const TabCloseShrink = lazy(() => import('../demos/navigation/TabCloseShrink'));
const TabFadeSwitch = lazy(() => import('../demos/navigation/TabFadeSwitch'));
const DotsPagination = lazy(() => import('../demos/navigation/DotsPagination'));
const DockMagnifyNav = lazy(() => import('../demos/navigation/DockMagnifyNav'));
const BreadcrumbEllipsis = lazy(() => import('../demos/navigation/BreadcrumbEllipsis'));
const GlassPillNav = lazy(() => import('../demos/navigation/GlassPillNav'));
const TabDragScroll = lazy(() => import('../demos/navigation/TabDragScroll'));
const TabSwipeGesture = lazy(() => import('../demos/navigation/TabSwipeGesture'));
const NavIconBounce = lazy(() => import('../demos/navigation/NavIconBounce'));
const TabBadgeBounce = lazy(() => import('../demos/navigation/TabBadgeBounce'));
const TabHoverPreview = lazy(() => import('../demos/navigation/TabHoverPreview'));
const ScrollLinkedTabs = lazy(() => import('../demos/navigation/ScrollLinkedTabs'));
import type { Effect } from '../types';

/** 导航与标签类效果（48 条） */
export const effectsNavigation: Effect[] = [
  {
    id: 'tab-glow',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '标签页光效',
    titleEn: 'Tab Glow',
    description: '',
    demoComponent: TabGlow,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DynamicIsland,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: MirrorCommandBar,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: BreadcrumbSlide,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: PillNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SidebarCollapse,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: StepperNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ScrollProgress,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: FloatingActionMenu,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabUnderlineSlide,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: BackToTop,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavbarShrink,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: BottomTabBar,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SideNavExpand,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: BreadcrumbDropdown,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabsScroll,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavUnderline,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: Pagination,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: StepperIndicator,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavSearchExpand,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: CategoryFilterNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: FloatingNavBall,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavHighlightFollow,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavDotIndicator,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: VerticalTabs,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: MegaMenuNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: StickyNavHide,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SegmentedNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: IconNavRail,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavBadgeDot,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DropdownNavMenu,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ClosableTabs,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: WizardNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ScrollSpyNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavAvatarMenu,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabOverflowMenu,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabsDragReorder,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavNotificationBell,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavShortcutHint,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: SlideDrawerNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavLogoSpin,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabCountBadge,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: BreadcrumbCollapse,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavLanguageSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: VerticalStepper,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavHoverTip,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: StickyTabBar,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavThemeToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: MagneticNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'gooey-tab-bar',
    componentCategory: '导航与标签',
    interactionType: '形变/变形',
    titleZh: '液态胶囊标签页',
    titleEn: 'Gooey Tab Bar',
    description: '',
    demoComponent: GooeyTabBar,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'arc-menu-nav',
    componentCategory: '导航与标签',
    interactionType: '展开/折叠',
    titleZh: '弧形菜单导航',
    titleEn: 'Arc Menu Nav',
    description: '',
    demoComponent: ArcMenuNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabIconMorph,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: AccordionSideNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-ripple',
    componentCategory: '导航与标签',
    interactionType: '状态切换',
    titleZh: '波纹标签页',
    titleEn: 'Tab Ripple',
    description: '',
    demoComponent: TabRipple,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavUnderlineGrow,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'side-icon-tooltip',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '侧边图标提示导航',
    titleEn: 'Side Icon Tooltip Nav',
    description: '',
    demoComponent: SideIconTooltip,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabCloseShrink,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabFadeSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DotsPagination,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: DockMagnifyNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: BreadcrumbEllipsis,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: GlassPillNav,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'tab-drag-scroll',
    componentCategory: '导航与标签',
    interactionType: '拖拽/滑动',
    titleZh: '标签页拖拽滚动',
    titleEn: 'Tab Drag Scroll',
    description: '',
    demoComponent: TabDragScroll,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabSwipeGesture,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: NavIconBounce,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabBadgeBounce,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: TabHoverPreview,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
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
    description: '',
    demoComponent: ScrollLinkedTabs,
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
