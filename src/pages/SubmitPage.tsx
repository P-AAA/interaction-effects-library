import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { COMPONENT_CATEGORIES } from '../data/effects';
import { VALID_COMBOS, validateEffect } from '../lib/validation';
import type { EffectInput } from '../lib/validation';
import type { ComponentCategory, InteractionType } from '../types';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { getClientId } from '../lib/stats';

/** 投稿页 /submit：表单 → validateEffect 校验 → 写入 submissions 表（status=published） */

const DEFAULT_CATEGORY: ComponentCategory = '按钮与触发器';

function makeUserId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `user-${rand}`;
}

const inputClass =
  'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200';
const labelClass = 'mb-1 block text-sm font-medium text-neutral-700';

export default function SubmitPage() {
  const [titleZh, setTitleZh] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [description, setDescription] = useState('');
  const [componentCategory, setComponentCategory] = useState<ComponentCategory>(DEFAULT_CATEGORY);
  const [interactionType, setInteractionType] = useState(
    () => VALID_COMBOS[DEFAULT_CATEGORY][0],
  );
  const [promptZh, setPromptZh] = useState('');
  const [promptEn, setPromptEn] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [submitterName, setSubmitterName] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const allowedTypes = VALID_COMBOS[componentCategory];

  function handleCategoryChange(value: string) {
    const next = value as ComponentCategory;
    setComponentCategory(next);
    // 一级变了，二级回到该一级允许的第一项
    setInteractionType(VALID_COMBOS[next][0]);
  }

  function resetForm() {
    setTitleZh('');
    setTitleEn('');
    setDescription('');
    setComponentCategory(DEFAULT_CATEGORY);
    setInteractionType(VALID_COMBOS[DEFAULT_CATEGORY][0]);
    setPromptZh('');
    setPromptEn('');
    setCodeSnippet('');
    setSourceUrl('');
    setSubmitterName('');
    setAgreed(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrors([]);
    setSuccess(false);

    if (!agreed) {
      setErrors(['请先勾选“我确认仅供学习收藏、不作商用，且提交内容为原创或已获授权”。']);
      return;
    }

    const input: EffectInput = {
      titleZh,
      titleEn,
      componentCategory,
      interactionType,
      description,
      promptZh,
      promptEn,
      codeSnippet,
      sourceUrl,
    };
    const result = validateEffect(input);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setErrors(['投稿需要配置 Supabase：当前未配置后端，暂时无法提交。']);
      return;
    }

    setSubmitting(true);
    // author_client_id 是必填列（无默认值），必须传本机 client_id，否则整行写不进去；
    // submitter_name 是投稿人昵称（可选，不填为匿名）。如果用户还没跑
    // manage-submissions.sql（submitter_name 列还不存在），去掉该字段重试一次，
    // 保证投稿在跑 SQL 之前也能提交。
    const row = {
      id: makeUserId(),
      title_zh: titleZh.trim(),
      title_en: titleEn.trim(),
      component_category: componentCategory,
      interaction_type: interactionType,
      description: description.trim(),
      prompt_zh: promptZh.trim(),
      prompt_en: promptEn.trim(),
      code_snippet: codeSnippet,
      source_url: sourceUrl.trim() || null,
      status: 'published',
      added_at: new Date().toISOString(),
      author_client_id: getClientId(),
    };
    let { error } = await supabase
      .from('submissions')
      .insert({ ...row, submitter_name: submitterName.trim() || null });
    if (error && error.message.includes('submitter_name')) {
      ({ error } = await supabase.from('submissions').insert(row));
    }
    setSubmitting(false);

    if (error) {
      setErrors([`提交失败：${error.message}`]);
      return;
    }
    setSuccess(true);
    resetForm();
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/" className="text-xs text-sky-600 hover:underline">
        ← 返回全部效果
      </Link>
      <h1 className="mt-2 text-2xl font-bold">投稿效果</h1>
      <p className="mt-1 text-sm text-neutral-500">
        提交你自己的交互效果。提交前会按分类逻辑、必填项、提示词数值与代码完整性逐项校验，
        校验通过后自动发布，所有人可见。
      </p>

      {!isSupabaseConfigured && (
        <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
          投稿需要配置 Supabase：当前未配置后端，表单可以填写与校验，但暂时无法提交。
        </div>
      )}

      {success && (
        <div className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-800 ring-1 ring-green-200">
          已提交，校验通过后所有人可见
        </div>
      )}

      {errors.length > 0 && (
        <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200">
          <p className="font-medium">提交前请先修正以下问题：</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-xl bg-white p-5 ring-1 ring-neutral-200">
        <div>
          <label htmlFor="titleZh" className={labelClass}>
            中文标题 *
          </label>
          <input
            id="titleZh"
            value={titleZh}
            onChange={(e) => setTitleZh(e.target.value)}
            className={inputClass}
            placeholder="如：按压回弹按钮"
          />
        </div>

        <div>
          <label htmlFor="titleEn" className={labelClass}>
            英文标题 *
          </label>
          <input
            id="titleEn"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className={inputClass}
            placeholder="如：Press Bounce Button"
          />
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            一句话描述 *
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className={inputClass}
            placeholder="视觉特征 + 触发方式，如：按下时缩小到 0.92，松手后弹簧回弹。"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="componentCategory" className={labelClass}>
              一级分类 *
            </label>
            <select
              id="componentCategory"
              value={componentCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className={inputClass}
            >
              {COMPONENT_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="interactionType" className={labelClass}>
              二级分类 *
            </label>
            <select
              id="interactionType"
              value={interactionType}
              onChange={(e) => setInteractionType(e.target.value as InteractionType)}
              className={inputClass}
            >
              {allowedTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-neutral-400">二级选项随一级联动，只显示符合分类逻辑的项。</p>
          </div>
        </div>

        <div>
          <label htmlFor="promptZh" className={labelClass}>
            中文提示词 *
          </label>
          <textarea
            id="promptZh"
            value={promptZh}
            onChange={(e) => setPromptZh(e.target.value)}
            rows={3}
            className={inputClass}
            placeholder="需写清数值/曲线/时长，如：松手时用 spring(stiffness:300, damping:20) 弹回，全程不超过 200ms。"
          />
        </div>

        <div>
          <label htmlFor="promptEn" className={labelClass}>
            英文提示词 *
          </label>
          <textarea
            id="promptEn"
            value={promptEn}
            onChange={(e) => setPromptEn(e.target.value)}
            rows={3}
            className={inputClass}
            placeholder="Include numbers / curve / duration, e.g. spring(stiffness:300, damping:20), total duration ≤ 200ms."
          />
        </div>

        <div>
          <label htmlFor="codeSnippet" className={labelClass}>
            代码片段（可独立运行的单文件 HTML）*
          </label>
          <textarea
            id="codeSnippet"
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            rows={10}
            className={`${inputClass} font-mono text-xs`}
            placeholder="<!doctype html>&#10;<html>…"
          />
          <p className="mt-1 text-xs text-neutral-400">
            至少 200 个字符，需包含真实标签（如 &lt;html、&lt;button 或 &lt;div）。提交后在沙箱 iframe 中运行。
          </p>
        </div>

        <div>
          <label htmlFor="sourceUrl" className={labelClass}>
            来源链接（可选）
          </label>
          <input
            id="sourceUrl"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            className={inputClass}
            placeholder="https://…（如填，须以 http:// 或 https:// 开头）"
          />
        </div>

        <div>
          <label htmlFor="submitterName" className={labelClass}>
            投稿人昵称（可选）
          </label>
          <input
            id="submitterName"
            value={submitterName}
            onChange={(e) => setSubmitterName(e.target.value)}
            className={inputClass}
            placeholder="不填显示为匿名"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2 text-sm text-neutral-700">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-sky-600"
          />
          <span>我确认仅供学习收藏、不作商用，且提交内容为原创或已获授权</span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-50"
        >
          {submitting ? '提交中…' : '提交投稿'}
        </button>
      </form>
    </div>
  );
}
