# Remotion 工程预留区

在本目录初始化工程。src/scenes 存镜头，src/components 存通用组件，src/effects 存特效。按帧驱动动画，首版 1920×1080，30 fps，共 450 帧。输出到仓库根目录 renders/。横竖屏分别排版。

## 星落成涟 · 主工程（feat/teaser-main）

工程识别名 `CyreneTeaser`，单条时间线 0–449 帧，绝对帧由最外层统一传入。
特效 `MemoryRipple`（`{frame, seed}`，归 WorkBuddy）未合入前，
由 `src/scenes/MemoryRipplePlaceholder.tsx` 空占位，集成交换点见 `src/CyreneTeaser.tsx`。

```bash
cd video
npm ci             # 安装依赖（锁文件已提交）
npm run preview    # 打开 Remotion Studio 预览（先自动同步资产）
npm run render     # 输出 ../renders/teaser.mp4（H.264、yuv420p、1080p、30fps、450 帧、无音轨）
npm run stills     # 输出 ../renders/60.png、201.png、330.png、408.png
```

- `npm run sync-assets`：先从仓库 `assets/brand/` 同步 sky.svg、lockup.svg 到 `public/brand/`，再由 `scripts/fetch-fonts.mjs` 按固定版本（css2 解析出的带版本号文件 URL，留痕于 `public/fonts/manifest.json`）抓取字体分片到 `public/fonts/`，渲染期字体全部走本地文件。
- 字体：Noto Serif/Sans SC Regular（品牌规范 Noto CJK SC 的 Google Fonts 发布名），`src/fonts.ts` 用 delayRender 等待正片全部字形就绪后再取帧，冷启动不跳字；字体文件不入库。
- 媒体输出在仓库根 `renders/`（已 gitignore），不提交 Git。
