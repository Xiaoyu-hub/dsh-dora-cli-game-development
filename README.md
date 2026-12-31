# Dora SSR 游戏开发

用中文描述玩法，让 AI 在 [Dora SSR](https://github.com/IppClub/Dora-SSR) 中开发可试玩的 2D、3D 游戏。从快速验证创意到持续迭代已有项目，支持关卡设计、玩法实现、运行预览和调试。

在 DeepSeek Harness 中，新项目默认使用 TypeScript，脚本由引擎编译为 Lua。已有项目沿用原语言和入口。

## 快速开始

在 DSH 插件市场搜索 `dsh-dora-cli-game-development`，或从 [Releases](https://github.com/Xiaoyu-hub/dsh-dora-cli-game-development/releases/latest) 下载 TGZ 后在下载目录运行以下命令。将 `headless` 换成你使用的配置名，然后重新启动该配置。

```sh
dsh plugin --profile headless add ./dsh-dora-cli-game-development-1.0.2.tgz
```

在新会话中任选一个创意开始。

> 用 Dora 搭建一座 3D 迷宫，加入跟随镜头，收集三把钥匙就能打开出口。

> 用 Dora SSR 做一个接星星小游戏。左右移动篮子，每接到一颗星加一分，60 秒后结算。加入重开按钮，运行后检查计分和重开，并给我看截图。

## 使用范围

- 首次使用时，助手先检查现有引擎和工作区。选择自动安装后会按平台匹配官方发行包并校验。默认沿用当前工作区，每个游戏单独建目录。
- 需要项目读写和本地终端权限。引擎空闲时可预览截图，查看图片需要模型支持。涉及桌面点击时另行授权。
- Windows 上实测过 Dora 1.10.4.6 的工作区切换，依赖引擎内部接口。其他版本和平台以实际支持情况为准。
- 本插件只向 DSH 注册中文技能 [dora-cli-game-development](skills/dora-cli-game-development/SKILL.md)。项目内容与截图由所选模型和工具处理。包内不含引擎和模型配置。

卸载插件可执行 `dsh plugin --profile headless remove dsh-dora-cli-game-development`。

## 来源

由 [Xiaoyu-hub](https://github.com/Xiaoyu-hub) 个人维护。参考 [Dora SSR 仓库的 CLI 开发技能](https://github.com/IppClub/Dora-SSR/tree/main/skills/dora-cli-game-development)，保留原项目的 [MIT 许可](LICENSE)。
