# chips-and-boards: facts

**ESP-IDF tag read: `v6.0.2`** (local checkout `~/.espressif/v6.0.2/esp-idf`); esptool **v5.3.1**
(the one in that ESP-IDF's environment). Datasheets read 27 Nov 2026: **ESP32-S3 Series Datasheet
v2.2**, **ESP32-S3-WROOM-1 & WROOM-1U Datasheet v1.8**, **ESP32 Series Datasheet v5.3**, the HTML
datasheets on documentation.espressif.com for ESP32-S2, ESP8684 (ESP32-C2), C3, C5, C6, C61, H2, P4.
The board: the ESP32-S3 board from first-project / install-pi (ESP32-S3 QFN56 rev v0.1, embedded
8 MB PSRAM, 16 MB flash, CH343 USB-to-serial on `/dev/ttyACM0`).

Teach driving: the video says what each part of a name means and what the learner gets; no
registers, no SPI modes on screen beyond what the tables print.

## The want: a board listing's part number

| Fact | Source |
|---|---|
| `ESP32-S3-WROOM-1-N16R8` is a real part: 16 MB (Quad SPI) flash, 8 MB (Octal SPI) PSRAM, –40 ~ 65 °C | WROOM-1 datasheet v1.8, Table 1-1 "ESP32-S3-WROOM-1 Series Comparison" |
| "to fully specify an Espressif component, you must also define its memory size"; a part number = SoC + module + memory (flash and PSRAM) | developer.espressif.com/blog/2025/03/espressif-part-numbers-explained ("Part number") |

## Chip, module, board

| Fact | Source |
|---|---|
| **SoC** (system on a chip) "is a chip containing integrated circuits, usually in a small package (QFN)" | part-numbers blog, top |
| ESP32-S3 = one chip with a dual-core processor, a low-power coprocessor, Wi-Fi and Bluetooth LE basebands, RF module and "numerous peripherals" | S3 datasheet v2.2, Product Overview |
| **Module** = "an SoC along with passive components typically required by the SoC, such as a crystal oscillator for timekeeping, antenna impedance matching network, antenna"; modules "can incorporate extra memory chips (both flash and PSRAM)" and "are certified" | part-numbers blog |
| WROOM-1 contents: ESP32-S3 / S3R2 / S3R8 / S3R16V chip, 40 MHz crystal, QSPI flash, RF matching, PCB antenna (WROOM-1) or antenna connector (WROOM-1U) | WROOM-1 datasheet, Figure 2-1/2-2 block diagrams; 1.1 "Integrated Components on Module", "Antenna Options" |
| The module's PSRAM is inside the chip's package ("The modules use PSRAM integrated in the chip's package"); its flash is a separate chip on the module | WROOM-1 datasheet, Table 1-1 note 4; Figure 2-1 |
| So an N16R8 module = an **ESP32-S3R8** chip (8 MB PSRAM in its package) + a 16 MB flash chip | Figure 2-1 lists ESP32-S3R8 as the chip in R8 modules; S3 datasheet Table 1-1 ESP32-S3R8 = 8 MB Octal SPI PSRAM |
| **Development board** = a module plus what you need to use it from a computer: a USB connector, a USB-to-serial chip (this board: a CH343, USB ID 1a86), power regulation, BOOT and RESET buttons, pin headers | `/dev/serial/by-id/usb-1a86_USB_Single_Serial_…`; WROOM-1 datasheet 4.1 (GPIO0 = boot mode, the BOOT button), 3.2 (EN = reset/enable) |

**The course author's board** (his photo, 27 Nov 2026, `public/chips-and-boards/board.jpg`, a crop of
`PXL_20261127_054308001.MP.jpg`): a purple third-party ESP32-S3 board with an ESP32-S3-WROOM-1
whose lid reads "N16R8", and **two USB-C connectors**: one through a CH343 USB-to-serial chip
(`/dev/serial/by-id/usb-1a86_USB_Single_Serial_…`, the one the course uses), one wired straight to
the ESP32-S3's own USB pins (bypassing the CH343, the author's words). The drawn board now has both.

| Fact | Source |
|---|---|
| Boards wire USB one of two ways: through a USB-to-serial chip, or straight to the chip's own USB | the author (review 27 Nov 2026); his board has both |
| The ESP32-S3 has USB built in: "Full-speed USB OTG" and a "USB Serial/JTAG controller"; IO19 = USB_D-, IO20 = USB_D+ | S3 datasheet Features "Connectivity interfaces"; WROOM-1 datasheet Table 3-1 |
| The original ESP32 has no USB (its peripheral list: SDIO, UART, I2C, I2S, TWAI, ETH, RMT, PWM, …, no USB) → its boards always use a USB-to-serial chip | ESP32 datasheet v5.3 functional block diagram |
| Either connector can flash an S3: download mode "supports … USB-Serial-JTAG Download Boot … UART Download Boot" | WROOM-1 datasheet 4.1, Table 4-3 note 2 |
| Either one shows the monitor: a new S3 project prints to UART0 and, by default, also to the USB Serial/JTAG port (`ESP_CONSOLE_SECONDARY` default `ESP_CONSOLE_SECONDARY_USB_SERIAL_JTAG`) | v6.0.2 `components/esp_stdio/Kconfig:35-38` |
| The lid of his module shows the memory code "N16R8" (photo) → VO "on mine, so is the memory code" (not claimed for every module) | the photo |

## The family

ESP-IDF v6.0.2 `idf.py --list-targets`: **esp32, esp32s2, esp32c3, esp32s3, esp32c2, esp32c6,
esp32h2, esp32p4, esp32c5, esp32c61** (ten); `--preview` adds esp32h21, esp32h4. (S31 and E22 are
on espressif.com but not ESP-IDF v6.0.2 targets: not shown.)

| Fact | Source |
|---|---|
| Letters: "C – Cost-optimized RISC-V cores with extensive connectivity options"; "S – High-performance feature-rich SoCs"; "H – BLE and 802.15.4 connectivity SoCs without Wi-Fi radio"; "P – High-performance Microcontrollers without wireless connectivity typically used for HMI (such as display, camera)" | part-numbers blog, "SoC series" |
| ESP32: "the first Wi-Fi/BLE combo" from Espressif; dual-core Xtensa LX6, 240 MHz; Wi-Fi + Bluetooth (Classic) + Bluetooth LE | blog; espressif.com/en/products/socs ("Dual-core 32-bit Xtensa® 240 MHz"); ESP32 datasheet Product Overview |
| ESP32-S2: single-core Xtensa LX7, 240 MHz, Wi-Fi (no Bluetooth) | socs page; S2 datasheet Product Overview ("SoC with 2.4 GHz Wi-Fi") |
| ESP32-S3: dual-core Xtensa LX7, 240 MHz; Wi-Fi + Bluetooth 5 (LE) | socs page; S3 datasheet cover |
| ESP32-C2: single-core RISC-V, 120 MHz; Wi-Fi + Bluetooth LE (sold as ESP8684) | socs page ("ESP32-C2 · Single-core 32-bit RISC-V® 120 MHz", chips ESP8684…); ESP8684 datasheet Product Overview |
| ESP32-C3: single-core RISC-V, 160 MHz; Wi-Fi + Bluetooth LE | socs page; C3 datasheet Product Overview |
| ESP32-C5: single-core RISC-V, 240 MHz; "2.4 and 5 GHz dual-band Wi-Fi 6, Bluetooth LE 5, Zigbee 3.0 and Thread 1.4" | socs page; C5 datasheet Product Overview |
| ESP32-C6: single-core RISC-V, 160 MHz; "Wi-Fi 6 in 2.4 GHz band, Bluetooth 5, Zigbee 3.0 and Thread 1.3" | socs page; C6 datasheet Product Overview |
| ESP32-C61: single-core RISC-V, 160 MHz; "2.4 GHz Wi-Fi 6 and Bluetooth LE" | socs page; C61 datasheet Product Overview |
| ESP32-H2: single-core RISC-V, 96 MHz; "Bluetooth® Low Energy + IEEE 802.15.4", no Wi-Fi | socs page; H2 datasheet block diagram title |
| ESP32-P4: dual-core RISC-V, 400 MHz; no radio; "powerful image and voice processing" (camera, display, H264, JPEG blocks) | socs page; P4 datasheet Product Overview |
| Thread and Zigbee run over IEEE 802.15.4 (C5/C6/H2 say "802.15.4 baseband/MAC" next to "Zigbee 3.0 and Thread") → VO "smart-home radios called Thread and Zigbee" | C5/C6 datasheet Product Overview |

## The three memories

The analogy: **workbench = RAM** (small, at hand, cleared at power-off), **bookshelf = flash**
(holds everything, kept), **side table = PSRAM** (bigger, a step away, cleared too). "Desk" was
first: the voice's "desk" was heard as "disk" (Whisper, m2/m6), so it's a workbench.
Blocks on screen: memory scene ■ = 512 KB (RAM 1, flash 32, PSRAM 16); decode and project
scenes ■ = 1 MB (labelled).

| Fact | Source |
|---|---|
| "RAM: Internal random-access memory, volatile. It's the primary memory of the chip" | part-numbers blog, "Memory options" |
| "Flash: Internal or external memory, non-volatile. It's the memory where the second stage bootloader, the code, and the data is stored" | blog |
| "PSRAM: Internal or external memory, volatile … an auxiliary memory to the internal RAM … useful for applications that require graphics or handling resource-intensive tasks" | blog |
| **PSRAM = pseudo-static RAM**: "dynamic RAM with built-in refresh and address-control circuitry to make it behave similarly to static RAM (SRAM). It combines the high density of DRAM with the ease of use of true SRAM" → VO "made from a cheaper kind of memory that has to keep refreshing itself, but it does that on its own, so to your program, it works just like ordinary RAM" | part-numbers blog ("PSRAM stands for pseudo-static RAM"); en.wikipedia.org/wiki/Dynamic_random-access_memory#Pseudostatic_RAM |
| "We'll look at RAM, PSRAM and the rest of the memory in much more detail later in the course": the author's instruction (27 Nov 2026), an exception he asked for to the no-promises rule; the course order has module 5 "Debugging and memory" (heap, stack, PSRAM) | AGENTS.md course order |
| PSRAM is slower than the internal SRAM: SRAM runs at "up to 240 MHz" with the CPU; external RAM goes through a cache over SPI (S3: up to 120 MHz in 8-line mode) → VO "bigger, but slower" (no numbers on screen) | S3 datasheet 4.1.2.1 "512 KB on-chip SRAM … up to 240 MHz"; 4.1.2.2/4.1.2.3 (external RAM via cache); WROOM-1 5.2.1.5 (SPI0/1 max 120 MHz) |
| ESP32-S3: **512 KB SRAM**, 384 KB ROM, 16 KB SRAM in RTC, on every S3 part | S3 datasheet Features "CPU and Memory"; espressif.com S3 documentation page RAM (KB) = 512 on every row |
| "ROM and internal RAM are not present in the part number since their size is fixed for the whole series" | blog |
| ROM holds the first-stage bootloader (not shown: nothing the learner types) | blog |
| Flash keeps your program with the power off; "flashing" = writing the program into it (first-project: the lightning icon) | blog (non-volatile); first-project FACTS |
| 16 MB ÷ 512 KB = 16 384 KB ÷ 512 KB = **32** → "the flash holds 32 times as much as the RAM" | arithmetic (1 MB = 1024 KB, the convention esptool uses: "16384k") |

## Reading the part number

| Fact | Source |
|---|---|
| "N : flash memory with standard temperature range (-40/+85 ºC)"; "H : flash memory with high temperature range (-40/+105 ºC)"; "R : PSRAM"; "These conventions are applicable to both SoCs … and modules (e.g. ESP32-S3-WROOM-1-N16R8)" | part-numbers blog, "Memory options" |
| The number after N/H = flash in MB; after R = PSRAM in MB (N4 = 4 MB flash; N8R2 = 8 MB flash + 2 MB PSRAM; N16R8 = 16 MB + 8 MB) | WROOM-1 datasheet Table 1-1 rows |
| Module types: "WROOM: A larger module that can include additional memory"; "MINI: A compact form factor … only with smaller flash memory sizes" | blog "module nomenclature" |
| "-U" suffix = external antenna connector (WROOM-1U); without it, a PCB antenna | blog "Antenna options"; WROOM-1 datasheet 1.1 |
| "-1" in WROOM-1 = the module's version ("Version: N/S – First release" for ESP32-S3-WROOM-1-N16R8; earlier families used letters: WROOM-32D → 32E) | blog "Silicon versions", "Examples" |
| WROOM-1 variants: N4, N8, N16, H4 (105 °C), N4R2, N8R2, N16R2, N4R8, N8R8, N16R8, N16R16VA | WROOM-1 datasheet Table 1-1 |
| Chip names (S3): **F** = flash in the chip's package, **H/N** = flash temperature, number = MB; **R** = PSRAM in the package, number = MB; **H** after R = PSRAM high temperature; **V** = 1.8 V. Parts: ESP32-S3, S3FN8, S3RH2, S3R8, S3R16V, S3FH4R2 | S3 datasheet v2.2, 1.1 Nomenclature (Figure 1-1), Table 1-1 |
| Original ESP32 names follow a different pattern: ESP32-**D0WD-V3** = D dual core, 0 no in-package flash, WD Wi-Fi + Bluetooth dual mode, V3 chip revision v3 | ESP32 datasheet v5.3, Figure 1-1 ESP32 Series Nomenclature |
| **Trap:** on modules with Octal SPI PSRAM (R8, R16V) "pins IO35, IO36, and IO37 are connected to the Octal SPI PSRAM and are not available for other uses" | WROOM-1 datasheet, Table 3-1 note b |
| The pins drawn beside them as free: IO4, IO5, IO6, IO7 (module pins 4–7: RTC_GPIO, GPIO, TOUCH, ADC1) and IO38 (pin 31: GPIO38, FSPIWP) — no strapping or JTAG role (IO0/45/46/3 strap, IO39–42 are JTAG by default: not drawn) | WROOM-1 datasheet Table 3-1, Table 4-1 |
| R8 and R16V modules: –40 ~ 65 °C (not on screen; in FACTS only) | WROOM-1 datasheet 1.2 |

## Where the datasheets are (browser take; recheck on the take)

| Fact | Source |
|---|---|
| espressif.com → Hardware → SoCs: a table per series with **RAM (KB), Flash (MB), PSRAM (MB)** columns and a Datasheet icon per part (ESP32-S3: 512 / N/A / N/A; S3R8: 512 / N/A / 8; S3FN8: 512 / 8 / N/A; S3FH4R2: 512 / 4 / 2) | https://www.espressif.com/en/products/socs/esp32-s3/documentation (screenshot 27 Nov 2026) |
| Tabs SoCs · Modules · DevKits on the same page | same |
| The Datasheet icon opens the HTML datasheet on documentation.espressif.com (e.g. `documentation.espressif.com/esp32-s3_datasheet_en.html`, "ESP32-S3 Datasheet v2.2"), with a PDF button | same; screenshot of the datasheet page |
| Section 1 of every chip datasheet: "Series Comparison" → 1.1 Nomenclature, 1.2 Comparison (ESP32, S2, C2, C3, C5, C6, C61, H2, P4, S3) | HTML datasheet tables of contents |
| Module datasheet section 1.2 "Series Comparison", Table 1-1 lists each variant's flash and PSRAM | WROOM-1 datasheet v1.8 |
| "To check which versions are available for a specific module or SoC, you can consult the Series Comparison section of a respective module datasheet" | blog |

## Which one do you have

Lab: `lab/logs/esptool-flash-id.log` (27 Nov 2026, the course author's board, no port given:
esptool found 33 serial ports and picked `/dev/ttyACM0`):

```
Chip type:          ESP32-S3 (QFN56) (revision v0.1)
Features:           Wi-Fi, BT 5 (LE), Dual Core + LP Core, 240MHz, Embedded PSRAM 8MB (AP_3v3)
Crystal frequency:  40MHz
…
Detected flash size: 16MB
```

| Fact | Source |
|---|---|
| `esptool flash-id` prints the chip type, its features (incl. embedded PSRAM size) and the detected flash size | lab log above |
| 16 MB flash + embedded 8 MB PSRAM = what an N16R8 module carries | lab log; WROOM-1 Table 1-1 |
| esptool v5 commands use dashes (`flash-id`, `chip-id`) | esptool v5.3.1 run above |
| **On screen the command is `python -m esptool flash-id`.** In the learner's ESP-IDF v6.1 terminal (the take's sandbox, esptool v5.6.0) `esptool` is a shell function that runs the old `esptool.py` wrapper, which first prints "Warning: DEPRECATED: 'esptool.py' wrapper is deprecated. Please use 'esptool' or 'python -m esptool' instead."; `python -m esptool` prints the same answer with no warning | take dev run 27 Nov 2026 (`type -a esptool` in the ESP-IDF terminal); take.json `cmd` |
| The take's answer (ESP-IDF v6.1, esptool v5.6.0): "Connected to ESP32-S3 on /dev/ttyACM0", "Chip type: ESP32-S3 (QFN56) (revision v0.1)", "Features: Wi-Fi, BT 5 (LE), Dual Core + LP Core, 240MHz, Embedded PSRAM 8MB (AP_3v3)", "Detected flash size: 16MB" | take.json events `chip`, `features`, `flash`; frames |
| "esptool is the program that flashes your board": the ESP-IDF build system's flash target runs esptool (`components/esptool_py`), which the extension's Flash button calls through `idf.py flash` | v6.0.2 `components/esptool_py/project_include.cmake` (`ESPTOOLPY` … `write-flash`) |
| The ESP-IDF terminal: status-bar item "Open ESP-IDF Terminal" (terminal icon); it prints the environment it sets up and "You are now using IDF version 6.1.0." | take events `term-btn`, `term-open` |
| A new project is set up for **2 MB** of flash (`ESPTOOLPY_FLASHSIZE` default `ESPTOOLPY_FLASHSIZE_2MB`) and **doesn't use PSRAM** (`SPIRAM` default `n`), whatever the board has | v6.0.2 `components/esptool_py/Kconfig.projbuild:112-114`; `components/esp_psram/esp32s3/Kconfig.spiram:1-3` |
| install-pi's monitor showed it: "W (228) spi_flash: Detected size(16384k) larger than the size in the binary image header(2048k). Using the size in the binary image header." | install-pi FACTS (`mon-out`) |

## Next

Course order (`AGENTS.md`): Setup 5 = chips and boards → module 1 "Basic GPIO", whose first video is
its intro (`basic-gpio-intro`). VO: "Next up is Basic GPIO."
