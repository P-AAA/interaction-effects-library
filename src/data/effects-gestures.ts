import { lazy } from 'react';
const GestureStack = lazy(() => import('../demos/gestures/GestureStack'));
const DragSortList = lazy(() => import('../demos/gestures/DragSortList'));
const SwipeToDelete = lazy(() => import('../demos/gestures/SwipeToDelete'));
const DragPanImage = lazy(() => import('../demos/gestures/DragPanImage'));
const LongPressMenu = lazy(() => import('../demos/gestures/LongPressMenu'));
const ReorderGrid = lazy(() => import('../demos/gestures/ReorderGrid'));
const SwipeTabs = lazy(() => import('../demos/gestures/SwipeTabs'));
const DragFileDrop = lazy(() => import('../demos/gestures/DragFileDrop'));
const SpringBackDrag = lazy(() => import('../demos/gestures/SpringBackDrag'));
const VelocityFlick = lazy(() => import('../demos/gestures/VelocityFlick'));
const ResizeHandle = lazy(() => import('../demos/gestures/ResizeHandle'));
const JoystickDrag = lazy(() => import('../demos/gestures/JoystickDrag'));
const OrbitDrag = lazy(() => import('../demos/gestures/OrbitDrag'));
const DrawPad = lazy(() => import('../demos/gestures/DrawPad'));
const SwipeArchive = lazy(() => import('../demos/gestures/SwipeArchive'));
const SwipeFavorite = lazy(() => import('../demos/gestures/SwipeFavorite'));
const PullUpLoad = lazy(() => import('../demos/gestures/PullUpLoad'));
const SwipeDownClose = lazy(() => import('../demos/gestures/SwipeDownClose'));
const PinchZoomImage = lazy(() => import('../demos/gestures/PinchZoomImage'));
const RotateImage = lazy(() => import('../demos/gestures/RotateImage'));
const DragUploadZone = lazy(() => import('../demos/gestures/DragUploadZone'));
const DragResizeColumn = lazy(() => import('../demos/gestures/DragResizeColumn'));
const SwipeDatePicker = lazy(() => import('../demos/gestures/SwipeDatePicker'));
const SwipeGallery = lazy(() => import('../demos/gestures/SwipeGallery'));
const LongPressDragSort = lazy(() => import('../demos/gestures/LongPressDragSort'));
const FlickSwitch = lazy(() => import('../demos/gestures/FlickSwitch'));
const DragKnob = lazy(() => import('../demos/gestures/DragKnob'));
const SwipeRate = lazy(() => import('../demos/gestures/SwipeRate'));
const SwipeNumberPicker = lazy(() => import('../demos/gestures/SwipeNumberPicker'));
const DragCompareSlider = lazy(() => import('../demos/gestures/DragCompareSlider'));
const DragTimelineScrub = lazy(() => import('../demos/gestures/DragTimelineScrub'));
const SwipeUnlock = lazy(() => import('../demos/gestures/SwipeUnlock'));
const LongPressPeek = lazy(() => import('../demos/gestures/LongPressPeek'));
const DoubleTapZoom = lazy(() => import('../demos/gestures/DoubleTapZoom'));
const DragSnapGrid = lazy(() => import('../demos/gestures/DragSnapGrid'));
const SwipeDismissCard = lazy(() => import('../demos/gestures/SwipeDismissCard'));
const DragRotateCube = lazy(() => import('../demos/gestures/DragRotateCube'));
const DragSortTabs = lazy(() => import('../demos/gestures/DragSortTabs'));
const SwipeTimePicker = lazy(() => import('../demos/gestures/SwipeTimePicker'));
const DragSplitPane = lazy(() => import('../demos/gestures/DragSplitPane'));
const DragPuzzle = lazy(() => import('../demos/gestures/DragPuzzle'));
const DragBetweenLists = lazy(() => import('../demos/gestures/DragBetweenLists'));
const DragToTrash = lazy(() => import('../demos/gestures/DragToTrash'));
const SwipeMonthCalendar = lazy(() => import('../demos/gestures/SwipeMonthCalendar'));
const DragMagneticSnap = lazy(() => import('../demos/gestures/DragMagneticSnap'));
const PullUpPanel = lazy(() => import('../demos/gestures/PullUpPanel'));
const FlickSpinWheel = lazy(() => import('../demos/gestures/FlickSpinWheel'));
const DragMultiSelect = lazy(() => import('../demos/gestures/DragMultiSelect'));
const SwipeToConfirm = lazy(() => import('../demos/gestures/SwipeToConfirm'));
const DragRuler = lazy(() => import('../demos/gestures/DragRuler'));
const ElasticDragSlider = lazy(() => import('../demos/gestures/ElasticDragSlider'));
const SlingshotDrag = lazy(() => import('../demos/gestures/SlingshotDrag'));
const DragDirectionLock = lazy(() => import('../demos/gestures/DragDirectionLock'));
const FlickToCorner = lazy(() => import('../demos/gestures/FlickToCorner'));
const RubberBandDrag = lazy(() => import('../demos/gestures/RubberBandDrag'));
const ScratchCardDrag = lazy(() => import('../demos/gestures/ScratchCardDrag'));
const DragCropImage = lazy(() => import('../demos/gestures/DragCropImage'));
const SwipePageFlip = lazy(() => import('../demos/gestures/SwipePageFlip'));
const DragRotaryDial = lazy(() => import('../demos/gestures/DragRotaryDial'));
const DragScrollCarousel = lazy(() => import('../demos/gestures/DragScrollCarousel'));
const SwipeFilterPreview = lazy(() => import('../demos/gestures/SwipeFilterPreview'));
const DragSnapEdge = lazy(() => import('../demos/gestures/DragSnapEdge'));
const DragStickyBlob = lazy(() => import('../demos/gestures/DragStickyBlob'));
const DragThrowGravity = lazy(() => import('../demos/gestures/DragThrowGravity'));
const DragVerticalVolume = lazy(() => import('../demos/gestures/DragVerticalVolume'));
const DragZoomLens = lazy(() => import('../demos/gestures/DragZoomLens'));
const DragEmojiPicker = lazy(() => import('../demos/gestures/DragEmojiPicker'));
const DragConnectDots = lazy(() => import('../demos/gestures/DragConnectDots'));
const DragSlideCaptcha = lazy(() => import('../demos/gestures/DragSlideCaptcha'));
const DragRotateGlobe = lazy(() => import('../demos/gestures/DragRotateGlobe'));
import type { Effect } from '../types';

/** 手势与拖拽效果数据（14 条） */
export const effectsGestures: Effect[] = [
  {
    id: 'gesture-stack',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '手势堆叠',
    titleEn: 'Gesture Stack',
    description: '',
    demoComponent: GestureStack,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-sort-list',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽排序列表',
    titleEn: 'Drag Sort List',
    description: '',
    demoComponent: DragSortList,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-to-delete',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动删除',
    titleEn: 'Swipe to Delete',
    description: '',
    demoComponent: SwipeToDelete,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-pan-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽平移图片',
    titleEn: 'Drag Pan Image',
    description: '',
    demoComponent: DragPanImage,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'long-press-menu',
    componentCategory: '手势与拖拽',
    interactionType: '按压/点击反馈',
    titleZh: '长按菜单',
    titleEn: 'Long Press Menu',
    description: '',
    demoComponent: LongPressMenu,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'reorder-grid',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽网格重排',
    titleEn: 'Reorder Grid',
    description: '',
    demoComponent: ReorderGrid,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-tabs',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换标签',
    titleEn: 'Swipe Tabs',
    description: '',
    demoComponent: SwipeTabs,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-file-drop',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽文件投放区',
    titleEn: 'Drag File Drop',
    description: '',
    demoComponent: DragFileDrop,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spring-back-drag',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽回弹',
    titleEn: 'Spring Back Drag',
    description: '',
    demoComponent: SpringBackDrag,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'velocity-flick',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '惯性甩动',
    titleEn: 'Velocity Flick',
    description: '',
    demoComponent: VelocityFlick,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'resize-handle',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽调整大小',
    titleEn: 'Resize Handle',
    description: '',
    demoComponent: ResizeHandle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'joystick-drag',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '摇杆拖拽',
    titleEn: 'Joystick Drag',
    description: '',
    demoComponent: JoystickDrag,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'orbit-drag',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '轨道拖拽旋转',
    titleEn: 'Orbit Drag',
    description: '',
    demoComponent: OrbitDrag,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'draw-pad',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '涂鸦板',
    titleEn: 'Draw Pad',
    description: '',
    demoComponent: DrawPad,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-archive',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '左滑归档',
    titleEn: 'Swipe Archive',
    description: '',
    demoComponent: SwipeArchive,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-favorite',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '右滑收藏',
    titleEn: 'Swipe Favorite',
    description: '',
    demoComponent: SwipeFavorite,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pull-up-load',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '上滑加载更多',
    titleEn: 'Pull Up Load',
    description: '',
    demoComponent: PullUpLoad,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-down-close',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '下滑关闭',
    titleEn: 'Swipe Down Close',
    description: '',
    demoComponent: SwipeDownClose,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pinch-zoom-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '双指缩放图片',
    titleEn: 'Pinch Zoom Image',
    description: '',
    demoComponent: PinchZoomImage,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rotate-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '旋转图片',
    titleEn: 'Rotate Image',
    description: '',
    demoComponent: RotateImage,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-upload-zone',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽上传区',
    titleEn: 'Drag Upload Zone',
    description: '',
    demoComponent: DragUploadZone,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-resize-column',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽调整列宽',
    titleEn: 'Drag Resize Column',
    description: '',
    demoComponent: DragResizeColumn,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-date-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动选择日期',
    titleEn: 'Swipe Date Picker',
    description: '',
    demoComponent: SwipeDatePicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-gallery',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换图片',
    titleEn: 'Swipe Gallery',
    description: '',
    demoComponent: SwipeGallery,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'long-press-drag-sort',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '长按拖拽排序',
    titleEn: 'Long Press Drag Sort',
    description: '',
    demoComponent: LongPressDragSort,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flick-switch',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '甩动切换',
    titleEn: 'Flick Switch',
    description: '',
    demoComponent: FlickSwitch,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-knob',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋钮',
    titleEn: 'Drag Knob',
    description: '',
    demoComponent: DragKnob,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-rate',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动评分',
    titleEn: 'Swipe Rate',
    description: '',
    demoComponent: SwipeRate,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-number-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动数字选择',
    titleEn: 'Swipe Number Picker',
    description: '',
    demoComponent: SwipeNumberPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-compare-slider',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽对比滑杆',
    titleEn: 'Drag Compare Slider',
    description: '',
    demoComponent: DragCompareSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-timeline-scrub',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽时间轴',
    titleEn: 'Drag Timeline Scrub',
    description: '',
    demoComponent: DragTimelineScrub,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-unlock',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动解锁',
    titleEn: 'Swipe Unlock',
    description: '',
    demoComponent: SwipeUnlock,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'long-press-peek',
    componentCategory: '手势与拖拽',
    interactionType: '按压/点击反馈',
    titleZh: '长按预览',
    titleEn: 'Long Press Peek',
    description: '',
    demoComponent: LongPressPeek,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'double-tap-zoom',
    componentCategory: '手势与拖拽',
    interactionType: '按压/点击反馈',
    titleZh: '双击缩放',
    titleEn: 'Double Tap Zoom',
    description: '',
    demoComponent: DoubleTapZoom,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-snap-grid',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽吸附网格',
    titleEn: 'Drag Snap Grid',
    description: '',
    demoComponent: DragSnapGrid,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-dismiss-card',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动关闭卡片',
    titleEn: 'Swipe Dismiss Card',
    description: '',
    demoComponent: SwipeDismissCard,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-rotate-cube',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋转立方体',
    titleEn: 'Drag Rotate Cube',
    description: '',
    demoComponent: DragRotateCube,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-sort-tabs',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽排序标签',
    titleEn: 'Drag Sort Tabs',
    description: '',
    demoComponent: DragSortTabs,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-time-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动选择时间',
    titleEn: 'Swipe Time Picker',
    description: '',
    demoComponent: SwipeTimePicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-split-pane',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽分割面板',
    titleEn: 'Drag Split Pane',
    description: '',
    demoComponent: DragSplitPane,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-puzzle',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽拼图',
    titleEn: 'Drag Puzzle',
    description: '',
    demoComponent: DragPuzzle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-between-lists',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽跨列表移动',
    titleEn: 'Drag Between Lists',
    description: '',
    demoComponent: DragBetweenLists,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-to-trash',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽到回收站',
    titleEn: 'Drag to Trash',
    description: '',
    demoComponent: DragToTrash,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-month-calendar',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换月份',
    titleEn: 'Swipe Month Calendar',
    description: '',
    demoComponent: SwipeMonthCalendar,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-magnetic-snap',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽磁吸吸附',
    titleEn: 'Drag Magnetic Snap',
    description: '',
    demoComponent: DragMagneticSnap,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'pull-up-panel',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '上滑展开面板',
    titleEn: 'Pull Up Panel',
    description: '',
    demoComponent: PullUpPanel,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flick-spin-wheel',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '甩动转盘',
    titleEn: 'Flick Spin Wheel',
    description: '',
    demoComponent: FlickSpinWheel,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-multi-select',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽框选',
    titleEn: 'Drag Multi Select',
    description: '',
    demoComponent: DragMultiSelect,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-to-confirm',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动确认支付',
    titleEn: 'Swipe to Confirm',
    description: '',
    demoComponent: SwipeToConfirm,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-ruler',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽标尺选值',
    titleEn: 'Drag Ruler',
    description: '',
    demoComponent: DragRuler,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'elastic-drag-slider',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽弹性滑杆',
    titleEn: 'Elastic Drag Slider',
    description: '',
    demoComponent: ElasticDragSlider,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'slingshot-drag',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽弹弓发射',
    titleEn: 'Slingshot Drag',
    description: '',
    demoComponent: SlingshotDrag,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-direction-lock',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽方向锁定',
    titleEn: 'Drag Direction Lock',
    description: '',
    demoComponent: DragDirectionLock,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'flick-to-corner',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '甩动吸附角落',
    titleEn: 'Flick to Corner',
    description: '',
    demoComponent: FlickToCorner,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'rubber-band-drag',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽橡皮筋回弹',
    titleEn: 'Rubber Band Drag',
    description: '',
    demoComponent: RubberBandDrag,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'scratch-card-drag',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽刮刮卡',
    titleEn: 'Scratch Card Drag',
    description: '',
    demoComponent: ScratchCardDrag,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-crop-image',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽裁剪图片',
    titleEn: 'Drag Crop Image',
    description: '',
    demoComponent: DragCropImage,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-page-flip',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动翻页书',
    titleEn: 'Swipe Page Flip',
    description: '',
    demoComponent: SwipePageFlip,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-rotary-dial',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋转拨号盘',
    titleEn: 'Drag Rotary Dial',
    description: '',
    demoComponent: DragRotaryDial,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-scroll-carousel',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽横向滚动',
    titleEn: 'Drag Scroll Carousel',
    description: '',
    demoComponent: DragScrollCarousel,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'swipe-filter-preview',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '滑动切换滤镜',
    titleEn: 'Swipe Filter Preview',
    description: '',
    demoComponent: SwipeFilterPreview,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-snap-edge',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽吸附边缘',
    titleEn: 'Drag Snap to Edge',
    description: '',
    demoComponent: DragSnapEdge,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-sticky-blob',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽粘性气泡',
    titleEn: 'Drag Sticky Blob',
    description: '',
    demoComponent: DragStickyBlob,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-throw-gravity',
    componentCategory: '手势与拖拽',
    interactionType: '物理回弹/惯性',
    titleZh: '拖拽抛掷落体',
    titleEn: 'Drag Throw Gravity',
    description: '',
    demoComponent: DragThrowGravity,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-vertical-volume',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽竖向音量条',
    titleEn: 'Drag Vertical Volume',
    description: '',
    demoComponent: DragVerticalVolume,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-zoom-lens',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽放大镜',
    titleEn: 'Drag Zoom Lens',
    description: '',
    demoComponent: DragZoomLens,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-emoji-picker',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽滑动选表情',
    titleEn: 'Drag Emoji Picker',
    description: '',
    demoComponent: DragEmojiPicker,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-connect-dots',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽连线配对',
    titleEn: 'Drag Connect Dots',
    description: '',
    demoComponent: DragConnectDots,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-slide-captcha',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽滑块验证码',
    titleEn: 'Drag Slide Captcha',
    description: '',
    demoComponent: DragSlideCaptcha,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'drag-rotate-globe',
    componentCategory: '手势与拖拽',
    interactionType: '拖拽/滑动',
    titleZh: '拖拽旋转地球仪',
    titleEn: 'Drag Rotate Globe',
    description: '',
    demoComponent: DragRotateGlobe,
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
