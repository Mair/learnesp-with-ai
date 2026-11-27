// Stage for the basic-gpio-build take: the learner's VS Code from install-pi (ESP-IDF, the
// extension and Pi installed), in a fresh copy of install-pi's home (capture/.devhome-pi), made
// by the take under capture/.run/ (gitignored; the copy holds a Pi sign-in while the take runs).
// The project VS Code opens is a new empty project, esp32/button_led, which the take makes from
// hello_world before the stage starts (the VO says it was made as in the first project video).
// Node.js stays hidden from PATH as in install-pi (Pi runs on the Node.js its installer added).
import type { StageOptions } from '../../lib/stage.ts';
import { HOME as INSTALL_PI_HOME } from '../install-pi/config.ts';

/** Where Pi was installed and signed in (install-pi take A). */
export const SOURCE_HOME = INSTALL_PI_HOME;
/** The take's own home: a fresh copy of SOURCE_HOME each run (inside .run/, so it is gitignored). */
export const HOME = 'capture/.run/basic-gpio-build-home';
/** The demo project, a folder of the home. */
export const PROJECT = 'button_led';
export const PROJECT_DIR = `esp32/${PROJECT}`;

export const stageOptions: StageOptions = {
  workspace: 'unused',
  openInHome: PROJECT_DIR,
  root: 'capture',
  home: HOME,
  keepHome: true, // startStage wipes capture/.run/ except the home: the take copies it in first
  hideBins: ['eim', 'node', 'node-22', 'npm', 'npm-22', 'npx', 'npx-22', 'corepack'],
  settings: 'capture/profile/settings-pi.json',
  args: ['--force-device-scale-factor=1'],
  // Only the take's board in the port list (the machine has other boards attached).
  serialPorts: process.env.BOARD ? [process.env.BOARD] : undefined,
  globalState: { 'espressif.esp-idf-extension': { 'esp.extension.version': '2.3.0' } },
};
