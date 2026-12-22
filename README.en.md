# dsh-topup

[简体中文](README.md) | **English**

A small, unofficial DeepSeek Harness (DSH) Web sidebar plugin for opening official DeepSeek top-up and usage pages.

## Features

- Left-click opens the [DeepSeek top-up page](https://platform.deepseek.com/top_up); right-click opens [usage details](https://platform.deepseek.com/usage).
- Supports expanded and collapsed sidebars, Chinese/English labels, and host CSS variables.
- Opens official pages in the browser; does not read API keys, query balances or process payments.
- Uses native buttons and host-provided React, with no additional build step.

## Compatibility

Historically reported working version: DSH Web 0.1.7-rc.1. The current source preparation ran Node.js mocked-host tests and offline packaging checks, not a live DSH installation. Current and other versions remain unverified. Test installation, display, navigation and removal in a test profile first.

## Install from source

Download and extract the repository, then replace the example path with your actual directory:

```sh
dsh plugin --profile web add file:/absolute/path/to/dsh-topup
```

Windows example:

```cmd
dsh plugin --profile web add file:C:/projects/dsh-topup
```

Refresh the web page using Ctrl+F5. If the button does not appear, restart the web service following the host's normal procedure. The sidebar should display the top-up button at the bottom, with an abbreviated label when collapsed. The browser may block new tabs.

Alternatively, run `npm pack` at the source root to generate a local `.tgz` and install using `dsh plugin --profile web add file:/absolute/path/to/dsh-topup-1.0.0.tgz`. The local package includes both language READMEs, the license, third-party notices and disclaimer. The package retains `private: true`; it is not claimed to be published to npm, and package-manager supply-chain checks need not be disabled.

Uninstall:

```sh
dsh plugin --profile web remove dsh-topup
```

## Tests

Use Node.js and run at the repository root:

```sh
npm test
npm run test:pack
```

`test:pack` checks the expected package contents using an offline dry run without creating or installing a package. The tests simulate React, DOM and host module loading using VM. They cover client loading, expanded/collapsed labels, style deduplication, link clicks and safe new-window parameters. No actual browser page, authentication or payment is exercised. The updated source passed mocked-host tests and offline exact nine-file package manifest checks on Linux (Node.js 24.24.0 / npm 11.21.3) and a physical Windows computer (Node.js 24.21.0 / npm 11.19.0). Four JavaScript files also passed syntax checks on Windows. The [hosted Node.js 22/24 CI](https://github.com/skylinejoin/dsh-topup/actions/runs/51061768929) passed for commit `b4cddc1`; no npm publication or live-host retest was performed. Real slot mounting and removal, hot updates and current host compatibility remain unverified.

## Structure

- `client/client.js`: browser-side bundle and sidebar button.
- `lib/index.js`: empty host-side plugin entry.
- `cordis.patch.yml`: profile bundle mounting configuration.
- `package.json`: plugin metadata and local test entry.
- `tests/topup-check.mjs`: offline mocked-host tests.

## Limitations

The usage shortcut is right-click-only, with keyboard and touch accessibility still to improve. Style cleanup after hot removal is unverified. The plugin depends on DSH slots, locale and module loader; host API changes may affect compatibility.

## Upstream and license

Uses host interfaces from [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), without bundling host code. Similar community plugins exist, e.g. [dsh-api-balance](https://github.com/neltharion11/dsh-api-balance); this project is a simple link shortcut and slot example, not a claim of originality in concept.

The original [MIT license](LICENSE) and copyright are retained. The plugin is unofficial and unaffiliated with DeepSeek.

## How it works

A host bundle patch registers an empty server entry so DSH can discover the client module. The client uses the host's module loader, React, locale and UI slots to register a native button at the sidebar bottom. Expanded and collapsed sidebars use different labels; CSS injection is deduplicated using a fixed ID. Clicking only opens the relevant official page with `noopener,noreferrer`. There is no payment, balance query or authentication logic.

```mermaid
flowchart LR
 A[DSH loads plugin] --> B[Register client module]
 B --> C[Sidebar button]
 C --> D[Official top-up or usage page]
```

The offline tests cover module factories, button rendering, style deduplication and link parameters, not real host slot mounting, removal or payments.

## License and disclaimer

- [Third-party notices](THIRD_PARTY_NOTICES.md)
- [Disclaimer](DISCLAIMER.md)
- [MIT license](LICENSE)

This unofficial plugin only provides web shortcuts. Payments, sign-in, usage and account services are handled by the official websites; confirm the browser address and service terms. Host updates may break installation or display. The plugin does not guarantee successful transactions, act as a payment intermediary, or receive/store account secrets. Current evidence is limited to mocked tests and historical compatibility records.
