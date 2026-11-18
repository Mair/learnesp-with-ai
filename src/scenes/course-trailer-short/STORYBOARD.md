# Course trailer, short cut: storyboard v1

- Slug `course-trailer-short`, composition `CourseTrailerShort`, output
  `out/promo/course-trailer-short.mp4`, **59.8 s**, 1920×1080, captions burned in. For social
  feeds; the full trailer (`course-trailer`, 2:23) stays for the survey, YouTube and the site.
- Same scenes as the full trailer (`../course-trailer/Scenes.tsx`, given this video's cue tables
  through `<TrailerTimeline>`), same voice and soundtrack. Facts: `../course-trailer/FACTS.md`.
- Left out: the "magnet on the flap" cut-away, "written by AI", ESP-IDF, the look, the three
  parts, the plan of modules.
- Lines with the full trailer's exact wording (q1, k1, k2, g1, g3, y1, y6, c1) reuse its clips.
  A shorter opening ("Say you want your letterbox…") came out as "litter box", so q1 is the
  full trailer's.

| Time | Scene | VO | Visual |
|---|---|---|---|
| 0:00 | Problem | q1 "Let's say you have a letterbox, and you want an LED to light up, or your phone to get a notification, when a letter comes in." · s2 "All you need is a reed switch, which closes near a magnet, and an ESP32." | the letterbox front view, a letter posted, the LED and the phone notification; the reed switch closing as the magnet slides in; the ESP32 module wired to the switch and an LED |
| 0:14 | Hook | k1 "Describe that in plain words… and an AI agent will write the program for you, in seconds." · k2 "And it works." | prompt → agent → `main.c`; the flap opens, the LED lights, ✓ works |
| 0:21 | Goal | g1 "But the agent only knows what you asked for, not what you're aiming for." · g2s "Out by the gate, on a battery, this program is flat in days." · g3 "To last for months, the chip has to sleep until the flap opens. That's a whole different program." | what the agent knows vs your goal; by the gate, the loop drains the battery (✗ flat in days); the sleep cycle (✓ lasts months) |
| 0:37 | Why | y1 "Hi, my name is Mair Swartz." · y2s "I'm the creator of Learn ESP32, which has taught thousands." · y4s "Now I've made a new course: Learn ESP32 with AI." · y6 "And it shows you how the ESP32 works, so you can tell the agent your goal, and check what it builds." | name + the original course card; **Learn ESP32 with AI**; your goal → the AI agent → ✓ you check it |
| 0:55 | Come build | c1 "Come and build with me." | **Learn ESP32 with AI**, Mair Swartz |
