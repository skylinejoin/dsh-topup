# dsh-topup

**简体中文** | [English](README.en.md)

一个非官方的 DeepSeek Harness (DSH) Web 侧栏快捷入口插件。

## 功能

- 左键打开 [DeepSeek 充值页](https://platform.deepseek.com/top_up)，右键打开 [用量明细](https://platform.deepseek.com/usage)。
- 支持宽侧栏与折叠态、中英文文字、宿主 CSS 变量。
- 不读取 API Key，不查询余额，不处理支付；由浏览器打开官方页面。
- 使用原生按钮与宿主提供的 React，无额外构建步骤。

## 兼容性

原项目 README 记录在 DSH Web 0.1.7-rc.1 上开发和验证。本次整理仅运行了 Node.js 模拟宿主测试与离线打包检查，未重新安装到实际 DSH；当前及其他版本兼容性未知。建议先在测试 profile 中验证安装、显示、跳转和卸载。

## 安装

下载并解压本仓库源码，使用实际解压目录替换示例路径：

```sh
dsh plugin --profile web add file:/absolute/path/to/dsh-topup
```

Windows 示例：

```cmd
dsh plugin --profile web add file:C:/projects/dsh-topup
```

安装后在 Web 页面按 Ctrl+F5；若仍未显示，请按宿主的正常流程重启 Web 服务。侧栏底部应显示「充值」，折叠时显示「充」。浏览器可能阻止新标签页。

也可以在源码根目录执行 `npm pack` 生成本地 `.tgz`，再用 `dsh plugin --profile web add file:/absolute/path/to/dsh-topup-1.0.0.tgz` 安装。本地包包含中英文 README、许可证、第三方许可和免责声明。当前保留 `private: true`，不宣称已发布到 npm，不需要关闭包管理器的供应链检查。

卸载：

```sh
dsh plugin --profile web remove dsh-topup
```

## 测试

使用 Node.js，在仓库根目录运行：

```sh
npm test
npm run test:pack
```

`test:pack` 使用离线 dry-run 检查预期打包清单，不生成或安装包。测试通过 VM 模拟 React、DOM 与宿主模块加载器，覆盖客户端加载、宽窄栏文字、样式去重、点击链接及新窗口安全参数。测试不会实际打开网页、登录或充值。本次更新源码在 Linux（Node.js 24.24.0 / npm 11.21.3）及 Windows 实机（Node.js 24.21.0 / npm 11.19.0）的模拟宿主测试和离线打包精确九文件清单均通过；Windows 上 4 个 JavaScript 文件的语法检查也已通过。[Node.js 22/24 托管 CI](https://github.com/skylinejoin/dsh-topup/actions/runs/51061768929) 已在提交 `b4cddc1` 全部通过；未发布 npm 包，也未重测实际宿主。宿主槽位的真实挂载和卸载、热更新、当前版本兼容性仍需验证。

## 结构

- `client/client.js`: 浏览器侧 bundle 与侧栏按钮。
- `lib/index.js`: 宿主侧空插件入口。
- `cordis.patch.yml`: profile bundle 挂载配置。
- `package.json`: 插件元数据与本地测试入口。
- `tests/topup-check.mjs`: 离线模拟宿主测试。

## 已知限制

用量入口仅由右键触发，键盘与触屏可达性待改善；热卸载时的样式清理未验证。依赖 DSH 的 slots、locale 和模块加载器，宿主接口更新可能影响兼容性。

## 上游与许可

依赖 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的宿主接口，不包含宿主代码。已有类似用途的社区插件，例如 [dsh-api-balance](https://github.com/neltharion11/dsh-api-balance)；本项目定位为简单的链接入口及槽位示例，不宣称首创。

本项目沿用原始 [MIT License](LICENSE) 与版权声明。非官方插件，与 DeepSeek 无隶属关系。

## 技术原理

插件通过宿主 bundle patch 注册空的服务端入口，以便 DSH 发现客户端模块。客户端使用宿主提供的模块加载器、React、locale 与 UI slots，在侧栏底部注册原生按钮。宽栏和折叠栏使用不同文字，CSS 通过固定 ID 去重注入；点击时仅由浏览器打开对应官方网页，新窗口使用 `noopener,noreferrer`。不实现支付、账户余额查询或认证逻辑。

```mermaid
flowchart LR
 A[DSH 加载插件] --> B[客户端模块注册]
 B --> C[侧栏按钮]
 C --> D[官方充值或用量页面]
```

现有离线测试主要验证模块工厂、按钮渲染、样式去重及链接参数，不覆盖真实宿主槽位挂载、卸载和支付行为。

## 许可与免责声明

- [第三方许可](THIRD_PARTY_NOTICES.md)
- [免责声明](DISCLAIMER.md)
- [项目许可证](LICENSE)

非官方插件，仅提供网页快捷入口。付款、登录、用量和账户服务由对应官方站点处理；使用前自行确认浏览器地址和服务条款。宿主版本更新可能导致插件失效或显示异常。插件不保证交易成功，不提供支付代理，也不应接收或保存账户密钥。当前版本仅有模拟测试与历史兼容性记录。
