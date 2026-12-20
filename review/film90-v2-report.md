# Cyrene Mind 90 秒宣传片 · 第二版返工报告（v2）

执行人：dsh ｜ 分支：feat/film-90-v2 ｜ 完成：2026-12-20
基线：feat/film-90-v1 @ 2c501a2（第一版成片与交接文档保持不动，未覆盖、未合并 main）。

## 1. 改动清单

### 1.1 共用布局与数据（BRIEF-v2 排版规范）

- `video/src/film/layout90.ts`：v2 分区（顶部标识 y=60–176、正文 y=208–804、
  字幕 y=850–1008；左右安全边 96）；字号正文 66–76、角标/来源 ≥60、字幕 66；
  新增样张配色 SAMPLE_COLORS（sendBg/replyBg/stroke/subBlue/warmText）。
- `video/src/film/ui90.tsx`：新增 SendBubble/PeerBubble/ReplyCard
  （自动高度、≥40px 水平与 24px 垂直内边距、字宽估算 + lineHeight 系数）；
  移除旧 Bubble 固定高度写法。
- `video/src/film/copy90.ts`：v2 文案 + DEMO_DATA 单一演示数据源
  （原话/C7/M9/A17#42），回复文本逐字取自 cyrene-memory main.py @ fa3948d。
- `video/src/film/captions90.ts`：左闭右开取帧、每帧至多一条、画面承载标记
  （片尾提问不烧录）、validateCaptions()；镜 9 旁白改「重启以后，约定还在。」。
- `video/src/film/timeline90.ts`：镜 8 缩为 90 帧（1050–1139），镜 9 扩为
  270 帧（1140–1409）；新增片尾两屏分界常量。
- `video/src/film/CyreneFilm90.tsx`：RIPPLE_SHOTS → RIPPLE_PHASES 按事件选阶段；
  **删除镜 16 全局水纹触发**；镜 5–7 统一私聊窗口跨镜存活。
- `video/src/film/labels90.tsx`：角标/字幕字号提升；字幕区 y=850–1008。

### 1.2 场景重做

- `video/src/film/scenes/UnifiedChatWindow.tsx`（新）：镜 5–7 同一私聊窗口，
  发送者可见指令气泡、逐字回复卡、原话引用条保留到确认、确认星点、
  出处标记（y=790，避开字幕条）。
- `Scene01`：对方「那就说好了？」+ 用户「周五，一起看星星。」→ 白闪切新会话。
- `Scene02/03/04`：星中倒影 / 品牌亮相（副标题加「负责长期记忆」）/ 人选中的那句。
- `Scene05/06/07`：薄封装，转发到 UnifiedChatWindow。
- `Scene08`：短转场重启（90 帧）。
- `Scene09`：查询返回（【已确认承诺】+ A17#42 + 两端标签 + 连线）。
- `Scene10`：来源连线回登记原句（不可点击跳转）。
- `Scene11`：另一测试账号（编辑注释「只查自己的记录」）+ 群聊拒绝回复（逐字）。
- `Scene12`：一条消息依次经过三个名称（技术名/中文角色分两行）。
- `Scene13/14/15`：双轨预告 / 因雨改期 / 观星清单（三个可读结果），共享星衔接。
- `Scene16`：两屏片尾（提问屏无网址/字幕/第二层问题；地址屏直接切换；
  f2640–2699 完全静止；自绘收圈对齐组合标星芯）。

### 1.3 脚本与交付

- `video/scripts/film-render.mjs`：v2 输出名 + --preview 重点片段。
- `video/scripts/film-stills.mjs`：v2 关键帧 + --out 参数。
- `video/scripts/film-scan.mjs`（新）：2700 帧字幕互斥 + 关键帧扫描。
- `video/scripts/make-covers.py`：v2 独立构图封面（sky/mark/lockup 直接生成）。
- `video/scripts/film-covers.mjs`：改为资产检查 + 提示（不再从成片取底帧）。
- `video/scripts/make-360.py`（新）：360px 对照页 + 联系表 + 封面 360。
- `video/scripts/make-deliverables.py`（新）：SRT/TTS/旁白表/超时标注。
- `video/scripts/sync-assets.mjs`：同步 mark.svg。
- `video/package.json`：新增 film:preview、film:tests、film:scan。

## 2. 实际渲染检查记录

- 三个重点片段预览（renders/film90-v2-previews/）：
  - seg-20-35.mp4：450 帧 / 15s，ffprobe OK
  - seg-65-83.mp4：540 帧 / 18s，ffprobe OK
  - seg-83-90.mp4：210 帧 / 7s，ffprobe OK（Scene16 修复后重渲）
- 全片（renders/）：film90-v2-review.mp4、film90-v2-clean.mp4，
  均 1920×1080 / 30fps / 2700 帧 / 90.000s / 无音轨 / h264 / yuv420p。
- 从最终 MP4 解码抽帧 63 张（renders/film90-v2-mp4frames/），trim 滤镜精确取帧。
- 关键自动检查（PIL）：
  - f0674 发送气泡 + 回复卡在位；
  - f0950 确认回复 + 出处标记在位，与字幕条无重叠；
  - f2594 无网址、无字幕条（区域均值 = 天空）；
  - f2609 vs f2610 逐像素差异 87143（两屏直接切换）；
  - f2640 vs f2699 逐像素差异 0（末两秒静止）；
  - review vs clean f2699 差异 979/2073600（压缩微差，无字幕帧一致）。
- 测试：node --test 21/21 通过；film-scan SCAN OK。

## 3. 已验证 / 未通过项

### 已验证（自动检查 + 规格）

- 成片规格（ffprobe -count_frames）：review/clean 均达标。
- 16 镜时间表无重叠无空档；字幕左闭右开、每帧至多一条（2700 帧扫描）。
- 镜 16 全局水纹触发已删除；f2640–2699 完全静止。
- 片尾两屏分界 2609/2610 正确切换，文字不交叠。
- f2594 无网址、无底部字幕、无第二层问题。
- 镜 5–7 统一窗口，原话保留到确认；无统计面板；无空按钮。
- 出处标记 A17#42 重启前后可见，两端标签 + 连线。
- 未来段「未来预览 · 规划中」全程（1950–2489 含转场首尾帧）。
- 回复文本逐字取自参考实现；演示数据单一来源。

### 未通过 / 待人工

- **全部镜头未目检**：本环境未反复调用 read_image（按任务书要求以自动检查 +
  导图代替）。逐镜可读性、遮挡、观感待人工查看 film90-v2-review.md §2/§6。
- 三个重点片段静音手机宽度观感待人工。
- 封面 A/B 构图观感待人工。
- 旁白为无声审片预估时间；真实 TTS 回来后需按波形重排。

## 4. 宣传口径核查

- 情景演示（0–239）/ 流程示意 · 授权私聊（420–1949）/ 权限边界示意（镜 11）/
  未来预览 · 规划中（1950–2489）/ 83 秒后只保留品牌与网址。
- 全部聊天为虚构演示，常驻「流程示意」，不称实录。
- 不出现真实账号、数据库、令牌、私人聊天或生产后台。
- 未来功能统一写「规划中 / 我们想让她…」，不写成已上线。
- 改期提议停在待确认，不改变已验证段落的周五约定。

## 5. 交付物清单

- 成片：renders/film90-v2-review.mp4、film90-v2-clean.mp4
- 重点片段：renders/film90-v2-previews/（3 个 MP4）
- 封面：renders/film90-v2-cover-a.png、film90-v2-cover-b.png
- 360px 对照：renders/film90-v2-360-compare.png、film90-v2-covers-360.png
- 联系表：renders/film90-v2-contact-sheet.png
- 字幕/TTS：review/deliver-v2/（narration.srt、screen.srt、tts.txt、
  narration-table.md、timeout-markers.md）
- 报告：review/film90-v2-review.md、film90-v2-report.md、film90-v2-progress.md
- 源码：本分支 feat/film-90-v2（提交号见 git log）；源码 ZIP 见 §6。

## 6. 源码包

源码 ZIP：release/film-90-v2/cyrene-promo-film90-v2-src.zip
（排除 .git、node_modules、_tmp、renders 成片、字体缓存、凭据与私人数据）。

## 7. Node 版本

实际使用 Node v22.23.3、npm 10.9.9（容器默认）。Remotion 4.0.550 全部通过。
未安装 Node 24，未改动 /usr/local、/opt、/root。