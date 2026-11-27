// Stage for the install-pi take: the learner's VS Code from first-project (ESP-IDF
// installed, the hello_world project open), in a fresh copy of capture/.devhome
// (capture/.devhome-pi, a btrfs reflink copy made by the take, shown as
// /home/learner) so Pi's install never lands in the shared home. Node.js is hidden
// from PATH (a learner's machine usually has none: the Pi installer offers to add
// it). xdg-open is replaced so Pi's /login URL opens in the take's own browser.
// Terminals read ~/.bashrc (settings-pi.json), so the PATH line the installer adds
// works in the next terminal, as on a learner's machine.
import { resolve } from 'node:path';
import type { StageOptions } from '../../lib/stage.ts';

export const HOME = 'capture/.devhome-pi';
export const URL_FILE = resolve('capture/.run/xdg-open.url');
export const stageOptions: StageOptions = {
  workspace: 'unused',
  openInHome: 'esp32/hello_world',
  root: 'capture',
  home: HOME,
  keepHome: true,
  hideBins: ['eim', 'node', 'node-22', 'npm', 'npm-22', 'npx', 'npx-22', 'corepack'],
  fakeBins: { 'xdg-open': 'capture/lib/xdg-open-log.sh' },
  env: { TAKE_URL_FILE: URL_FILE },
  settings: 'capture/profile/settings-pi.json',
  args: ['--force-device-scale-factor=1'],
  globalState: { 'espressif.esp-idf-extension': { 'esp.extension.version': '2.3.0' } },
};
