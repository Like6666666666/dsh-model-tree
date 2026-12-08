import { startUpdateCheck } from './update.js'
/**
 * dsh-model-tree, host half.
 *
 * The picker itself lives in the browser half (`./client`, declared through
 * `dsh.client`). The empty host body only exists so the bundle has a plugin
 * row in the profile's cordis tree.
 */
export function apply() {
  startUpdateCheck()
}
