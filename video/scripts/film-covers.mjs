// 封面 A/B：从 CyreneFilm90Review 渲染干净底帧（无字幕），再用 PIL 叠加
// 大标题 + 小字 Cyrene Mind（使用项目自带 Noto SC woff2 子集字体）。
// 用法: node scripts/film-covers.mjs
// 输出: ../renders/film90-cover-a.png / film90-cover-b.png
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const videoDir = resolve(here, '..');
const rendersDir = resolve(videoDir, '..', 'renders');
mkdirSync(rendersDir, { recursive: true });

// A：镜1 空白新窗口（帧 90，窗口展开后仅剩光标前）
// B：镜7 确认成约（帧 1000，虚线变实线、星点亮起后）
const shots = [
  { name: 'a', frame: 90 },
  { name: 'b', frame: 1000 },
];

console.log('bundling…');
const serveUrl = await bundle({ entryPoint: join(videoDir, 'src', 'index.ts') });
const comp = await selectComposition({ serveUrl, id: 'CyreneFilm90Review' });

for (const s of shots) {
  const out = join(rendersDir, `_tmp-cover-base-${s.name}.png`);
  await renderStill({ composition: comp, frame: s.frame, output: out, serveUrl, imageFormat: 'png' });
  console.log(`cover ${s.name}: base frame ${s.frame} -> ${out}`);
}
console.log('base frames done');