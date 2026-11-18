/* Shared survey data + storage. Plain script (no modules) so the pages
   also work when opened straight from disk (file://).
   Every prototype asks the same questions, so the answers are comparable. */
(function () {
  const A = '../assets/';

  /* The topic map as it stands today (AGENTS.md "Course order").
     The survey shows it as a list to react to, never as a promise. */
  const modules = [
    { id: 'basic-gpio', n: 1, title: 'Basic GPIO', blurb: 'Switch an LED, read a button.',
      topics: ['outputs', 'inputs', 'pull-ups'], img: A + 'thumb/gpio-blink.jpg', clip: A + 'clips/gpio-blink.mp4', accent: 'pink' },
    { id: 'core-skills', n: 2, title: 'Core skills', blurb: 'The everyday tools of ESP-IDF and the C you need for them.',
      topics: ['logging', 'esp_err_t', 'pointers & structs', 'callbacks', 'components', 'menuconfig'], img: A + 'art/core-skills.svg', accent: 'cyan' },
    { id: 'freertos', n: 3, title: 'FreeRTOS essentials', blurb: 'Run several jobs at once, and let them talk.',
      topics: ['tasks', 'stacks & watchdog', 'queues', 'mutexes', 'semaphores'], img: A + 'thumb/freertos-scheduler.jpg', clip: A + 'clips/scheduler.mp4', accent: 'cyan' },
    { id: 'advanced-gpio', n: 4, title: 'Advanced GPIO', blurb: 'Dim, beep, react, measure, glow.',
      topics: ['PWM', 'interrupts', 'ADC', 'DAC', 'touch', 'addressable LED'], img: A + 'thumb/pwm-saw.jpg', clip: A + 'clips/pwm-saw.mp4', accent: 'amber' },
    { id: 'debugging', n: 5, title: 'Debugging & memory', blurb: 'Read a crash, find the bug, see where the memory went.',
      topics: ['reading a crash', 'USB JTAG', 'QEMU', 'heap', 'stack', 'PSRAM', 'partitions'], img: A + 'art/debugging.svg', accent: 'red' },
    { id: 'storage', n: 6, title: 'Storage', blurb: 'Keep settings and files through a reset.',
      topics: ['NVS', 'file systems', 'FAT', 'SD card'], img: A + 'art/storage.svg', accent: 'cyan' },
    { id: 'buses', n: 7, title: 'Buses', blurb: 'Talk to sensors, displays and audio chips.',
      topics: ['UART', 'I2C', 'SPI', 'LVGL display', 'I2S audio'], img: A + 'art/buses.svg', accent: 'magenta' },
    { id: 'adv-freertos', n: 8, title: 'Advanced FreeRTOS', blurb: 'Timing, priorities and both cores.',
      topics: ['priorities', 'delay-until', 'two cores', 'notifications', 'event groups', 'timers'], img: A + 'art/adv-freertos.svg', accent: 'cyan' },
    { id: 'connectivity', n: 9, title: 'Wi-Fi & the internet', blurb: 'Get online, serve a page, update over the air.',
      topics: ['Wi-Fi', 'provisioning', 'HTTP', 'WebSockets', 'MQTT', 'ESP-NOW', 'OTA'], img: A + 'art/connectivity.svg', accent: 'magenta' },
    { id: 'ble', n: 10, title: 'Bluetooth LE', blurb: 'Talk to phones and other devices nearby.',
      topics: ['beacons', 'GAP', 'GATT server', 'GATT client'], img: A + 'art/ble.svg', accent: 'cyan' },
    { id: 'low-power', n: 11, title: 'Low power', blurb: 'Run for months on a battery.',
      topics: ['light sleep', 'deep sleep', 'wake sources', 'measuring current'], img: A + 'art/low-power.svg', accent: 'green' },
    { id: 'shipping', n: 12, title: 'Shipping', blurb: 'From a project on your desk to a product.',
      topics: ['security', 'unit tests', 'versioning', 'capstone project'], img: A + 'art/shipping.svg', accent: 'amber' },
  ];

  const experience = [
    { id: 'new', label: 'Brand new', hint: 'Never programmed a microcontroller', glyph: '○' },
    { id: 'hobby', label: 'Tinkerer', hint: 'Arduino, MicroPython or similar', glyph: '◐' },
    { id: 'idf', label: 'Some ESP-IDF', hint: "I've built a project or two", glyph: '◕' },
    { id: 'pro', label: 'Professional', hint: 'Embedded is (part of) my job', glyph: '●' },
  ];

  const boards = ['ESP32', 'ESP32-S2', 'ESP32-S3', 'ESP32-C3', 'ESP32-C6', 'ESP32-H2', 'ESP32-P4', 'Not sure which', 'No board yet'];

  const extras = ['Circuit design with AI', 'Designing your own board', 'Matter', 'Thread / Zigbee', 'Camera', 'Motor control', 'USB device', 'Ethernet', 'LoRa', 'Audio & voice', 'Machine learning'];

  const lengths = [
    { id: 'short', label: 'Under 5 min', bar: 1 },
    { id: 'mid', label: '5 – 10 min', bar: 2 },
    { id: 'long', label: '10 – 20 min', bar: 3.4 },
    { id: 'any', label: "Length doesn't matter", bar: 0 },
  ];

  const formats = [
    { id: 'theory', short: 'explainers', title: 'Animated explainers', blurb: 'Each call and argument drawn out, with what the pin does.', img: A + 'thumb/pwm-saw.jpg', clip: A + 'clips/pwm-saw.mp4' },
    { id: 'build', short: 'build-along', title: 'Build along in VS Code', blurb: 'An AI agent writes a demo app from a prompt; we build, flash and run it.', img: A + 'thumb/vscode-code.jpg' },
    { id: 'bench', short: 'bench', title: 'On the bench', blurb: 'The real board on camera, doing the thing.', img: A + 'art/bench.svg' },
  ];

  const KEY = 'learnesp32-survey';

  /* Where answers go: the site's PocketBase (site/pb_migrations, collection survey_responses).
     Opened straight from disk (file://) there is no server, so answers stay in this browser. */
  const endpoint = location.protocol.startsWith('http') ? '/api/collections/survey_responses/records' : null;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }
  function save(answers) {
    localStorage.setItem(KEY, JSON.stringify(answers));
  }
  /* Saves the answers in this browser, sends them to PocketBase, then shows the thank-you page.
     `website` is the hidden honeypot field (people never see it; bots fill it in). */
  async function submit(answers, variant) {
    const payload = { ...answers, variant, submittedAt: new Date().toISOString() };
    save(payload);
    if (endpoint) {
      const note = document.getElementById('sendNote');
      const honey = document.querySelector('input[name="website"]');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ answers: payload, variant, email: (answers.email || '').trim(), website: honey ? honey.value : '' }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch (err) {
        if (note) note.textContent = 'Sorry, that didn’t send. Your answers are kept in this browser: try again in a minute.';
        return;
      }
    }
    location.href = 'thanks.html';
  }

  /* Backdrop markup shared by every page. */
  function backdrop() {
    const b = document.createElement('div');
    b.className = 'backdrop';
    b.setAttribute('aria-hidden', 'true');
    b.innerHTML = '<div class="sun"></div><div class="floor"></div><div class="horizon"></div><div class="scrim"></div><div class="noise"></div>';
    document.body.prepend(b);
    const s = document.createElement('div');
    s.className = 'scanlines';
    s.setAttribute('aria-hidden', 'true');
    document.body.append(s);
  }

  /* Scroll reveals. */
  function reveals() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }

  const colour = { cyan: '#00e5ff', magenta: '#ff2bd1', amber: '#ffb02e', pink: '#ff6ec7', green: '#7dffb0', red: '#ff5470' };

  window.SURVEY = { modules, experience, boards, extras, lengths, formats, load, save, submit, backdrop, reveals, colour, endpoint };
})();
