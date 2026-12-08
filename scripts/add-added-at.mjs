// 一次性脚本：给 400 条静态效果追加 addedAt 与 source 字段。
// 用法：node scripts/add-added-at.mjs
// 只做一件事：在每个效果对象的 `sourceUrl: ...,` 行之后插入
//   addedAt: '2026-12-08',
//   source: 'official',
// 400 条静态效果都是 2026-12-08 当天建的，写这个日期是实话。
// 幂等：已加过的行会跳过，可重复跑。绝不改动任何其它已有字段值。
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ADDED_AT = '2026-12-08';

const files = [
  'src/data/effects.ts',
  'src/data/effects-buttons.ts',
  'src/data/effects-switches.ts',
  'src/data/effects-cards.ts',
  'src/data/effects-navigation.ts',
  'src/data/effects-forms.ts',
  'src/data/effects-overlays.ts',
  'src/data/effects-feedback.ts',
  'src/data/effects-gestures.ts',
];

let totalEffects = 0;
let totalInserted = 0;
let totalAlready = 0;

for (const rel of files) {
  const path = join(root, rel);
  const lines = readFileSync(path, 'utf8').split('\n');
  const out = [];
  let effectsInFile = 0;
  let insertedInFile = 0;
  let alreadyInFile = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    out.push(line);
    const m = line.match(/^(\s*)sourceUrl: .*,$/);
    if (!m) continue;
    effectsInFile++;
    const next = lines[i + 1] ?? '';
    if (/^\s*addedAt: /.test(next)) {
      alreadyInFile++;
      continue;
    }
    const indent = m[1];
    out.push(`${indent}addedAt: '${ADDED_AT}',`);
    out.push(`${indent}source: 'official',`);
    insertedInFile++;
  }

  writeFileSync(path, out.join('\n'), 'utf8');

  // 写完当场核对：该文件的 addedAt 条数与 source:'official' 条数必须等于效果条数
  const after = readFileSync(path, 'utf8');
  const addedAtCount = (after.match(/addedAt: '2026-12-08',/g) ?? []).length;
  const sourceCount = (after.match(/source: 'official',/g) ?? []).length;
  if (addedAtCount !== effectsInFile || sourceCount !== effectsInFile) {
    console.error(
      `✗ ${rel}：效果 ${effectsInFile} 条，addedAt ${addedAtCount} 条，source 'official' ${sourceCount} 条，数量不一致`,
    );
    process.exit(1);
  }
  console.log(
    `✓ ${rel}：${effectsInFile} 条效果（新增 ${insertedInFile}，已有 ${alreadyInFile}）`,
  );
  totalEffects += effectsInFile;
  totalInserted += insertedInFile;
  totalAlready += alreadyInFile;
}

console.log(
  `\n合计：${totalEffects} 条效果，新增 ${totalInserted} 条，之前已有 ${totalAlready} 条；` +
    `addedAt 与 source: 'official' 各 ${totalEffects} 条。`,
);
if (totalEffects !== 400) {
  console.error(`✗ 效果总数应为 400，实际为 ${totalEffects}`);
  process.exit(1);
}
console.log('✓ 400 条核对通过。');
