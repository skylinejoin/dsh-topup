/**
 * dsh-topup — 宿主侧（host half）。
 *
 * 本插件的全部功能都在浏览器侧（见 client/client.js），这里刻意保持为空插件：
 * 它只需要作为一个合法的 cordis 插件被加载，充当 profile bundle 的挂载锚点，
 * 让 DSH 的客户端扫描（dsh-client-modules 的 dsh.client 增量扫描）能发现本包。
 */

/** cordis 插件名（与 package.json 的 name 一致）。 */
export const name = 'dsh-topup'

/** 不依赖任何宿主服务。 */
export const inject = []

/** 空实现：本插件不参与宿主侧的运行时行为。 */
export function apply() {}
