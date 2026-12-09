import { lazy } from 'react';
const PressBounce = lazy(() => import('../demos/buttons/PressBounce'));
const SpringToggle = lazy(() => import('../demos/switches/SpringToggle'));
const LiquidGlassDock = lazy(() => import('../demos/navigation/LiquidGlassDock'));
const MorphBurger = lazy(() => import('../demos/navigation/MorphBurger'));
const BottomDrawer = lazy(() => import('../demos/overlays/BottomDrawer'));
import { effectsButtons } from './effects-buttons';
import { effectsSwitches } from './effects-switches';
import { effectsCards } from './effects-cards';
import { effectsNavigation } from './effects-navigation';
import { effectsForms } from './effects-forms';
import { effectsOverlays } from './effects-overlays';
import { effectsFeedback } from './effects-feedback';
import { effectsGestures } from './effects-gestures';
import type { ComponentCategory, Effect, InteractionType } from '../types';

/** 一级分类（固定 8 类，顺序与需求一致） */
export const COMPONENT_CATEGORIES: { value: ComponentCategory; label: string }[] = [
  { value: '按钮与触发器', label: '按钮与触发器' },
  { value: '开关与选择器', label: '开关与选择器' },
  { value: '卡片与容器', label: '卡片与容器' },
  { value: '导航与标签', label: '导航与标签' },
  { value: '输入与表单', label: '输入与表单' },
  { value: '覆盖层', label: '覆盖层（弹窗/抽屉/气泡）' },
  { value: '加载与反馈', label: '加载与反馈' },
  { value: '手势与拖拽', label: '手势与拖拽' },
];

/** 二级分类（固定 8 类） */
export const INTERACTION_TYPES: InteractionType[] = [
  '按压/点击反馈',
  '悬停过渡',
  '状态切换',
  '展开/折叠',
  '拖拽/滑动',
  '物理回弹/惯性',
  '形变/变形',
  '粒子/特效',
];

/**
 * 效果数据（共 105 条：第一轮 5 条代表性效果 + 第二轮 100 条扩充）
 * 新增效果按相同结构追加到对应分类文件（src/data/effects-<分类>.ts），
 * 见 README「如何新增一个效果」
 */
export const effects: Effect[] = [
  {
    id: 'button-press-bounce',
    componentCategory: '按钮与触发器',
    interactionType: '按压/点击反馈',
    titleZh: '按压回弹按钮',
    titleEn: 'Press Bounce Button',
    description:
      '',
    demoComponent: PressBounce,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'spring-toggle',
    componentCategory: '开关与选择器',
    interactionType: '状态切换',
    titleZh: '弹性开关',
    titleEn: 'Spring Toggle',
    description: '',
    demoComponent: SpringToggle,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'liquid-glass-dock',
    componentCategory: '导航与标签',
    interactionType: '悬停过渡',
    titleZh: '液态玻璃 Dock',
    titleEn: 'Liquid Glass Dock',
    description:
      '',
    demoComponent: LiquidGlassDock,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'morph-burger',
    componentCategory: '导航与标签',
    interactionType: '形变/变形',
    titleZh: '汉堡形变按钮',
    titleEn: 'Morph Burger Button',
    description: '',
    demoComponent: MorphBurger,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  {
    id: 'bottom-drawer-snap',
    componentCategory: '覆盖层',
    interactionType: '拖拽/滑动',
    titleZh: '底部抽屉半屏停留',
    titleEn: 'Bottom Drawer with Snap Points',
    description:
      '',
    demoComponent: BottomDrawer,
    promptZh:
      '',
    promptEn:
      '',
    codeSnippet: '',
    sourceUrl: null,
    addedAt: '2026-12-08',
    source: 'official',
  },
  // 第二轮扩充：100 个新效果（8 个分类文件）
  ...effectsButtons,
  ...effectsSwitches,
  ...effectsCards,
  ...effectsNavigation,
  ...effectsForms,
  ...effectsOverlays,
  ...effectsFeedback,
  ...effectsGestures,
];

export function getEffectById(id: string): Effect | undefined {
  return effects.find((e) => e.id === id);
}
