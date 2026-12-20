// 固定版本抓取中文字体（Google Fonts）到 public/fonts/，渲染期完全走本地文件。
// 品牌规范要求 Noto Serif/Sans CJK SC Regular，Google Fonts 发布名为 Noto Serif/Sans SC。
// 通过 css2 接口解析出 /v36/ 等带版本号的文件 URL 并留存清单，保证可复现；
// 已存在的分片直接跳过，脚本幂等。字体文件不入库（.gitignore）。
import { mkdirSync, existsSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const fontsDir = resolve(here, '..', 'public', 'fonts');

const CHROME_UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const FAMILIES = [
  { css: 'noto-serif-sc.css', query: 'family=Noto+Serif+SC:wght@400' },
  { css: 'noto-sans-sc.css', query: 'family=Noto+Sans+SC:wght@400' },
];

const fetchText = async (url) => {
  const res = await fetch(url, { headers: { 'User-Agent': CHROME_UA } });
  if (!res.ok) {
    throw new Error(`GET ${url} -> ${res.status}`);
  }
  return res.text();
};

const fetchBuffer = async (url) => {
  const res = await fetch(url, { headers: { 'User-Agent': CHROME_UA } });
  if (!res.ok) {
    throw new Error(`GET ${url} -> ${res.status}`);
  }
  return Buffer.from(await res.arrayBuffer());
};

mkdirSync(fontsDir, { recursive: true });
const manifest = { fetchedAt: new Date().toISOString(), families: [] };

for (const family of FAMILIES) {
  const cssUrl = `https://fonts.googleapis.com/css2?${family.query}&display=swap`;
  const css = await fetchText(cssUrl);

  // 拆出每个 @font-face 块，下载 woff2 并把 src 改写为本地相对路径。
  const blocks = [...css.matchAll(/@font-face\s*\{[^}]*\}/g)].map((m) => m[0]);
  if (blocks.length === 0) {
    throw new Error(`css2 返回中没有 @font-face：${cssUrl}`);
  }

  const familyDir = family.css.replace(/\.css$/, '');
  mkdirSync(join(fontsDir, familyDir), { recursive: true });
  const localBlocks = [];
  const files = {};

  for (const block of blocks) {
    const urlMatch = block.match(/url\((https:[^)]+\.woff2)\)/);
    if (!urlMatch) {
      throw new Error(`@font-face 块缺少 woff2 地址：${block.slice(0, 120)}`);
    }
    const remoteUrl = urlMatch[1];
    const fileName = remoteUrl.split('/').pop();
    const localPath = join(fontsDir, familyDir, fileName);

    if (!existsSync(localPath) || statSync(localPath).size === 0) {
      const buf = await fetchBuffer(remoteUrl);
      writeFileSync(localPath, buf);
      console.log(`fetched ${familyDir}/${fileName} (${buf.length} bytes)`);
    }
    files[remoteUrl] = `${familyDir}/${fileName}`;
    localBlocks.push(block.replace(urlMatch[1], `${familyDir}/${fileName}`));
  }

  writeFileSync(join(fontsDir, family.css), `${localBlocks.join('\n')}\n`);
  manifest.families.push({
    css: family.css,
    query: family.query,
    resolvedUrl: cssUrl,
    blocks: localBlocks.length,
    files,
  });
  console.log(`ready ${family.css} (${localBlocks.length} @font-face)`);
}

writeFileSync(join(fontsDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log('fonts manifest written');
