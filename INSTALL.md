# Dock Slim 安装指南（供 DSH Agent 使用）

## 先判断，后下载

1. 检查当前运行中的 DSH，而不是插件版本、npm 最新版或另一套 CLI。优先用 `cordis_inspect` 查询 `platform: host, provider: Runtime, method: getVersion`。没有该接口时请用户提供当前应用的版本号。
2. 仅支持 `^0.3.0-alpha.1`。所有 `0.2.x`（如 `0.2.2-rc2`）直接停止，提示「当前 DSH 版本过低，请先升级到兼容的 0.3.x 后重试」。未知版本、低于下限或 `0.4` 及以上也停止并说明原因。**不要先下载、循环重试、自动升级或申请版本豁免。**
3. 确认用户要安装到当前 Web 或 Desktop 配置。安装影响此配置的所有会话。用 `plugin_manager` 的 `list_bundles`、`list_plugins` 核实 Timeline 已启用和 Dock Slim 是否已存在。缺少 Timeline 就停止并说明依赖；已安装则先验证，停用时征得同意再启用，不重复添加。

## 默认从 npm 安装到当前配置

用 `plugin_manager` 执行 `action: install_bundle`，`target: dsh-dock-slim@0.2.0-alpha.2`。这是预发布版，保留完整版本号。遵循权限提示。工具不可用时，提示用户在「插件 → 添加插件」中输入同一规格，不要改装到全局 npm 或其他配置。

返回的 `application` 为 `applied` 时直接验证，否则按 `nextStep` 提示用户操作。安装失败时报告原因，不要反复重试、跳过兼容检查或自动切换来源。

## 本地安装（仅在用户指定时）

1. 优先使用用户提供的源码目录，否则下载 [官方项目源码 ZIP](https://github.com/qqGit-0528/dsh-dock-slim/archive/refs/heads/main.zip)，解压到当前环境工作区内新的长期目录。Windows Desktop 使用 Windows 本机绝对路径，Web 使用服务器可访问的路径。不要覆盖已有目录，不要放进临时目录、应用安装目录或 DSH 配置目录。
2. 找到直接包含 `package.json`、`cordis.patch.yml`、`index.js` 和 `client.js` 的目录。核对包名为 `dsh-dock-slim`，再次检查实际 `engines.dsh`，审阅入口和补丁。来源或内容不符就停止。无需执行 `npm install`、构建或安装 Playwright。
3. 用 `plugin_manager` 执行 `action: install_bundle`，`target` 传上一步的绝对目录。遵循权限提示；若不可用，只提供目录和本地安装入口（若有），不要直接修改配置、替换应用文件或转到其他环境安装。若失败，给出错误与下一步，不反复尝试。
4. 以返回的 `application` 为准。`applied` 表示已应用；否则按 `nextStep` 指引用户操作。不要自行关闭正在工作的应用。目录安装后保留源码。

## 验证与回退

- 确认插件已登记、启用。打开有未完成非草稿计划的会话，悬停细线或用 Tab 聚焦时应展开，移开指针和焦点后收起。完成后隐藏；独立的「任务」统计栏仍可能显示。不要为验证而修改用户计划。
- 报告运行版本、安装位置、插件版本及验证结果。看不到界面时明确写「已安装，界面待确认」，请用户按上述方法检查，不要把登记成功当作视觉验证。
- 要恢复原状，在同一配置的插件管理中停用或移除 Dock Slim。确认移除后再决定是否清理解压目录。
