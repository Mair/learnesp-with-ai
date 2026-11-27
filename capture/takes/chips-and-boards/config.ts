// Stage for the chips-and-boards take: the learner's VS Code from first-project (ESP-IDF
// installed, the hello_world project open) in a fresh reflink copy of capture/.devhome
// (capture/.devhome-cab, shown as /home/learner), the course's ESP32-S3 board plugged in.
// The browser part opens over it (espressif.com, documentation.espressif.com).
import type { StageOptions } from '../../lib/stage.ts';

export const HOME = 'capture/.devhome-cab';
export const BOARD = process.env.BOARD ?? '/dev/ttyACM0';
export const stageOptions: StageOptions = {
  workspace: 'unused',
  openInHome: 'esp32/hello_world',
  root: 'capture',
  home: HOME,
  keepHome: true,
  hideBins: ['eim'],
  settings: 'capture/profile/settings-project.json',
  args: ['--force-device-scale-factor=1'],
  serialPorts: [BOARD],
  globalState: { 'espressif.esp-idf-extension': { 'esp.extension.version': '2.3.0' } },
};
