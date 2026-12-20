// 字体固定并等待加载：@remotion/google-fonts 的 loadFont 内部使用 delayRender，
// 渲染会阻塞到字体就绪，确保冷启动不跳字。
// 品牌规范使用 Noto Serif/Sans CJK SC Regular；Google Fonts 发布名为 Noto Serif/Sans SC（同源字库）。
// 固定字重 400（Regular），子集取简体中文与拉丁。
import { loadFont as loadNotoSansSC } from '@remotion/google-fonts/NotoSansSC';
import { loadFont as loadNotoSerifSC } from '@remotion/google-fonts/NotoSerifSC';

const serif = loadNotoSerifSC('normal', {
  weights: ['400'],
  subsets: ['chinese-simplified', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

const sans = loadNotoSansSC('normal', {
  weights: ['400'],
  subsets: ['chinese-simplified', 'latin'],
  ignoreTooManyRequestsWarning: true,
});

/** 正文主句字体栈：本地装有 CJK 字体时优先同名，否则回退 webfont。 */
export const SERIF_STACK = `"${serif.fontFamily}","Noto Serif CJK SC",serif`;

/** 标注字体栈。 */
export const SANS_STACK = `"${sans.fontFamily}","Noto Sans CJK SC",sans-serif`;
