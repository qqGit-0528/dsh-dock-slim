# Dock Slim

让 DSH Web 输入框上方的 Timeline 留下一条 3 px 进度线。计划完成后，整条进度栏消失；中途暂停或阻塞仍显示。右侧任务树不变。

![默认进度栏、精简细线和完成后的输入框](docs/comparison.png)

上图为 Chromium 使用官方 Timeline 样式和示例任务渲染的对照图，并非实际会话截图。

## 使用

- 鼠标悬停展开，点击切换任务树。键盘用 Tab 聚焦展开，Enter 或空格激活，移开焦点和鼠标后收起。
- 触屏轻点进度线即可切换任务树。支持粗指针的设备留出至少 44 px 高的点击区，桌面鼠标默认 24 px。
- 带删除按钮的草稿保留原栏。完成依据是官方 `data-status=done`，不是四舍五入后的百分比。

## 安装与移除

需要 DSH Web（`^0.3.0-rc.2`）、已启用的 Timeline 和支持 CSS `:has()` 的现代浏览器。未发布到 npm 时请直接使用本地包。

在下载目录打开 PowerShell，执行以下命令。若你使用的不是 web 配置，请替换配置名。已有同名本地链接时不要重复安装。

```powershell
dsh plugin --profile web add ./dsh-dock-slim-0.2.0-alpha.1.tgz
```

也可以将压缩包解到独立目录，在「插件 → 添加插件」中选中解压出的 `package` 目录。目录安装请保留源文件。安装后按提示重启 DSH Web 并刷新页面，打开一个有未完成计划的会话查看效果。

在插件管理中停用即可还原外观，彻底移除也可执行：

```powershell
dsh plugin --profile web remove dsh-dock-slim
```

<details><summary>Linux / macOS</summary>

在下载目录的终端中使用上面相同的命令。安装和移除都应在运行 DSH 的环境中操作。

</details>

## 兼容与维护

插件只挂载可卸载的样式表，不读取对话，也不发网络请求。依赖 Timeline 的内部类名；缺少进度线或切换按钮时不收起。官方升级后样式可能失效，停用插件可恢复默认显示。

已用 Timeline 0.3.0-rc.1 和 rc.2 的组件源码标记与原版 CSS 做对照测试。rc.1 仅作升级前基线，不是安装下限。测试在 Chromium 的示例结构上模拟鼠标、键盘和触屏，不等于整机或未来版本认证。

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
