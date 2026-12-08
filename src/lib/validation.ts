import type { ComponentCategory, InteractionType } from '../types';

/** 投稿输入：表单提交的原始字段（均为 string） */
export interface EffectInput {
  titleZh: string;
  titleEn: string;
  componentCategory: string;
  interactionType: string;
  description: string;
  promptZh: string;
  promptEn: string;
  codeSnippet: string;
  sourceUrl: string;
}

/** 一级分类（固定 8 类） */
export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  '按钮与触发器',
  '开关与选择器',
  '卡片与容器',
  '导航与标签',
  '输入与表单',
  '覆盖层',
  '加载与反馈',
  '手势与拖拽',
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
 * 一级 × 二级分类对照表：只允许以下组合。
 * 投稿时二级下拉只显示当前一级对应的项，提交时再校验一次。
 */
export const VALID_COMBOS: Record<ComponentCategory, InteractionType[]> = {
  按钮与触发器: [
    '按压/点击反馈',
    '悬停过渡',
    '状态切换',
    '形变/变形',
    '粒子/特效',
    '物理回弹/惯性',
    '展开/折叠',
  ],
  开关与选择器: ['状态切换', '按压/点击反馈', '拖拽/滑动', '形变/变形', '物理回弹/惯性'],
  卡片与容器: [
    '悬停过渡',
    '展开/折叠',
    '拖拽/滑动',
    '形变/变形',
    '按压/点击反馈',
    '状态切换',
    '物理回弹/惯性',
  ],
  导航与标签: ['悬停过渡', '状态切换', '展开/折叠', '形变/变形', '拖拽/滑动'],
  输入与表单: ['状态切换', '按压/点击反馈', '展开/折叠', '拖拽/滑动', '物理回弹/惯性'],
  覆盖层: ['展开/折叠', '拖拽/滑动', '悬停过渡', '按压/点击反馈', '状态切换', '形变/变形'],
  加载与反馈: ['状态切换', '粒子/特效', '形变/变形', '物理回弹/惯性', '拖拽/滑动'],
  手势与拖拽: ['拖拽/滑动', '物理回弹/惯性', '按压/点击反馈'],
};

/**
 * 提示词必须写清数值/曲线/时长：满足以下任一即通过
 * - 数字 + 时间单位：如 200ms、0.6s、300 毫秒、1.5 秒
 * - 曲线关键词：cubic-bezier、spring、stiffness、damping、弹簧
 */
const TIME_VALUE_RE = /\d+(?:\.\d+)?\s*(?:ms|毫秒|秒|s)(?![a-zA-Z])/i;
const CURVE_KEYWORD_RE = /cubic-bezier|spring|stiffness|damping|弹簧/i;

function hasTimingOrCurve(prompt: string): boolean {
  return TIME_VALUE_RE.test(prompt) || CURVE_KEYWORD_RE.test(prompt);
}

/** 代码片段至少 200 字符，且包含真实标签 */
const REAL_TAG_RE = /<(html|button|div)\b/i;

function isComponentCategory(value: string): value is ComponentCategory {
  return (COMPONENT_CATEGORIES as string[]).includes(value);
}

function isInteractionType(value: string): value is InteractionType {
  return (INTERACTION_TYPES as string[]).includes(value);
}

/**
 * 校验投稿输入。返回 ok 与逐条中文原因；ok 为 true 当且仅当 errors 为空。
 * 规则：
 * (1) 一级 / 二级必须在 8 类之内，且组合必须在 VALID_COMBOS 对照表里；
 * (2) 标题、描述、提示词、代码均必填；代码至少 200 字符且含真实标签；
 * (3) 中英文提示词都要写清数值/曲线/时长；
 * (4) 来源链接如填，必须以 http(s) 开头。
 */
export function validateEffect(input: EffectInput): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  const trim = (s: string): string => s.trim();

  // (1) 分类与组合
  const category = input.componentCategory;
  const type = input.interactionType;
  const categoryOk = isComponentCategory(category);
  if (!categoryOk) {
    errors.push(`一级分类“${input.componentCategory}”不在 8 个分类中，请重新选择。`);
  }
  const typeOk = isInteractionType(type);
  if (!typeOk) {
    errors.push(`二级分类“${input.interactionType}”不在 8 个分类中，请重新选择。`);
  }
  if (categoryOk && typeOk) {
    const allowed = VALID_COMBOS[category];
    if (!allowed.includes(type)) {
      errors.push(
        `该组合不符合分类逻辑：“${input.componentCategory} × ${input.interactionType}”不在允许的分类对照表里，请更换二级分类。`,
      );
    }
  }

  // (2) 必填项
  if (!trim(input.titleZh)) errors.push('中文标题为必填项。');
  if (!trim(input.titleEn)) errors.push('英文标题为必填项。');
  if (!trim(input.description)) errors.push('描述为必填项。');
  if (!trim(input.promptZh)) errors.push('中文提示词为必填项。');
  if (!trim(input.promptEn)) errors.push('英文提示词为必填项。');
  if (!trim(input.codeSnippet)) {
    errors.push('代码片段为必填项。');
  } else {
    if (input.codeSnippet.length < 200) {
      errors.push(
        `代码片段至少需要 200 个字符，当前为 ${input.codeSnippet.length} 个字符。`,
      );
    }
    if (!REAL_TAG_RE.test(input.codeSnippet)) {
      errors.push('代码片段需包含真实标签，如 <html、<button 或 <div。');
    }
  }

  // (3) 提示词需写清数值/曲线/时长
  if (trim(input.promptZh) && !hasTimingOrCurve(input.promptZh)) {
    errors.push('中文提示词需写清数值/曲线/时长，如 200ms、0.6s、spring(stiffness:300, damping:20)。');
  }
  if (trim(input.promptEn) && !hasTimingOrCurve(input.promptEn)) {
    errors.push('英文提示词需写清数值/曲线/时长，如 200ms、0.6s、spring(stiffness:300, damping:20)。');
  }

  // (4) 来源链接如填，必须是 http(s) 开头
  if (trim(input.sourceUrl) && !/^https?:\/\//i.test(trim(input.sourceUrl))) {
    errors.push('来源链接须以 http:// 或 https:// 开头。');
  }

  return { ok: errors.length === 0, errors };
}
