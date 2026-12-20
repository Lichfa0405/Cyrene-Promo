// 字体加载：public/fonts/ 下由 scripts/fetch-fonts.mjs 固定版本抓取的本地 @font-face。
// 用 delayRender 阻塞渲染直到正片所需的全部字形就绪，保证冷启动不跳字。
// 品牌规范使用 Noto Serif/Sans CJK SC Regular；Google Fonts 发布名为 Noto Serif/Sans SC。
import { continueRender, delayRender, staticFile } from 'remotion';
import { COPY } from './copy';

export const SERIF_STACK = `"Noto Serif SC","Noto Serif CJK SC",serif`;
export const SANS_STACK = `"Noto Sans SC","Noto Sans CJK SC",sans-serif`;

const handle = delayRender('loading local Noto SC fonts', {
  timeoutInMilliseconds: 120000,
});

const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = staticFile('fonts/noto-serif-sc.css');
document.head.appendChild(link);

const linkSans = document.createElement('link');
linkSans.rel = 'stylesheet';
linkSans.href = staticFile('fonts/noto-sans-sc.css');
document.head.appendChild(linkSans);

/** 等待 <link> 样式表加载完成，@font-face 注册后才能匹配字形。 */
const stylesheetReady = (el: HTMLLinkElement): Promise<void> =>
  new Promise((resolve, reject) => {
    el.addEventListener('load', () => resolve(), { once: true });
    el.addEventListener('error', () => reject(new Error(`font css failed: ${el.href}`)), {
      once: true,
    });
  });

// 正片全部可见字符：按 unicode-range 只会拉取覆盖这些字形的分片。
const ALL_TEXT = `${COPY.question}${COPY.reply}${COPY.tagline}${COPY.label}`;

void stylesheetReady(link)
  .then(() => stylesheetReady(linkSans))
  .then(() =>
    Promise.all([
      document.fonts.load(`400 70px "Noto Serif SC"`, ALL_TEXT),
      document.fonts.load(`400 32px "Noto Sans SC"`, ALL_TEXT),
    ]),
  )
  .then(([serifFaces, sansFaces]) => {
    if (serifFaces.length === 0 || sansFaces.length === 0) {
      // 未匹配到任何字形说明字体 CSS 未生效，宁可报错也不渲染缺字帧。
      throw new Error(
        `Noto SC fonts not matched: serif=${serifFaces.length} sans=${sansFaces.length}`,
      );
    }
  })
  .then(() => continueRender(handle))
  .catch((error) => {
    continueRender(handle);
    throw error instanceof Error ? error : new Error(String(error));
  });
