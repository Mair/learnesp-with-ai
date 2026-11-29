"""
lab only: real screenshots of `idf.py menuconfig` (esp-idf-kconfig's Textual menuconfig, the module
`idf.py menuconfig` runs), taken headless with Textual's test pilot, so the video's recreation of the
menu is drawn from the real screen text. Nothing is saved to sdkconfig (a copy is used).

  python shoot.py <build dir> <sdkconfig> <out dir> <script>

<script> is a list of steps separated by ';': a key name (down, up, enter, escape, s, question_mark,
or text to type with 'type:<text>'), or 'shot:<name>' to save <out dir>/<name>.svg and .txt.
Run with the ESP-IDF v6.1 Python (the activate script's environment).
"""
import asyncio
import json
import os
import shutil
import sys

build, sdkconfig, out, script = sys.argv[1:5]
env = json.load(open(os.path.join(build, 'config.env')))
for k, v in env.items():
    os.environ[k] = v
os.makedirs(out, exist_ok=True)
work = os.path.join(out, 'sdkconfig.work')
shutil.copy(sdkconfig, work)
os.environ['KCONFIG_CONFIG'] = work
os.environ.setdefault('IDF_INIT_VERSION', '6.1.0')
os.environ.setdefault('IDF_MINIMAL_BUILD', 'n')

from esp_kconfiglib.core import Kconfig  # noqa: E402
from esp_menuconfig.app import MenuConfigApp  # noqa: E402
from esp_menuconfig.model import MenuConfigState  # noqa: E402

os.chdir(build)
kconf = Kconfig(os.path.join(env['IDF_PATH'], 'Kconfig'), suppress_traceback=True)
state = MenuConfigState(kconf=kconf, conf_filename=work, minconf_filename=os.path.join(out, 'sdkconfig.defaults.work'), conf_changed=False)
changed, msg = state.load_config()
print(msg)
kconf.warn = False


async def main():
    app = MenuConfigApp(state)
    async with app.run_test(size=(int(os.environ.get('COLS', 110)), int(os.environ.get('ROWS', 34)))) as pilot:
        await pilot.pause()
        for step in [s.strip() for s in script.split(';') if s.strip()]:
            if step.startswith('shot:'):
                name = step[5:]
                await pilot.pause()
                app.save_screenshot(filename=f'{name}.svg', path=out)
                # plain text of the screen, for FACTS.md and the recreation
                with open(os.path.join(out, f'{name}.txt'), 'w') as f:
                    f.write(_svg_text(os.path.join(out, f'{name}.svg')))
                print('shot', name)
            elif step.startswith('type:'):
                for ch in step[5:]:
                    await pilot.press(ch)
            elif step.startswith('go:'):
                # move the highlight to the entry whose prompt is <text>
                want = step[3:]
                idx = next(i for i, n in enumerate(app.state.shown) if n.prompt and n.prompt[0] == want)
                # a submenu's list starts with a "<-- Back" row
                idx += 0 if app.state.cur_menu is app.state.kconf.top_node else 1
                await pilot.press('home')
                for _ in range(idx):
                    await pilot.press('down')
            elif step.startswith('wait:'):
                await pilot.pause(float(step[5:]))
            else:
                await pilot.press(step)
            await pilot.pause()


def _svg_text(path):
    """the screen's rows of text, from the SVG Textual writes (one <text> per run, grouped by y)"""
    import html
    import re

    rows = {}
    for m in re.finditer(r'<text class="[^"]*" x="([\d.]+)" y="([\d.]+)"[^>]*>(.*?)</text>', open(path).read()):
        x, y, t = float(m.group(1)), float(m.group(2)), html.unescape(m.group(3))
        rows.setdefault(y, []).append((x, t))
    out = []
    for y in sorted(rows):
        line = ''
        for x, t in sorted(rows[y]):
            col = int(round(x / 12.2))
            line = line.ljust(col) + t
        out.append(line.rstrip())
    return '\n'.join(out) + '\n'


asyncio.run(main())
