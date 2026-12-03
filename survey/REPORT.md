# Survey report: 81 responses

Source: `81_survey_responses_records.json` · responses 2026-11-20 to 2026-11-30 · generated 2026-12-02 by `scripts/survey-report.py`.

## Key findings

- **Uses ESP-IDF + Professional = 58 of 81** (72%). This is an experienced audience; only 4 are new to ESP32.
- **ESP32-S3 is the main board** (53, 65%), ahead of the original ESP32 (46). C3/C6 trail at 26/22; P4 already at 15.
- **Most-wanted modules** (share of 'must have'): Connectivity (Wi-Fi) 77%, Low power 71%, Advanced GPIO 70%, Debugging 70%, Buses (I2C/SPI/UART) 70%.
- **Least demanded**: Basic GPIO 42% must / 16 skip, BLE 52% must / 3 skip, Shipping / production 57% must / 1 skip. Basic GPIO is the only module many want skipped; BLE and Shipping are wanted, just more often as 'nice'.
- **Extras**: Machine learning (38), Circuit design with AI (31), LoRa (30), Designing your own board (26). *Circuit design with AI* (31) and *Designing your own board* (26) together show strong hardware-design appetite: 38 respondents ticked at least one.
- **Formats**: all three wanted; Theory 4.46, Build 4.42, Bench 3.75 (mean of 1–5). Bench camera is the weakest but still above the midpoint.
- **Length**: 32 don't mind, 25 prefer medium, 12 long, 2 short.
- **9 respondents asked for a reply** (list at the end).

## Who answered

![](charts/01-experience.png)

| Experience | n | % |
|---|---:|---:|
| New to ESP32 | 4 | 5% |
| Hobbyist | 13 | 16% |
| Uses ESP-IDF | 38 | 47% |
| Professional | 20 | 25% |
| No answer | 6 | 7% |

![](charts/02-boards.png)

![](charts/09-timeline.png)

## Module ratings

![](charts/03-module-ratings.png)

| Module | Must | Nice | Skip | Answered | Must % |
|---|---:|---:|---:|---:|---:|
| Connectivity (Wi-Fi) | 55 | 14 | 2 | 71 | 77% |
| Low power | 50 | 19 | 1 | 70 | 71% |
| Advanced GPIO | 45 | 18 | 1 | 64 | 70% |
| Debugging | 48 | 18 | 3 | 69 | 70% |
| Buses (I2C/SPI/UART) | 48 | 20 | 1 | 69 | 70% |
| Core skills | 42 | 18 | 6 | 66 | 64% |
| Advanced FreeRTOS | 43 | 24 | 1 | 68 | 63% |
| FreeRTOS | 39 | 18 | 6 | 63 | 62% |
| Storage | 40 | 25 | 2 | 67 | 60% |
| Shipping / production | 39 | 29 | 1 | 69 | 57% |
| BLE | 37 | 31 | 3 | 71 | 52% |
| Basic GPIO | 25 | 18 | 16 | 59 | 42% |

![](charts/04-must-by-experience.png)

![](charts/05-top-pick.png)

Only 20 of 81 named a single top pick; the field is too thin to rank on its own.

## Extra topics

![](charts/06-extras.png)

| Extra | n | % |
|---|---:|---:|
| Machine learning | 38 | 47% |
| Circuit design with AI | 31 | 38% |
| LoRa | 30 | 37% |
| Designing your own board | 26 | 32% |
| Camera | 23 | 28% |
| Audio & voice | 21 | 26% |
| Motor control | 21 | 26% |
| USB device | 20 | 25% |
| Thread / Zigbee | 19 | 23% |
| Ethernet | 18 | 22% |
| Matter | 14 | 17% |

## Format and length

![](charts/07-formats.png)

![](charts/08-length.png)

## What people want to build (31 answers)

- *Professional*: i want to build a full scale iot gateway with fault tolerance, observability, ota roll outs,
- *Professional*: Iot data collector with anomalies detection and azure Iot hub integration
- *Hobbyist*: a proximity sensor for my car
- *Uses ESP-IDF*: FM-To-IP-Audio-Player
- *Uses ESP-IDF*: An air flow sensor installed inside my HVAC system to let me know when I should change the air filter.
- *Uses ESP-IDF*: I am kind of between projects at the moment. But I can tell you that a common theme for me has been something without access to mains power. So I usually end up with some sort of battery-only or solar+battery solution. So the low-power states are very interesting to me.
- *Professional*: Droids. The world needs more adorable pet robots!
- *Uses ESP-IDF*: smart traps for invasive pest insects that sends images via lora (wip meshtastic new device that is announced by seeed)
- *Uses ESP-IDF*: I prefer a very complete project from optimization to lifecycle considerations. OTA, storage, IO, comms, low power etc. Something really useful today, not just another one among many slop.
- *Uses ESP-IDF*: I want to build the following: 1. General purpose terminal with an ESP32-S3, a 4 inch screen and UART interface to my experiments. It could be a ready made module or an ESP32-S3 DevKit1 plus a 4 inch LCD with either SPI or parallel (565) interface 2. Add a USB keyboard to the terminal, such that it works as an old fashioned RS-232 serial terminal. 3. First experiment will be with LoRa devices in particular the E22-90022S operating at the 868 MHz band, since I am in Europe. It would be useful to me if the course would address the use of the USB interface on ESP32-S3 for HID devices and CDC devices.
- *Uses ESP-IDF*: To do list which sync with Google keep and has display to be mounted on the fridge. And one can cross off tasks and it must sync with phone app. So all can see that has a shared listed on their account
- *Uses ESP-IDF*: Last year I built a board that takes measurements from two sensors and wrote them to an emmc chip. The data was later WiFi'd off the board. The board was continuously connectable via BLE. With help from Claude I got it working and learned a little more about what each core in the processor was doing and how to share them. I keep meaning to go back to get a good mental model of how all the resources are shared and what the best practices are. If your course could do that I'd be very happy!
- *Uses ESP-IDF*: General basic operations building blocks to a larger system
- *Uses ESP-IDF*: // data acquisition and processing of a digitized analog signal and apply FIR/IIR filters using the FPU on the ESP32-S3.
- *Professional*: //open sorces Bee hive monitor have ML/AI and ultra low power
- *New to ESP32*: CO2/noise monitor Plant moisture sensor Sensor that can receive firmware upgrades OTA and also connected to a cloud service with event dashboard
- *Professional*: Hmi ashp controller . With ble wifi
- *Uses ESP-IDF*: A smartwatch optimized for battery life. Running on esp32c5, using some tft display with lvgl graphics library, controlled with four buttons, supporting BLE connection to phone, sharing notifications, audio control, measuring BPM and SPo2 with dedicated sensor (max3010x series)
- *Uses ESP-IDF*: Camera connected to esp32 with image recognition (to avoid obstacle for example)
- *New to ESP32*: Any cool idea
- *Uses ESP-IDF*: - motorcycle data logger: lean angle, speed, geolocation. Very ambitious to rea CAN bus information - car can bus reader/decoding
- *Hobbyist*: // 自分の部屋をカメラを見ながら歩き回るロボット
- *Uses ESP-IDF*: Build my own signal processing toolbox with an ESP-P4
- *Uses ESP-IDF*: I want to build the skills to build whatever I need :)
- *Hobbyist*: A device to manage my recirculating hot water supply
- *Hobbyist*: Nurse call bell for patients
- *Uses ESP-IDF*: I’d like a reasonable method of writing firmware without giving in totally to vibe coding. Frankly I’m not sure there is a great way. I’ve taken your previous courses and loved them, but it’s tough to know how we go back from ai slop. I think if anything though focusing on the fundamentals maybe, a reasonable clause.md file with good practices that gives a human a chance in hell of understanding what’s going on in case they needed to.
- *Uses ESP-IDF*: Engine vibration monitor
- *Uses ESP-IDF*: // We are working on autonomous robot navigating via cameras
- *Professional*: a drone
- *Hobbyist*: water level monitor

## Other topics written in (11 answers)

- Embedded AI and ML
- CAD / PCB / Case
- Working with a gyroscope
- I've decided that I'll never be to the point of having my own PCB designed and then printed ... but I do spend some time futzing with protoboards and perf boards trying to get a more-or-less permanent and clean look. That might be fun. I first got into the microcontrollers because I was fascinated by the Meshtastic project. Not the underlying 'prepper' theme but because of the distributed nature -- and the distance capabilities. And the connectivity ideas are interesting. I especially enjoy playing around with ESP-NOW. As I get older, I find I have less and less bandwidth to hold all these ideas in my head. If I need two boards to talk to each other I start with plain ESP-NOW. I prefer solutions to be stripped down to their essentials and as simple as possible. So anything with and 'middle man' (or extra intervening service) really makes me squirm.
- Google home integration
- FPU, DMA
- Image recognition & AI
- reading can bus data from motorcycle/car and decoding data
- Everything that is not software, that's the current limitation on working in hardware with AI for beginners
- Reading sensors such as a GPS, accelerometer, gyroscope etc. would be nice addition as well. I realize your course has it limits, but perhaps "Learn esp32 with AI - Part II" could contain the survey requests not included in Part I. Just a thought.
- Provisioning API over ble.

## Messages (27 answers)

- *Muhammad Jahanzeb* (Professional): explain full agentic workflow
- *anon* (Uses ESP-IDF): Focus on the setup of Environment first and give updates time to time if needed Don’t repeat every time the basics - focus on the project specific details (Sometimes annoying in your (IDF) trainings)
- *Thierry* (Uses ESP-IDF): Will this course be added to the other ESP32 courses ?
- *Rangel Alvarado* (Uses ESP-IDF): na
- *Carlos* (Uses ESP-IDF): I really enjoyed the Learn ESP32 course. What I'd like to see are improvements in the video edition and consistent quality (there were some outdated parts merged with updated ones but it felt a bit funky due to changes in recording quality).
- *Robert* (Uses ESP-IDF): I took the original course and learned SO much. Your teaching style, and the fact that you kept everything simple in straight ESP-IDF, really made a difference for me personally. I'll purchase this new course without hesitation.
- *Randy* (Professional): Hope you are well, Mair!
- *Rafael* (Professional): Not
- *Balint* (Uses ESP-IDF): Hi, I liked the basic esp course much. It propelled my knowledge a great deal. I am currently working on a complex product for which the course was indespensable. The LVGL was watered down for me as I was already familiar with the GL. I hope the AI course will be at least as professional and useful as the basic course is. Go embedded, go efficiency!
- *John* (Uses ESP-IDF): What Artificial Intelligence (AI) tools would you use? An AI assistant or a AI coding agent perhaps?
- *Jorgen* (Uses ESP-IDF): When will the course be ready? Will I get a mail?
- *Alan* (Uses ESP-IDF): This is a great idea!
- *anon* (Uses ESP-IDF): Will we need a subscription to Claude ?
- *anon* (Uses ESP-IDF): Your original ESP32 course was great. I still use it sometimes to re-read thing I need for aproject. If this code reaches the same level, I will use it as a tool to refresh some topics.
- *Thomas* (Uses ESP-IDF): // advanced features like FPU, DMA, large memory and on-device WLAN/BT are very exciting and distinguish the ESP series largely from the competitors. So maybe that’s great for AI, since the datasheet of the S3 is around 1800 pages…
- *anon* (Professional): I really liked your learnesp32 course, but I do not need AI to help me write code. Have you had a look at https://esp-zerocode.ai/ ? Good luck.
- *anon* (Uses ESP-IDF): I personally like Zephyr os. Esp idf is not bad, but it is 1) vendor specific and 2) Zephyr os has device tree, so the hardware is described in some files and the C code doesn't care about it. Switching to another platform requires as little as adjusting the devicetree.
- *António* (New to ESP32): Lets do it
- *Aarón* (Uses ESP-IDF): If possible a chapter from dev kit environment to production creating one’s own PCB and including modules into PCB. So from idea - prototype - final product.
- *Matt Botherway* (Professional): Hi Mair, Long time.... :) Upgrading to AI integration is an awesome idea. I'm fairly sure since installing Claude plugin that I haven't actually written ANY code in probably close to 12 months now! And Claude just keeps getting better and better! also we've just sent our X10DR off for FCC testing. Very exciting and nerve wrecking at the same time.
- *Sergio* (Uses ESP-IDF): Not really an answer, but love the enthusiasm you put into this, I'd be glad to help or have a chat :)
- *Amit* (Professional): I am looking for more and more edge AI capabilities with ESP32 family. This can be a potential future of the ESP Chips. With P4 and S31 many other AI at edge possibilities opens up. What do you think ?
- *Aasief* (Hobbyist): Please use the latest esp32 board.
- *Darryl* (Uses ESP-IDF): I'm also interested in developing in Rust
- *Garry* (Uses ESP-IDF): I personally think the course is an essential and excellent idea. I also think that everything you listed in your survey is essential to the majority of esp learners as it pertains to AI assisted development.
- *Kevin* (Uses ESP-IDF): I think the best ways to setup a project would be good. Keeping everything under source control. Personally I think keeping in mind some people such as myself who have bought/ watched all of your content in the past would be good - I.e. it’d be nice to have some continuity with setup of idf with the current version, talk about deprecations and any upgrades from previous lessons. For example I used the WiFi code from your previous tutorials as a starting point for quite a few projects, talking about any library changes that might impact this could be good. In general I found your opinions and guidance on patterns for various common use cases very useful. Things to skip, eg which ble library? I think an interesting challenge could be ble keyboard with reasonable battery life.
- *test* (Professional): test

## Asked for a reply (9)

| Name | Email | Experience | Message |
|---|---|---|---|
| Thierry | t.l899@yahoo.fr | Uses ESP-IDF | Will this course be added to the other ESP32 courses ? |
| Balint | balintradocz@gmail.com | Uses ESP-IDF | Hi, I liked the basic esp course much. It propelled my knowledge a great deal. I am currently working on a complex produ |
| John | john.paul.howard@hotmail.co.uk | Uses ESP-IDF | What Artificial Intelligence (AI) tools would you use? An AI assistant or a AI coding agent perhaps? |
| Jorgen | jorgen@123sandberg.eu | Uses ESP-IDF | When will the course be ready? Will I get a mail? |
| António | a.jorgeonline@gmail.com | New to ESP32 | Lets do it |
| Collins | scngomane@webmail.co.za | Professional |  |
| Sergio | sergio@uniqo.social | Uses ESP-IDF | Not really an answer, but love the enthusiasm you put into this, I'd be glad to help or have a chat :) |
| Amit | amitgohel51@gmail.com | Professional | I am looking for more and more edge AI capabilities with ESP32 family. This can be a potential future of the ESP Chips.  |
| test | mair.swartz@live.com | Professional | test |
