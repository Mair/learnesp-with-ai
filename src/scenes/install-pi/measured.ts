/**
 * install-pi: boxes measured off the take's frames (things the take can't box itself: lines Pi
 * prints, the monitor's output lines, the code Pi wrote), and the spotlights, callouts and camera
 * moves on them. Re-measure ALL of these whenever a take is re-recorded.
 *   take A of 26 Nov 2026 (258 s) · take B of 26 Nov 2026 (cut at restore-click) · take C of 26 Nov 2026
 */
import type { Box, Callout, Shot } from '../../components/ScreenCapture';
import { CUE, sceneStart } from './timeline';

// ── take A (frames at logged-in +1 s, models +0.5 s, answer, auth-ok) ──
const LOGGED: Box = [490, 912, 1700, 46]; // "Logged in to Anthropic. Selected claude-opus-5-5. …"
const WARN: Box = [490, 990, 2800, 84]; // "Warning: Anthropic subscription auth is active. …" (2 rows)
const MODELS: Box = [480, 1265, 1060, 430]; // the /model list
const FOOTMODEL: Box = [3445, 2004, 350, 46]; // "claude-opus-5-5 • low", bottom right
const TOOLCMD: Box = [490, 1300, 1640, 46]; // "$ ls -R | head -30; cat main/*.c …"
const ANSWER: Box = [490, 1768, 3330, 50]; // "This is a basic ESP-IDF project for the ESP32 that prints …"
const ANSWER_AREA: Box = [480, 1110, 2800, 720];
const AUTHOK: Box = [1500, 1010, 840, 330]; // "Authentication successful"
const LEFT_TOP: Box = [453, 63, 1800, 1013]; // the top of the maximized panel

// ── take B (frame at code-done +1 s): Pi's summary ──
const SUMMARY: Box = [480, 1060, 3340, 760]; // "write main/CMakeLists.txt" … the summary
const SUM_SERIAL: Box = [500, 1494, 3040, 48]; // "- Serial number: the chip's base MAC address, …"
const SUM_CMAKE: Box = [500, 1690, 2090, 48]; // "I also changed main/CMakeLists.txt to add REQUIRES …"

// ── take C (frame at mon-out): the monitor, maximized ──
const OUT_WARN: Box = [482, 1577, 2260, 42]; // "W (228) spi_flash: Detected size(16384k) larger than …"
const OUT_SERIAL: Box = [482, 1810, 600, 40]; // "Serial (base MAC): F4:12:FA:E2:29:38"
const OUT_CHIP: Box = [482, 1849, 730, 40]; // "Chip: ESP32-S3, revision v0.1, 2 CPU core(s)"
const OUT_FEAT: Box = [482, 1887, 440, 40]; // "Features: WiFi(2.4GHz) BLE"
const OUT_FLASH: Box = [482, 1926, 380, 40]; // "Flash: 2 MB (external)"

// ── take C: main.c in the editor (line n at y = 141 + (n-1)·39.4; after the scroll, line 15 at 189) ──
const ED_INCLUDES: Box = [582, 190, 700, 138]; // lines 3–5: esp_chip_info.h, esp_mac.h, esp_flash.h
const ED_NAME: Box = [582, 352, 1400, 640]; // lines 7–22: chip_model_name()
const ED_MAC: Box = [640, 1220, 1150, 165]; // lines 29–32: esp_efuse_mac_get_default + printf
const ED_CHIP: Box = [640, 1575, 1170, 205]; // lines 38–42: esp_chip_info + printf
const ED_FEAT: Box = [650, 1348, 1330, 280]; // lines 45–51 (scrolled): the features checks

export const M = {
  LOGGED, WARN, MODELS, FOOTMODEL, TOOLCMD, ANSWER, ANSWER_AREA, AUTHOK, LEFT_TOP, SUMMARY,
  /** Camera moves for take B/C (the measured boxes). */
  SHOTS: [
    { at: sceneStart('summary'), box: SUMMARY, pad: 1.05 },
    { at: CUE.serialSum - 0.4, box: SUM_SERIAL, pad: 1.15 },
    { at: CUE.cmake - 0.4, box: SUM_CMAKE, pad: 1.3 },
    { at: sceneStart('build'), box: null },
    { at: CUE.monOut - 0.2, box: [470, 1560, 2300, 460] as Box, pad: 1.1 },
    { at: CUE.outSerial - 0.4, box: [470, 1770, 900, 240] as Box, pad: 1.3, maxZoom: 2.2 },
    { at: CUE.outWarn - 0.5, box: [470, 1560, 2300, 460] as Box, pad: 1.1 },
    { at: sceneStart('editor'), box: null },
    { at: CUE.kInclude - 0.4, box: ED_INCLUDES, pad: 1.6, maxZoom: 2.2 },
    { at: CUE.kName - 0.4, box: ED_NAME, pad: 1.1 },
    { at: CUE.kMac - 0.4, box: ED_MAC, pad: 1.3, maxZoom: 2.2 },
    { at: CUE.kChip - 0.4, box: ED_CHIP, pad: 1.3, maxZoom: 2.2 },
    { at: CUE.walk2 - 0.3, box: ED_FEAT, pad: 1.25, maxZoom: 2.2 },
  ] as Shot[],
  /** Spotlights: [from, to, box]. */
  WALK: [
    [CUE.serialSum, CUE.cmake - 0.2, SUM_SERIAL],
    [CUE.cmake, sceneStart('build'), SUM_CMAKE],
    [CUE.outSerial, CUE.outChip - 0.1, OUT_SERIAL],
    [CUE.outChip, CUE.outFeat - 0.1, OUT_CHIP],
    [CUE.outFeat, CUE.outFlash - 0.1, OUT_FEAT],
    [CUE.outFlash, CUE.outWarn - 0.1, OUT_FLASH],
    [CUE.outWarn, sceneStart('editor'), OUT_WARN],
    [CUE.kInclude, CUE.kName - 0.1, ED_INCLUDES],
    [CUE.kName, CUE.kMac - 0.1, ED_NAME],
    [CUE.kMac, CUE.kChip - 0.1, ED_MAC],
    [CUE.kChip, sceneStart('walk2'), ED_CHIP],
    [CUE.kFeat, CUE.outro, ED_FEAT],
  ] as [number, number, Box][],
  /** Callouts: [from, to, box, text, side]. */
  CALLOUTS: [
    [CUE.serialSum + 0.3, CUE.cmake - 0.2, SUM_SERIAL, 'serial number = MAC address', 'above'],
    [CUE.outSerial + 0.2, CUE.outChip - 0.1, OUT_SERIAL, 'set at the factory, different on every chip', 'right'],
    [CUE.outCores, CUE.outFeat - 0.1, OUT_CHIP, 'cores: the parts that run code', 'right'],
    [CUE.outFeat + 0.2, CUE.outFlash - 0.1, OUT_FEAT, 'BLE = Bluetooth Low Energy', 'right'],
    [CUE.outWarn, sceneStart('editor'), OUT_WARN, 'this board really has 16 MB', 'above'],
    [CUE.kMac + 0.2, CUE.kChip - 0.1, ED_MAC, 'reads the MAC address', 'above'],
    [CUE.kChip + 0.2, sceneStart('walk2'), ED_CHIP, 'model, revision, cores', 'above'],
    [CUE.kFeat + 0.3, CUE.outro, ED_FEAT, 'one line per thing it can do', 'below'],
  ] as [number, number, Box, string, Callout['side']][],
};
