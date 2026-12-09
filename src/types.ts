import type { ComponentType } from 'react';

/** 一级分类：组件名称（固定 8 类） */
export type ComponentCategory =
  | '按钮与触发器'
  | '开关与选择器'
  | '卡片与容器'
  | '导航与标签'
  | '输入与表单'
  | '覆盖层'
  | '加载与反馈'
  | '手势与拖拽';

/** 二级分类：交互效果类型（固定 8 类） */
export type InteractionType =
  | '按压/点击反馈'
  | '悬停过渡'
  | '状态切换'
  | '展开/折叠'
  | '拖拽/滑动'
  | '物理回弹/惯性'
  | '形变/变形'
  | '粒子/特效';

/** 单个交互效果条目（字段缺一不可） */
export interface Effect {
  id: string;
  componentCategory: ComponentCategory;
  interactionType: InteractionType;
  titleZh: string;
  titleEn: string;
  /** 一句话：视觉特征 + 触发方式 */
  description: string;
  /** 真正可运行的 React 演示组件 */
  demoComponent: ComponentType;
  promptZh: string;
  promptEn: string;
  /** 可独立运行的 HTML/CSS/JS，不依赖本站内部函数 */
  codeSnippet: string;
  sourceUrl: string | null;
  /** 加入案例库的日期（YYYY-MM-DD）；静态收录均为 2026-12-08 */
  addedAt: string;
  /** official：官方收录；user：用户投稿 */
  source: 'official' | 'user';
}

/**
 * 效果详情数据（描述 / 提示词 / 代码 / 来源）：
 * 只在详情页按需加载，不随列表数据进首屏包；
 * 与 Effect 的同名字段一一对应，详情页用它补齐轻量条目。
 */
export interface EffectDetails {
  description: string;
  promptZh: string;
  promptEn: string;
  codeSnippet: string;
  sourceUrl: string | null;
}
