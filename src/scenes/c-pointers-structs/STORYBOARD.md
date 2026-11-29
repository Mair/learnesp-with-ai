# C primer: pointers and structs — storyboard v1 (as built)

> **Built 29 Nov 2026** on the MacBook, alongside the logging video (another agent): voiced in
> `chatterbox:mair`, rendered to `out/2-core-skills/2-c-pointers-structs.mp4`. The tables below are
> the script as built (`text`; the clone reads `say` where given) and what each view shows; scene
> times are from the generated block in `timeline.ts`.

> Re-voiced after the first plan (per-clip and render transcripts): a7 ("a call where in memory"
> was heard "the call we're in memory" → "where to find something in memory"), s1 ("you told three
> calls" heard "you're told" → "The button, for example, took three calls to set up"), s4
> (possessive "ESP-IDF's" dropped → "In ESP-IDF, the struct …"), s8 (a "call" added after
> gpio_set_direction), g1 ("io_conf, not a copy" heard "IO config" twice → "io_conf. It doesn't get
> a copy."), g2 (the clone merged "error check checks" → "its result goes to ESP_ERROR_CHECK"), g4
> (possessive → "setup calls in ESP-IDF"), o1 ("asked" heard "ask" → "used esp_chip_info to ask"),
> r2 (a final "cores" heard "cause"; then "Inside it" heard "Inside a chip"; then one take repeated
> "and a greater than sign" → "Inside log_chip, … an arrow, which you type as a minus sign and a
> greater-than sign. chip arrow cores reads the field called cores."), r4 ("in GPIO config" heard
> "dpioconfig" → "the same as it did for gpio_config"), t1 ("logging" heard "locking" → "which you
> met in the logging video"), n4 ("never set" heard "never said" → "that you forget to set"), x1
> ("gives" heard "cues" → "gives you"), c4 (a 0.6 s stall after "The" → "And the number on each box").

- Slug `c-pointers-structs`, composition `CPointersStructs`, `NUMBER = 2`, `SECTION = '2-core-skills'`,
  output `out/2-core-skills/2-c-pointers-structs.mp4`, stems `out/2-core-skills/2-c-pointers-structs-stems/`.
- Module 2 (Core skills), video 2, after `logging` (video 1: `ESP_LOGI`, the `TAG` line, `esp_err_t`,
  `ESP_ERROR_CHECK`). Next up: "C primer: callbacks".
- **Delivers the intro's map card** (core-skills-intro m5): "a struct keeps a group of settings
  together, under one name, and a pointer tells a call where in memory to find them" — s3 says the
  first half word for word, a7 the second ("it tells a call where in memory to find something"),
  and the memory picture (cyan boxes, a white pointer arrow) is the intro's.
- **The problem arc** (`SCRIPT.md`): the want on the Basic GPIO bench (the GPIO input press counter,
  with the counting moved into a function of its own) → the obvious first try, run for real in QEMU
  (lab v1: `presses: 0` three times) with ✓ (it runs on every press) / ✗ (the count never moves) →
  why (a photocopy; memory as numbered boxes; the copy) → the answer on the same code and the same
  presses (lab v2: 1, 2, 3) → "That's a pointer." Then ESP-IDF's use of it: a struct of settings
  passed by its address (`gpio_config(&io_conf)`, which replaces the button's three Basic GPIO calls,
  no interrupts), a call that fills in a struct (`esp_chip_info(&info)`, from the code Pi wrote in
  installing Pi), `->` and `const` in a function of your own, `const char *TAG`, and the NULL trap
  (three lines: what happens, what the chip does with the real panic line, "you will meet this
  one" + the fix), with the build error for a pointer never set.
- **Real-world examples, each with a picture before the code:** a photocopy of a notebook page (a
  call gets copies) and the slip with the notebook's whereabouts (an address); a parcel label (a
  struct: a named box per answer, filled in by name).
- **Words defined on first use, each with a picture:** function and argument (re-said, captions),
  byte, address, variable, int (re-said: a whole number; new: four boxes), pointer, `&`, `*`, struct,
  field, header (`driver/gpio.h`, "the file you include to use it"), `const`, char, text (a row of
  characters ending in a zero), NULL, Guru Meditation Error ("the chip's name for a crash"),
  LoadProhibited. One word per idea: **box** (one byte of memory), **address**, **field**, **pointer**.
- Every log line, address, size and build error on screen is from a run of `lab/` (FACTS.md "Lab").
  QEMU has no button: the counting runs use three scripted presses, labelled `presses simulated`.
  The memory views are labelled `addresses from a QEMU run`; the chip-info values `values from a
  QEMU run` (revision 0 is QEMU's: "a board has its own").
- Not on screen (teach driving, not the engine): driver source, registers, the register dump of
  the panic (labelled `register dump left out`), how `gpio_config` does its job.
- Nothing about later modules; "reading a crash" is not named or promised.

| # | Scene | Job |
|---|---|---|
| 1 | problem | the want; the first try (`count_press(int count)`), run: 0, 0, 0 |
| 2 | copy | why: a photocopy; RAM as numbered boxes (byte, address, variable); the copy, cleared away |
| 3 | pointer | the answer: where it is; `&presses`; `int *count`; `*count = *count + 1`; run: 1, 2, 3 |
| 4 | struct | three settings; a parcel label → struct, field; `gpio_config_t`; filled in by name; the pin mask; left out = zero; the `.mode` trap |
| 5 | config | `gpio_config(&io_conf)`: the address, three calls in one, `const`, 4 bytes vs 24 |
| 6 | chipinfo | `esp_chip_info(&info)`: one return vs a filled struct; four fields; `info.cores`; forget the `&` → build error |
| 7 | arrow | `log_chip(const esp_chip_info_t *chip)`; `chip->cores`; `const` → build error |
| 8 | text | `const char *TAG`: "button" in seven boxes; TAG points at the b; ESP_LOGI prints to the zero |
| 9 | nulltrap | NULL → Guru Meditation Error (LoadProhibited) → restart; the fix; never set → build error |
| 10 | payoff | "That's pointers and structs." → Next up: C primer: callbacks |

## 1 · problem (kicker `C primer · pointers and structs`) · 0:00.0–0:45.8 · Split (code left, views right)
| VO | Visual |
|---|---|
| p1 "Let's say you want the board to count button presses, like in the GPIO input video. This time, though, you want the counting in a function of its own, so that app_main stays short." <br>*say:* "Let's say you want the board to count button presses, like in the G P I O input video. This time, though, you want the counting in a function of its own, so that app main stays short." | the code panel opens on the GPIO input counter (`presses++` inline, `ESP_LOGI` line, the TAG line on top); right: a button pressed three times, the count goes 0→3; on "function" a card `count_press()` · a function of its own; on "short" `app_main()` · stays short ✓ |
| p2 "The obvious first try is a function called count_press. It takes the count as its argument, and adds one to it." <br>*say:* "The obvious first try is a function called count press. It takes the count as its argument, and adds one to it." | five lines fade in above `app_main`: `void count_press(int count) { count = count + 1; }`; marks `← a function of its own` (on "first") and `← adds one` (on "adds") |
| p3 "Then, in app_main, every time the button's level drops from one to zero, you call count_press with presses, and log the count." <br>*say:* "Then, in app main, every time the button's level drops from one to zero, you call count press with presses, and log the count." | `presses++;` becomes `count_press(presses);` on "call" (mark `← call it`), the log line marked on "log" |
| p4 "Let's run it, and press the button three times." | view: the run — a button, the monitor (`recorded in QEMU · presses simulated`); three presses after "three", each lighting the call line and adding a real line `I (2684) button: presses: 0` · `3684` · `4684` |
| p5 "count_press runs on every press, but the log says zero, every time. The count in app_main never moves." <br>*say:* "Count press runs on every press. But the log says zero, every time. The count in app main never moves." | ✓ `count_press runs on every press: 3×` on "runs"; ✗ `the log says presses: 0, every time` on "zero"; `the count in app_main never moves` on "never" |
| p6 "So why doesn't the change reach app_main?" <br>*say:* "So why doesn't the change reach app main?" | a big amber `?` + `why doesn't the change reach app_main?` |

## 2 · copy (kicker `Why it stays zero · a call gets copies`) · 0:45.8–1:44.7 · Split
| VO | Visual |
|---|---|
| c1 "Think of a page in your notebook. If you give a friend a photocopy of it, whatever they write goes on the copy, and your page stays the same." | view: a notebook page `presses: 0` (your page); on "photocopy" a copy flies to a friend; on "write" the friend's copy reads ~~0~~ 1; on "same" your page glows, `still 0` |
| c2 "A function call works the same way. The function gets a copy of each argument, never the variable itself." | labels: `your page = presses, in app_main` (on "call"), `the copy = count, in count_press` (on "copy"), `a function gets a copy of each argument · never the variable itself` (on "never") |
| c3 "To see where the copy goes, picture the chip's RAM, the workbench from the chips and boards video, as a long row of numbered boxes." | view: `RAM: the chip's working memory, a long row of numbered boxes` (on "RAM"); 11 boxes appear left to right on "boxes", each with its address above (real, from lab v9: `0x3ffb480d` … `0x3ffb4817`) |
| c4 "Each box holds one byte, a small number from zero to two hundred and fifty-five. And the number on each box is its address." | on "byte" `1 box = 1 byte · a number 0 … 255` and the definition `byte = what one box holds`; on "address" the addresses brighten, `the box's number = its address` |
| c5 "A variable is a name for a few of those boxes. presses is an int, a whole number, and an int takes four boxes." <br>*say:* "A variable is a name for a few of those boxes. Presses is an int, a whole number. And an int takes four boxes." | on "variable" four boxes become `presses` holding `0` (amber), `variable = a name for a few boxes`; on "four" `an int: 4 boxes` |
| c6 "When app_main calls count_press, the function gets four new boxes of its own, called count, with a copy of the zero inside." <br>*say:* "When app main calls count press, the function gets four new boxes of its own, called count, with a copy of the zero inside." | view: the call — `presses` on the top row; on "boxes" four new boxes below, `count_press's own boxes`, `count`; on "copy" a `0` flies down into `count` (`a copy of the 0`); the code's call line is live |
| c7 "It adds one to its copy. Then the function ends, its boxes are cleared away, and presses still holds zero." | on "adds" `count` becomes 1 (`← count = count + 1`, the body line live); on "cleared" the boxes fade, `the function ended · its boxes are cleared away`; on "still" `presses` glows, `✗ still 0` |

## 3 · pointer (kicker `The answer · pass the address`) · 1:44.7–2:45.9 · Split, code mutation
| VO | Visual |
|---|---|
| a1 "So instead of the value, you tell the function where presses lives. Back to the notebook: you tell your friend where it is, and they write on your own page." | view: the notebook again; on "where" a slip `my notebook: on the desk` flies to the friend, who walks to your notebook (on the second "tell") and writes 1 on your page: `✓ your own page`; `not a copy of the page: where it is` |
| a2 "In C, an ampersand in front of a variable gives you its address. So ampersand presses means the address of presses." | code: the call becomes `count_press(&presses);` on "ampersand" (mark `← &`); view: `&presses` big at the top; on "address" `= 0x3ffb4810` and a short arrow down to presses' first box, whose address lights; `& = in front of a variable: its address`, `&presses = "the address of presses"` on "means" |
| a3 "A variable that holds an address is called a pointer. In the function, int star count says that count is a pointer to an int." <br>*say:* "A variable that holds an address is called a pointer. In the function, int, star, count, says that count is a pointer to an int." | code: `void count_press(int *count)` on "star"; view: on "holds" count's four boxes hold `0x3ffb4810` (`(count_press's own boxes)`); on "pointer" a white arrow from count up to presses, `count → presses · it holds where presses lives`, `pointer = a variable that holds an address`; on "star" `int *count = count is a pointer to an int` |
| a4 "And in front of a pointer, the star means the box it points at. So star count equals star count plus one reads presses, adds one, and writes it back." <br>*say:* "And in front of a pointer, the star means the box it points at. So, star count equals star count plus one, reads presses, adds one, and writes it back." | code: the body becomes `*count = *count + 1;` on "box"; view: `*count = the box count points at`; on "reads" a dot runs along the arrow, `← reads 0`; `reads 0, adds 1`; on "writes" presses becomes 1 and glows, `← writes 1` |
| a5 "The changes are small: a star in the function, and an ampersand in the call. Let's run it again." | the three changed lines stay marked; view: the run — button, monitor |
| a6 "This time, the log counts one, two, three, because the function changed the real presses." | three presses, the real lines `I (2610) button: presses: 1` · `2` · `3` (lab v2); ✓ `1, 2, 3: the function changed the real presses` on "counts" |
| a7 "That's a pointer: it tells a call where to find something in memory." | **pointer** (hero gradient) on "pointer", `it tells a call where to find something in memory` on "memory" (the intro's map card said "where in memory to find them") |

## 4 · struct (kicker `Settings kept together · struct`) · 2:45.9–4:17.6 · Split, code mutation
| VO | Visual |
|---|---|
| s1 "Now, ESP-IDF calls often need a whole group of values. The button, for example, took three calls to set up: its pin, that it listens, and that it has a pull-up." <br>*say:* "Now, ESP-IDF calls often need a whole group of values. The button, for example, took three calls to set up: its pin, that it listens, and that it has a pull up." | code panel: `// GPIO input: three calls` + the three calls with `BUTTON`, `GPIO_MODE_INPUT`, `GPIO_PULLUP_ONLY` in amber; view: `a whole group of values, for one button`, three cards on their words: pin 18 · it listens: input · pull-up: on; `three calls, one setting each` |
| s2 "Think of a form, like a parcel label. It has a named box for each answer, a name, a street, a town, and you fill in each box by its name." | view: a parcel label; Name / Street / Town fill in on their words (`Sam Lee`, `4 Park Road`, `Bristol`); `a named box for each answer · filled in by its name` |
| s3 "C has the same thing, called a struct. A struct keeps a group of settings together, under one name, and each setting in it is called a field." | on "struct" a card `button settings` (pin 18 · mode input · pull-up on), its border closes on "together": `struct = settings kept together under one name`; on "field" the mode row lights, `field = one named setting in it` |
| s4 "In ESP-IDF, the struct for setting up pins is called gpio_config_t. Its header, gpio.h, the file you include to use it, lists its fields." <br>*say:* "In ESP-IDF, the struct for setting up pins is called G P I O config T. Its header, G P I O dot H, the file you include to use it, lists its fields." | view: the typedef from driver/gpio.h, syntax-coloured; `gpio_config_t` lit on "called" (`gpio_config_t = ESP-IDF's struct for setting up pins`); `driver/gpio.h = its header: the file you include to use it` on "header" |
| s4b "There are five: the pins, the mode, the pull-up, the pull-down, and the interrupt type, which this program doesn't use." <br>*say:* "There are five: the pins, the mode, the pull up, the pull down, and the interrupt type, which this program doesn't use." | `5 fields`; each field row lights on its word with plain words beside it: which pins · input or output · pull-up on or off · pull-down on or off · interrupt type · not used here (muted) |
| s5 "You fill it in like the form, by name. Each line is a dot, the field's name, an equals sign, and the value." | code: under the three calls (now dimmed) `// one struct, filled in by name` and `gpio_config_t io_conf = { .pin_bit_mask = 1ULL << BUTTON, .mode = GPIO_MODE_INPUT, .pull_up_en = GPIO_PULLUP_ENABLE, };` type in line by line; view: `.mode = GPIO_MODE_INPUT,` big, `.mode = a dot and the field's name` (on "dot"), `= an equals sign`, `GPIO_MODE_INPUT, = the value` (on "value") |
| s6 "The first value looks odd, but it just means pin eighteen. The field has one switch for each pin, and this turns on switch eighteen, and no other." | view: `.pin_bit_mask = 1ULL << BUTTON,` (amber in the code too), `= pin 18, and no other` on "means"; 40 pin switches (0–39) on "switch", switch 18 flips on and lights pink on "turns" |
| s7 "Any field you leave out is set to zero. Here, zero turns the pull-down off, and the interrupt off, which is just what the button needs." <br>*say:* "Any field you leave out is set to zero. Here, zero turns the pull down off, and the interrupt off, which is just what the button needs." | view: the struct as a table of five rows; `.pull_down_en  left out → 0  GPIO_PULLDOWN_DISABLE: off` on "pull", `.intr_type  left out → 0  GPIO_INTR_DISABLE: off` on "interrupt"; ✓ `zero = off: just what the button needs` on "needs" |
| s8 "But leave out the mode, and that's zero too. The pin is switched off, and reads zero, like the missing gpio_set_direction call in the GPIO input video." <br>*say:* "But leave out the mode, and that's zero too. The pin is switched off, and reads zero, like the missing G P I O set direction call, in the G P I O input video." | the code's `.mode` line goes red and struck through (`← left out?`); the table's mode row turns red, `left out → 0 · GPIO_MODE_DISABLE: switched off`; ✗ `the pin is switched off and reads 0` on "reads"; `like the missing gpio_set_direction in GPIO input` on "missing" |

## 5 · config (kicker `Passing a struct · gpio_config(&io_conf)`) · 4:17.6–5:08.3 · Explainer, one argument card
| VO | Visual |
|---|---|
| g1 "Then you hand the whole struct to gpio_config, with an ampersand in front. So gpio_config gets the address of io_conf. It doesn't get a copy." <br>*say:* "Then you hand the whole struct to G P I O config, with an ampersand in front. So G P I O config gets the address of I O conf. It doesn't get a copy." | Explainer: `ESP_ERROR_CHECK(gpio_config(&io_conf));` runs on "hand"; card ARGUMENT `&io_conf` · the address of your settings (on "ampersand"); view: `gpio_config` with an arrow into io_conf's 24 boxes (`.pin_bit_mask` 8, the other four 4 each), `gpio_config reads your settings where they are` on "gets", `✗ no copy is made` on "copy" |
| g2 "That one call does the job of the three calls from the GPIO input video, and its result goes to ESP_ERROR_CHECK, as before." <br>*say:* "That one call does the job of the three calls from the G P I O input video, and its result goes to E S P error check, as before." | view: the three calls (struck through) → the struct and its call (call line live); ✓ `one call does the job of three` on "job"; `it returns an esp_err_t → ESP_ERROR_CHECK checks it` on "checks" |
| g3 "Look at how gpio.h declares it. The argument is a pointer to a gpio_config_t, and the word const in front means gpio_config only reads your settings. It never changes them." <br>*say:* "Look at how G P I O dot H declares it. The argument is a pointer to a G P I O config T. And the word const in front means G P I O config only reads your settings. It never changes them." | view: `esp_err_t gpio_config(const gpio_config_t *pGPIOConfig);` on "declares"; `gpio_config_t *` lit, `= a pointer to a gpio_config_t` on "pointer"; `const` lit, `const = the call only reads it` on "const"; ✓ `io_conf is the same after the call` on "never" |
| g4 "And an address is small: on the ESP32, it's just four bytes, while io_conf is twenty-four. That's how setup calls in ESP-IDF take their settings: a struct, passed by its address." <br>*say:* "And an address is small: on the ESP32, it's just four bytes, while I O conf is twenty-four. That's how setup calls in ESP-IDF take their settings: a struct, passed by its address." | view: `an address` 4 amber boxes, `4 bytes` (on "four"); `io_conf` 24 boxes, `24 bytes` (on "while"); on "struct": `setup calls in ESP-IDF take their settings this way:` `ESP_ERROR_CHECK(gpio_config(&io_conf));` · `a struct, passed by its address` (sizes: lab v8) |

## 6 · chipinfo (kicker `A call that fills in a struct · esp_chip_info(&info)`) · 5:08.3–5:49.9 · Explainer, one argument card
| VO | Visual |
|---|---|
| o1 "A pointer also lets a call hand back more than one value. In the installing Pi video, the code Pi wrote used esp_chip_info to ask the chip about itself." <br>*say:* "A pointer also lets a call hand back more than one value. In the installing Pie video, the code Pie wrote used E S P chip info, to ask the chip about itself." | Explainer: `esp_chip_info(&info);`; view: `a call returns one value · esp_err_t → ESP_OK, or an error`; `give it an address, and it can fill in a whole struct` on "more"; on "video" the code Pi wrote in installing Pi: `esp_chip_info_t info;` `esp_chip_info(&info);` (live on "asked"), `asks the chip about itself` |
| o2 "You make an esp_chip_info_t called info, and pass its address. The call fills in all four fields: the model, the features, the revision, and the number of cores." <br>*say:* "You make an E S P chip info T called info, and pass its address. The call fills in all four fields: the model, the features, the revision, and the number of cores." | card ARGUMENT `&info` · where to write the answers (on "address"); view: the two lines, `info: made here, filled in by the call`; an arrow into a box `info · esp_chip_info_t` whose four fields fill in on their words (real QEMU values, lab v8): `.model 1 CHIP_ESP32` · `.features 0x32 Wi-Fi · Bluetooth` · `.revision 0 QEMU's; a board has its own` · `.cores 2 two cores` |
| o3 "Then you read one field with a dot: info dot cores. Run it, and the log says this chip has two cores." | view: the three lines with `info.cores` amber; on "dot" the cores row lights, `info.cores = the field cores of info`; on "Run" the monitor shows `I (1573) button: this chip has 2 cores` (lab v3) |
| o4 "Forget the ampersand, and the build stops with an error: incompatible type for argument one. The call wanted an address, and you gave it the whole struct." | view: `esp_chip_info(info);` in red; on "error" the real build error: `error: incompatible type for argument 1 of 'esp_chip_info'` / the line with the caret / `note: expected 'esp_chip_info_t *' but argument is of type 'esp_chip_info_t'` (lab v4); `the call wants an address · you gave it the whole struct` on "wanted"; the fix `esp_chip_info(&info);` in green |

## 7 · arrow (kicker `A field through a pointer · ->`) · 5:49.9–6:29.5 · Split
| VO | Visual |
|---|---|
| r1 "Now let's move that log line into a function of your own, called log_chip. It takes a pointer to the struct, so you call it with the address of info." <br>*say:* "Now let's move that log line into a function of your own, called log chip. It takes a pointer to the struct, so you call it with the address of info." | code: `void log_chip(const esp_chip_info_t *chip) { ESP_LOGI(TAG, "this chip has %d cores", chip->cores); }` and `// in app_main` `esp_chip_info_t info; esp_chip_info(&info); log_chip(&info);` (the call live on "address"); view: a `log_chip` box (`chip = &info`), info's struct box in app_main; an arrow from chip to info on "address"; `chip = a pointer to info` on "takes" |
| r2 "Inside log_chip, chip is a pointer, not the struct. So you reach a field with an arrow, which you type as a minus sign and a greater-than sign. chip arrow cores reads the field called cores." <br>*say:* "Inside log chip, chip is a pointer, not the struct. So you reach a field with an arrow, which you type as a minus sign and a greater-than sign. Chip arrow cores reads the field called cores." | view: `chip->cores` big on "reach"; three cards: `chip` a pointer, not the struct · `->` an arrow: a minus and a greater-than (on "minus") · `cores` the field (on "cores") |
| r3 "The arrow follows the pointer to the struct, and then takes the field." | view: the picture again; on "follows" a dot runs along the arrow from chip into info; on "field" the cores row lights: `chip->cores → follow the pointer → take .cores → 2` |
| r4 "And the const means the same as it did for gpio_config: log_chip only reads the chip info. If it tried to change a field, the build would stop with an error." <br>*say:* "And the const means the same as it did for G P I O config. Log chip only reads the chip info. If it tried to change a field, the build would stop with an error." | view: `void log_chip(const esp_chip_info_t *chip)` with `const` amber; `const = log_chip only reads the chip info` on "reads"; `chip->cores = 4;` in red on "change"; the real error `error: assignment of member 'cores' in read-only object` on "stop" (lab v7) |

## 8 · text (kicker `Text in C · const char *`) · 6:29.5–7:05.3 · Split
| VO | Visual |
|---|---|
| t1 "There's one more pointer in the program, at the very top: the TAG line, which you met in the logging video." <br>*say:* "There's one more pointer in the program, at the very top: the tag line, which you met in the logging video." | code: the fixed program, the TAG line live; view: `static const char *TAG = "button";` big, `const char *` amber on "TAG"; `from the logging video: the name on every log line · and a pointer` |
| t2 "Text in C is a row of characters, one per box, with a zero at the end to mark where it stops. So button takes seven boxes." <br>*say:* "Text in C is a row of characters, one per box, with a zero at the end to mark where it stops. So, button, takes seven boxes." | view: seven boxes appear on "row": b u t t o n 0, real addresses above (`0x3f4035e0` …, in flash, lab v9); `the end` under the zero on "zero"; `7 boxes` bracket on "seven" |
| t3 "A char holds one character. So TAG, a const char star, is a pointer to the first one, the b. The const means the text is only read." <br>*say:* "A char holds one character. So tag, a const char star, is a pointer to the first one, the B. The const means the text is only read." | `char = one character` on "holds"; on "first" four boxes `TAG` holding `0x3f4035e0`; an arrow from TAG to the b; `const = the text is only read` on the second "const" |
| t4 "When you hand TAG to ESP_LOGI, it follows the pointer, and prints characters until it reaches the zero." <br>*say:* "When you hand tag to E S P log I, it follows the pointer, and prints characters until it reaches the zero." | the log line goes live in the code; on "follows" the boxes light one by one, b → u → t → t → o → n, while `I (2610) button` prints letter by letter; at the zero the line completes: `I (2610) button: presses: 1` |

## 9 · nulltrap (kicker `The trap · a pointer to nothing`) · 7:05.3–7:51.5 · Split, code mutation
| VO | Visual |
|---|---|
| n1 "A pointer has to point at a real variable before you follow it. A pointer set to NULL, which is zero, points at nothing. It's how C says: no box yet." <br>*say:* "A pointer has to point at a real variable before you follow it. A pointer set to null, which is zero, points at nothing. It's how C says: no box yet." | code: `count_press` and `app_main` with `int *count = NULL;` (`NULL` amber, mark `← points at nothing`) and `count_press(count);`; view: `a pointer must point at a real variable` on "real"; count's boxes holding `0x00000000` on "NULL"; an arrow into a dashed red box `✗ nothing` on "nothing"; `NULL = zero: points at nothing`; `C's way of saying "no box yet"` on "yet" |
| n2 "Follow it anyway, and the chip stops. The monitor prints a Guru Meditation Error, which is the chip's name for a crash." | the call line is live on "Follow"; view: `the chip stops`; the monitor shows the real line `Guru Meditation Error: Core  0 panic'ed (LoadProhibited). Exception was unhandled.` (red) on "Guru"; `Guru Meditation Error = the chip's name for a crash` on "crash" |
| n2b "LoadProhibited says the program tried to read where there is nothing to read. Then the board restarts." <br>*say:* "Load prohibited says the program tried to read where there is nothing to read. Then the board restarts." | `LoadProhibited = a read from where there is nothing to read` on "Load"; `Rebooting...` and `then the board restarts` on "restarts" (lab v5; the register dump between them is left out, labelled) |
| n3 "You will meet this one. When you see that line, look for a pointer that points at nothing, and point it at a real variable first, like ampersand presses." | view: pill `you will meet this one` on "meet"; `see Guru Meditation Error → look for a pointer that points at nothing` on "look"; on the second "point" the code becomes `int presses = 0;` `count_press(&presses);` in green (mark `← a real variable`) and `count_press(&presses);` big in green |
| n4 "A pointer that you forget to set is just as wrong, but in a case like this one, the build catches it first: count is used uninitialized." <br>*say:* "A pointer that you forget to set is just as wrong. But in a case like this one, the build catches it first: count is used uninitialized." | view: `int *count;` (red) `count_press(count);`; `in a case like this, the build catches it first:`; the real error `error: 'count' is used uninitialized [-Werror=uninitialized]` / `note: 'count' was declared here` (lab v6) on "uninitialized" |

## 10 · payoff (kicker `(payoff)`) · 7:51.5–8:12.3 · payoff card
| VO | Visual |
|---|---|
| x1 "So: an ampersand gives you an address, a star follows it, a struct keeps settings together, and an arrow reaches a field through a pointer. That's pointers and structs." <br>*say:* "So, an ampersand gives you an address, a star follows it, a struct keeps settings together, and an arrow reaches a field through a pointer. That's pointers and structs." | the four parts land on their words: `& gives an address,` · `* follows it,` · `a struct keeps settings together,` · `-> reaches a field.`; **That's pointers and structs.** (hero gradient); recap rows: `&presses` → the address of presses · `*count = *count + 1;` → the box count points at · `gpio_config_t io_conf = { .mode = … };` → settings kept together, filled in by name · `chip->cores` → a field, through a pointer |
| x2 "Next up: C primer: callbacks." <br>*say:* "Next up: C primer, callbacks." | `Next up: C primer: callbacks` |
