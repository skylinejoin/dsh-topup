# dsh-topup

一个非官方的 DeepSeek Harness (DSH) Web 侧栏快捷入口插件。A small, unofficial DSH web sidebar plugin for opening the official DeepSeek top-up and usage pages.

## 功能 / Features

- 左键打开 [DeepSeek 充值页](https://platform.deepseek.com/top_up)，右键打开 [用量明细](https://platform.deepseek.com/usage)。
- 支持宽侧栏与折叠态、中英文文字、宿主 CSS 变量。
- 不读取 API Key，不查询余额，不处理支付；由浏览器打开官方页面。
- 使用原生按钮与宿主提供的 React，无额外构建步骤。

This plugin opens official pages only; it does not collect credentials, query balances or process payments.

## 兼容性 / Compatibility

原项目 README 记录在 DSH Web 0.1.7-rc.1 上开发和验证。本次整理只运行了 Node.js 模拟宿主测试，未重新安装到实际 DSH；当前及其他版本兼容性未知。建议先在测试 profile 中验证安装、显示、跳转和卸载。

Historically reported working version: DSH Web 0.1.7-rc.1. The current release preparation was tested using a mocked host only, not a live DSH installation.

## 安装 / Install from source

下载并解压本仓库源码，使用实际解压目录替换示例路径：

```sh
dsh plugin --profile web add file:/absolute/path/to/dsh-topup
```

Windows 示例：

```cmd
dsh plugin --profile web add file:C:/projects/dsh-topup
```

安装后在 Web 页面按 Ctrl+F5；若仍未显示，请按宿主的正常流程重启 Web 服务。侧栏底部应显示「充值」，折叠时显示「充」。浏览器可能阻止新标签页。

也可以在源码根目录执行 `npm pack` 生成本地 `.tgz`，再用 `dsh plugin --profile web add file:/absolute/path/to/dsh-topup-1.0.0.tgz` 安装。当前保留 `private: true`，不宣称已发布到 npm，不需要关闭包管理器的供应链检查。

卸载 / Uninstall:

```sh
dsh plugin --profile web remove dsh-topup
```

## 测试 / Tests

使用 Node.js，在仓库根目录运行：

```sh
npm test
```

测试通过 VM 模拟 React、DOM 与宿主模块加载器，覆盖客户端加载、宽窄栏文字、样式去重、点击链接及新窗口安全参数。测试不会实际打开网页、登录或充值。宿主槽位的真实挂载和卸载、热更新、当前版本兼容性仍需验证。

## 结构 / Structure

- `client/client.js`: 浏览器侧 bundle 与侧栏按钮。
- `lib/index.js`: 宿主侧空插件入口。
- `cordis.patch.yml`: profile bundle 挂载配置。
- `package.json`: 插件元数据与本地测试入口。
- `tests/topup-check.mjs`: 离线模拟宿主测试。

## 已知限制 / Limitations

用量入口仅由右键触发，键盘与触屏可达性待改善；热卸载时的样式清理未验证。依赖 DSH 的 slots、locale 和模块加载器，宿主接口更新可能影响兼容性。

## 上游与许可 / Upstream and license

依赖 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的宿主接口，不包含宿主代码。已有类似用途的社区插件，例如 [dsh-api-balance](https://github.com/neltharion11/dsh-api-balance)；本项目定位为简单的链接入口及槽位示例，不宣称首创。

本项目沿用原始 [MIT License](LICENSE) 与版权声明。非官方插件，与 DeepSeek 无隶属关系。
