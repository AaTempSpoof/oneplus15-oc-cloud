# 极限超频 v3.9 正式版更新日志

> 本次正式版内置运行时升级至 **v5.25 (84)**，正式扩充至 **10 款旗舰机型**全栈原生超频支持：全新加入 **小米 17 Ultra（nezha / 195 Hz）**，同步修复 HyperOS 4 QSync 360Hz 假档位显示与 Viewtrix 冷启首次锚点过档。

## 新增机型：小米 17 Ultra（25128PNA1C / nezha / CSOT Viewtrix LTPO / HyperOS 4）

- **9 档 1:1 原生模式（`60 / 90 / 120 / 144 / 150 / 158 / 165 / 180 / 195 Hz`）**：
  - 内置纯内核模块 `nezha_oc_limit.ko v1.0.2`（适配 `6.12.69`，3nm D-PHY 14B 实时重算、紧缩 Porch、`TEAR_CHECK` 无闪烁、动态 `mi_mode_info` DRM Blob 扩容、Viewtrix 主振荡器提频与 26 条注入指令全逐包 LPM 写入 + `P14 BE/BF/CA` 局域偏置保护 DC/PWM、DC+PWM 双槽 `B1` 同步写入与逆序原厂还原），免改任何厂商 `.so`、零用户态守护进程。
  - 完整支持开机后免重启 DRM Master 安全热加载（兼容临时 Root）与 Tier-1 `post-fs-data.d` 独立冷启双路径、低亮 PWM ↔ 高亮 DC 跨亮度无缝保持以及 Full-Screen AOD 120Hz 护航。

## 跨机型修复与体验优化

- 修复 HyperOS 4 QSync 档位（`vsyncRate=360.00 Hz / sf_fps=120`）在刷新率引擎中被误识别为 `360 Hz` 假档位的问题，优先解析实际 `sf_fps` 与 `{normal}` 原生模式。
- 新增 Viewtrix 机型冷启 `cont_splash` 首次 `120 → 目标超频档` 锚点过档，消除重启直入超频档跳过首次 `TIMING_SWITCH` 引起的静止雪花屏。

## 当前已适配 10 款机型

- **一加 15**（`PLK110` / 海外版）：`60–280 Hz`（9 档，含硬件校色与无极 LTPO）
- **一加 13**（`PJZ110`）：`60–228 Hz`（9 档）
- **一加 13T**（`PKX110`）：`60–249 Hz`（10 档）
- **一加 Ace 5 Pro**（`PKR110`）：`60–222 Hz`（9 档）
- **一加 Ace 6**（`PLQ110`）：`60–283 Hz`（10 档）
- **一加 Ace 6T**（`PLR110`）：`60–275 Hz`（10 档）
- **红米 K80 Pro**（`miro`）：`60–245 Hz`（10 档）
- **红米 K90 Pro Max**（`myron`）：`60–152 Hz`（6 档）
- **小米 15 Pro**（`haotian`）：`60–240 Hz`（9 档，含硬件校色）
- **小米 17 Ultra**（`nezha`）：`60–195 Hz`（9 档）
