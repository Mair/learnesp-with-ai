# chips-and-boards: storyboard

Slug `chips-and-boards`, composition `ChipsAndBoards`, output `out/0-setup/5-chips-and-boards.mp4`
(Setup 5). Next: Basic GPIO (module 1, its intro). Voice `chatterbox:mair`.

**The author's brief (27 Nov 2026):** where the datasheets are; the codes in them and what they
mean ("N8", "R8": how much RAM, PSRAM, flash and so on); an animated explainer that looks really
nice; navigate to the real datasheets where needed.

**Goal:** a beginner can read `ESP32-S3-WROOM-1-N16R8` piece by piece, knows chip vs module vs
board and RAM vs flash vs PSRAM (with a picture), knows the family letters, can find a chip's and
a module's datasheet on espressif.com and the table that lists every variant, and can check
which one is on their desk (`esptool flash-id`). One trap: an R8 module's GPIO 35–37 belong to the
PSRAM. One "what you'll get": a new project uses 2 MB of flash and no PSRAM whatever the board has.

**Form:** animated explainer scenes (Remotion) + two recorded takes:
- take **web** (`capture/takes/chips-and-boards.ts`, browser only): espressif.com → Hardware →
  SoCs → the ESP32-S3 table → its datasheet (documentation.espressif.com) → 1.1 Nomenclature →
  1.2 Comparison; back → Modules → ESP32-S3-WROOM-1 → its datasheet → Table 1-1, the N16R8 row.
- take **term** (same script, VS Code part, the real ESP32-S3 board plugged in): open an ESP-IDF
  terminal, `esptool flash-id`, the answer.

Colour meanings for this video: **chip, family and RAM = cyan** (what the chip always has),
**flash = magenta** (where the program lives), **PSRAM = amber** (the optional extra you choose
when buying), **pins = pink** (the trap), ✓ green, ✗ red.

## Scenes

| # | Scene | Lines | Visual |
|---|---|---|---|
| 1 | **want** | a1 buying your first board; the listing says ESP32-S3-WROOM-1-N16R8 · a2 not random: which chip, how much memory, which antenna · a3 by the end: read every part, find the datasheet, check yours · a4 a datasheet = the maker's official document for a part | a shop-listing card (photo-less, drawn board thumbnail) with the part number in big mono; on a2 three icons (chip, memory, antenna) with leader lines to faint segments; on a4 a datasheet page icon |
| 2 | **parts** | p1 three words: chip, module, board; the board is what you plug in · p2 USB connector, USB-to-serial chip (for the monitor), two buttons (BOOT, RESET), two rows of pins · p3 the silver box = the module; under its lid a small circuit · p4 crystal (keeps time), flash chip, antenna (the wavy line) · p5 the black square = the chip, the ESP32 itself: processor, memory, radio, peripherals (built-in helpers like timers) → system on a chip · p6 module = chip + what it needs, tested and certified; board = module + what you need to use it from your computer | a large drawn dev board (top view) with callouts lighting on their words; camera pushes in to the module; the shield lifts off (3-D tilt, shadow), revealing crystal, flash chip, antenna meander, the chip; the chip glows; pull back to three nested outlines labelled board ⊃ module ⊃ chip |
| 3 | **family** | f1 a family; ESP-IDF v6.0 supports ten · f2 the first: ESP32 — two cores, Wi-Fi, Bluetooth classic and Low Energy · f3 newer ones: a letter after the dash says what it's for · f4 S: powerful, most features; the S3 on my board: two cores, Wi-Fi, Bluetooth LE · f5 C: cost less, a different kind of processor (RISC-V); some add Wi-Fi 6 or smart-home radios called Thread and Zigbee · f6 H: no Wi-Fi; Bluetooth LE, Thread and Zigbee · f7 P4: no radio, two fast cores, made for screens and cameras · f8 each chip has its own datasheet, and each starts with the same section: how its names work | ten chip tiles (QFN squares with etched names) arranged in letter columns (ESP32 · S · C · H · P); each column lights on its line with radio badges (Wi-Fi, BT, Thread/Zigbee, none); S3 gets "my board" |
| 4 | **memory** | m1 first, three kinds of memory (most of the name is about them) · m2 picture a desk: small, everything at hand · m3 that's the RAM: working memory, the values your program is working on; fast; inside the chip · m4 power off → the desk is cleared; RAM forgets · m5 the bookshelf = flash: your program is stored there, kept with the power off; flashing writes it · m6 a big extra table = PSRAM: extra working memory, holds much more, a step away so slower; cleared at power-off too · m7 every S3: RAM = 512 KB · m8 flash and PSRAM change from board to board, in megabytes; 16 MB of flash = 32 × the RAM · m9 that's why RAM isn't in the name, but flash and PSRAM are | an illustrated room: workbench (RAM, cyan), bookshelf (flash, magenta), side table (PSRAM, amber); books slide shelf → desk when "running"; power switch → desk and table clear (books fade), shelf stays; then size bars: 512 KB vs 16 MB (×32 glyph); then the three labels drop into the part number: RAM ✗ not in it, N16 / R8 lit |
| 5 | **decode** | n1 read the name a piece at a time · n2 ESP32-S3 = the chip family · n3 WROOM = module type, the larger one with room for memory (small one: MINI) · n4 1 = the module's version; 1U = antenna connector instead of the printed antenna · n5 N16 = 16 MB flash; N = normal temperatures (to 85 °C), H = high (to 105 °C) · n6 R8 = 8 MB PSRAM; no R = no PSRAM · n7 N4 = 4 MB, no PSRAM; N8R2 = 8 + 2 · n8 chips are named the same way: an R8 module has an ESP32-S3R8 inside (8 MB PSRAM in the chip); the 16 MB flash is a separate chip · t1 that R8 matters for your wiring · t2 on an R8 module pins 35, 36, 37 are wired to the PSRAM, so your program can't use them · t3 so if it says R8, leave those three alone | the part number on one line, each segment lifting into a card below it as it's read (family cyan, WROOM / 1 grey, N16 magenta, R8 amber); a small module drawing swaps antenna for a connector on "1U"; variant chips flip N4 / N8R2 / N16R8 with flash and PSRAM bars; the opened module from scene 2 with "ESP32-S3R8" on the chip and "16 MB" on the flash chip; trap: module pin-out with IO35–37 glowing pink then crossed red, others green |
| 6 | **where** (take web) | d1 where the names come from: the datasheets, on Espressif's website · d2 espressif.com → Hardware → SoCs (SoC = system on a chip) · d3 a table per family; the ESP32-S3: one row per chip with RAM, flash, PSRAM · d4 every S3: 512 KB RAM; S3R8 = 8 MB PSRAM; FN8 = 8 MB flash · d5 the icon in the Datasheet column opens the datasheet · d6 section 1, Nomenclature: the key to the names; F = flash inside the chip, R = PSRAM, numbers = MB · d7 under it, the comparison table: every S3 chip · d8 for modules: back, the Modules tab, ESP32-S3-WROOM-1, its datasheet · d9 its first table, one row per module; the N16R8: 16 MB flash, 8 MB PSRAM | the recorded browser; camera on the menu, the table header (RAM / Flash / PSRAM spotlit), rows S3R8 / FN8, the datasheet icon, the nomenclature figure, the comparison table, the Modules tab, the WROOM-1 row; step pill "Where the datasheets are" |
| 7 | **yours** (take term + animation) | y1 which one is on your desk? the module's name is printed on its lid · y2 to be sure, ask the board itself · y3 in VS Code, open an ESP-IDF terminal (the status-bar icon) · y4 type `python -m esptool flash-id`, Enter (plain `esptool` prints a DEPRECATED warning first in ESP-IDF v6.1's terminal); esptool = the program that flashes your board, and it can ask the chip what it is · y5 the answer: an ESP32-S3 with 8 MB of PSRAM inside · y6 flash found: 16 MB → 16 and 8: an N16R8 · y7 one thing to know: a new project uses 2 MB of flash and no PSRAM, whatever your board has (the warning from the last video) · y8 how much a program uses is a setting in each project | drawn module lid with its etched name; then the recorded VS Code: the status-bar icon, the typed command, spots on `Features: … Embedded PSRAM 8MB` and `Detected flash size: 16MB`; an overlay ties them to N16 / R8 ✓; then a bar: board 16 MB, project uses 2 MB (amber), PSRAM 8 MB unused (hatched) |
| 8 | **outro** | z1 recap: letter = family, N + number = flash, R + number = PSRAM, the datasheet's first section explains the rest · z2 next up is Basic GPIO | recap cards over the part number; "Next: Basic GPIO" card |

## v1 render (27 Nov 2026)

`out/0-setup/5-chips-and-boards.mp4`, 8:34. Scenes: want 0:00 · parts 0:33 · family 1:33 · memory 2:36 ·
decode 3:53 · where (take) 5:29 · lid 7:10 · esptool (take) 7:21 · project 7:57 · outro 8:13.
"Desk" became "workbench" (the voice's "desk" was heard as "disk"). The take's datasheet boxes
inside the PDF viewer and the documentation site's shadow-DOM page are measured from their fixed
layout (re-measure if the take is re-recorded at another size).

## v2 (author's review, 27 Nov 2026)

- parts: p2b–p2d after the board tour: boards wire USB through a USB-to-serial chip (the CH343 on
  his board) or straight to the ESP32 (the S3 has USB built in; the original ESP32 doesn't, so its
  boards always need the serial chip); some, like his, have both: two USB-C, either one flashes and
  shows the monitor. The drawn board gets a second USB-C with both paths lit; then his photo with
  both connectors and the CH343 ringed.
- memory: m6b PSRAM = pseudo-static RAM (cheaper memory that refreshes itself, on its own; works
  like ordinary RAM), m6c more on memory later in the course (his instruction).
- lid: his photo instead of the drawing; the lid's name and its "N16R8" ringed.
