import type { ComponentCategory, Effect, EffectDetails } from '../types';

type DetailsMap = Record<string, EffectDetails>;

/** 各分类详情模块：仅详情页动态 import，不进首屏包 */
const loaders: Record<ComponentCategory, () => Promise<DetailsMap>> = {
  '按钮与触发器': () => import('../data/details-buttons').then((m) => m.detailsButtons),
  '开关与选择器': () => import('../data/details-switches').then((m) => m.detailsSwitches),
  '卡片与容器': () => import('../data/details-cards').then((m) => m.detailsCards),
  '导航与标签': () => import('../data/details-navigation').then((m) => m.detailsNavigation),
  '输入与表单': () => import('../data/details-forms').then((m) => m.detailsForms),
  '覆盖层': () => import('../data/details-overlays').then((m) => m.detailsOverlays),
  '加载与反馈': () => import('../data/details-feedback').then((m) => m.detailsFeedback),
  '手势与拖拽': () => import('../data/details-gestures').then((m) => m.detailsGestures),
};

/**
 * 详情页用的完整效果：用户投稿自带完整字段，直接返回；
 * 静态效果从按需加载的详情模块里补齐描述 / 提示词 / 代码 / 来源。
 */
export async function loadEffectWithDetails(effect: Effect): Promise<Effect> {
  if (effect.source === 'user') return effect;
  const details = await loaders[effect.componentCategory]();
  const d = details[effect.id];
  if (!d) return effect;
  return { ...effect, ...d };
}
