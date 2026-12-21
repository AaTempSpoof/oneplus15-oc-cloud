# 一加15极限超频 v1.8.1 正式版更新日志

> 本次重点：彻底修复部分冷重启偶发显示驱动竞态导致超频 9 档丢失（回落 6 档）、切档报「系统不存在目标刷新率」或黑屏（`DRM error 13`）的致命问题，升级开机引导与守护自愈链路。

## 稳定性与开机引导核心修复（载荷 v3.3 / versionCode=33）

- **彻底根治开机 DRM Master 竞态（防黑屏 / 防掉回 6 档）**：将开机重建显示管线从裸 `ctl.restart composer` 升级为「安全停止 `composer` → 轮询等待 `/dev/dri/card0` 全部旧客户端句柄完全释放（`clients == 0`）并留足内核延迟回收窗口 → 启动 `composer` 并实测确认首句柄持有 `DRM_MASTER=y` → 再重启 `SurfaceFlinger`」的原子顺序，并新增全局单实例锁（`/data/local/tmp/op15_service.lock`），彻底杜绝重启竞态导致的 `drmModeAtomicCommit error 13` 黑屏与 `Power state 2 pending` 卡死。
- **强制触发 DRM 连接器 9 档重探测**：在启动 `composer` 前主动写入 `detect > /sys/class/drm/card0/card0-DSI-*/status` 并校验 `280cmd` 已进入 DRM 节点列表，杜绝内核已加载 9 档但 DRM/SurfaceFlinger 仍停留在原厂 6 档缓存的问题。
- **全链路验证与自动自愈（开机 + 守护 + 应用内三道防线）**：
  - `service.sh` 升级为最多 3 轮校验重试，必须同时确认 `SurfaceFlinger` 暴露 `280.00 Hz` 且 `composer` 持有 `DRM_MASTER` 才记为 `ready`；重入时若发现 9 档缺失或 DRM 异常不再误判跳过，立即自动重建。
  - `overclock_watchdog.sh` 扩展为持续监测 `DRM_MASTER` 丢失、`SurfaceFlinger` 缺失 `280Hz` 档位与 `error 13 / 物理刷新率未生效` 异常并自动调用安全重建流程。
  - 应用内 `OverclockRuntime` 同步校验 `DRM 280cmd` 与 `WindowManager` 280Hz 模式列表，若检测到异常自动在后台安全拉起自愈。

## 延续 v1.8 纯暗房硬件校色与核心体验

- 内置 `v7.1` 纯暗房双内核（`6.12.69` / `6.12.23`）硬件校色引擎：三通道联动归零消除深色模式 `240/280Hz` 暗部额外发光，并精细修正低亮与高亮轻微绿偏，`185/200Hz` 保持纯净不变。
- 原生 9 档物理刷新率（60 / 90 / 120 / 144 / 165 / 185 / 200 / 240 / 280 Hz）、亮灭屏原厂级锁档、全屏 AOD 零色差、COUI 2.1.0 官方光感材质、原版液态玻璃底栏、正式版在线更新检测与零常驻通知。
