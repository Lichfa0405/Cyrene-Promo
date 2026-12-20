# Cyrene Mind 90 秒宣传片 · 进度记录（星落成涟）

执行人：dsh ｜ 分支：feat/film-90-v1 ｜ 开始：2026-12-20

## 阶段 0 · 工程整合（完成）

- 基线：main = 4e4db39（仅策划与资产）。
- PR #1 head = 98efc72（主工程，含 15s 样片 CyreneTeaser）；PR #2 head = d807c0c（video/src/effects/ MemoryRipple）。
- Cyrene-Review-v1.zip 未提供 → 按任务书回退：以 PR #1 为基底合并 PR #2 的 effects 目录，删除 scenes/MemoryRipplePlaceholder.tsx，CyreneTeaser 具名导入 ./effects/MemoryRipple 并以 `<AbsoluteFill>` 包裹、置于底图之后文字之前。
- 环境：容器 Node v22.23.3 + npm 10.9.9。Remotion 4.0.550 在 Node 22 下 `npm ci`、`node --test`、`npm run stills` 全部通过（Chrome Headless Shell 由 Remotion 自动下载），**未安装 Node 24**，无需改系统目录。
- 验证：
  - `node --test src/effects/MemoryRipple.test.mjs` → 14/14 通过。
  - `npm run stills` → renders/60.png（星在框下沿）、201.png（四圈水纹+星芯）、330.png（余波）、408.png（字标+尾句）核验通过。
- 提交：b098760（merge PR#2）、4be80f8（接线+占位删除+四帧核验）。
- npm 缓存目录：/workspace/Cyrene-Promo/.npm-cache（/root/.npm 无写权限）。

## 阶段 1 · CyreneFilm90 合成（进行中）

（下一步：时间表、场景组件、合成注册、film:stills / film:render 脚本）