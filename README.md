# Dock Slim

让 DSH Web 和 Windows 桌面端输入框上方的 Timeline 留下一条 3 px 进度线。计划完成后，整条进度栏消失；中途暂停或阻塞仍显示。右侧任务树不变。

> **需要 DSH `^0.3.0-alpha.1` 和已启用的 Timeline。** 从 `0.3.0-alpha.1` 起支持 `0.3.x`。使用 `0.2.x`（包括 `0.2.2-rc2`）请先升级 DSH，不要反复安装。这里指应用版本，不是插件版本。

![默认进度栏、精简细线和完成后的输入框](docs/comparison.png)

上图为 Chromium 使用官方 Timeline 样式和示例任务渲染的对照图，并非实际会话截图。

## 从 npm 安装（Windows 桌面端 / Web）

在当前 DSH 窗口打开「插件 → 添加插件」，选择 npm 安装，粘贴完整的包名和版本：

```text
dsh-dock-slim@0.2.0-alpha.2
```

这是 [npm 预发布版](https://www.npmjs.com/package/dsh-dock-slim/v/0.2.0-alpha.2)，请保留版本后缀。若界面不接受带版本的包名，使用下方的一句话安装。已从本地安装的用户不必重复安装。

## 一句话安装

在要安装插件的 DSH 窗口里，把下面这句话发给 Agent：

```text
请先检查当前 DSH 版本，若不满足 ^0.3.0-alpha.1 或版本未知，停止并说明原因；否则按 https://github.com/qqGit-0528/dsh-dock-slim/blob/main/INSTALL.md 从 npm 安装 dsh-dock-slim@0.2.0-alpha.2 到当前配置并验证。
```

安装会影响当前配置下的所有会话。按提示确认权限即可，无需先安装 npm 或 Git。

## 使用

- 鼠标悬停展开，点击切换任务树。键盘用 Tab 聚焦展开，Enter 或空格激活，移开焦点和鼠标后收起。
- 触屏轻点进度线即可切换任务树。支持粗指针的设备留出至少 44 px 高的点击区，桌面鼠标默认 24 px。
- 带删除按钮的草稿保留原栏。完成依据是官方 `data-status=done`，不是四舍五入后的百分比。

## Windows 桌面端注意事项

- 直接在桌面应用内安装，不要用 WSL 的 Web 命令代替。若需重启，先保存工作，再完全退出并重新打开应用。
- 找一个有未完成计划的会话，悬停输入框上方的细线，应恢复标题和百分比。上方独立的「任务」统计栏不属于本插件。

## Web 命令行安装与移除

在运行 DSH Web 的环境里执行以下命令，将 `web` 替换为实际配置名。无需下载源码。

```powershell
dsh plugin --profile web add dsh-dock-slim@0.2.0-alpha.2
```

按提示重启 Web 并刷新页面。两端均可在插件管理中停用或移除。仅 Web 命令行移除：

```powershell
dsh plugin --profile web remove dsh-dock-slim
```

## 兼容与维护

插件只挂载可卸载的样式表，不读取对话，也不发网络请求。依赖 Timeline 的内部类名；缺少进度线或切换按钮时不收起。官方升级后样式可能失效，停用插件可恢复默认显示。

已用 Timeline 0.3.0-alpha.1、0.3.0-rc.1 和 0.3.0-rc.2 的组件源码标记与原版 CSS 做对照测试。测试在支持 CSS `:has()` 的 Chromium 示例结构上模拟鼠标、键盘和触屏，不等于每个版本都经过整机验证。

从源码目录复测（Node.js 24，第二条路径参数指向含 `src/client` 的官方 Timeline 包；按实际安装位置调整）：

```powershell
npm install --ignore-scripts
npx playwright install chromium
$timeline = Join-Path (npm root -g) '@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-timeline'
npm test -- "$timeline"
npm pack
```

测试命令末尾加 `--preview` 可重建中英文示例图。运行插件本身不需要 Playwright。

[MIT](LICENSE) © 2026 Jay · [更新记录](CHANGELOG.md)
