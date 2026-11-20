/**
 * C syntax colouring for code on screen (STYLE.md "Code on screen": every line of code a
 * video writes out is coloured with this, so all videos read the same).
 *
 *   {highlightC('    gpio_set_level(LED, 1);')}
 *   {highlightC('        vTaskDelay(pdMS_TO_TICKS(500));', { strong: ['pdMS_TO_TICKS(500)'] })}
 *
 * The colours keep clear of the meaning colours (STYLE.md "Colour carries meaning"): amber is
 * only ever "your value" (the `strong` tokens), green and red only right and wrong. Pin numbers
 * (`GPIO_NUM_n`) are pink, like every pin in the course.
 */
import React from 'react';
import { C, hexA } from '../theme/palette';

export const SYNTAX = {
  keyword: '#c792ea', // void, int, while, return … and #include / #define
  fn: C.cyan, // a function name: gpio_set_level, app_main
  constant: '#82aaff', // ESP-IDF names in capitals: GPIO_MODE_OUTPUT, pdMS_TO_TICKS
  pin: C.pink, // GPIO_NUM_2
  number: '#e2b6ff',
  string: '#d9c8a9', // "driver/gpio.h"
  comment: C.muted,
  text: C.ink, // your own names, punctuation
} as const;

const KEYWORDS = new Set(
  'void int char float double long short unsigned signed const static volatile struct enum union typedef extern while for do if else switch case default break continue return sizeof true false bool size_t uint8_t uint16_t uint32_t uint64_t int8_t int16_t int32_t int64_t esp_err_t TaskHandle_t QueueHandle_t SemaphoreHandle_t TickType_t BaseType_t UBaseType_t'.split(' '),
);

type Tok = { s: string; color: string; italic?: boolean };

/** split one line of C into coloured tokens */
export function tokenizeC(line: string): Tok[] {
  const out: Tok[] = [];
  const re = /(\/\/.*$|\/\*.*?(\*\/|$))|("(?:[^"\\]|\\.)*"?|<[\w./]+\.h>)|(#\s*\w+)|(\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?[uUlLfF]*\b)|([A-Za-z_]\w*)(\s*\()?|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    const [all, comment, , str, pre, num, ident, call, ws] = m;
    if (comment) out.push({ s: all, color: SYNTAX.comment, italic: true });
    else if (str) out.push({ s: all, color: SYNTAX.string });
    else if (pre) out.push({ s: all, color: SYNTAX.keyword });
    else if (num) out.push({ s: all, color: SYNTAX.number });
    else if (ident) {
      const color = /^GPIO_NUM_\d+$/.test(ident)
        ? SYNTAX.pin
        : KEYWORDS.has(ident)
          ? SYNTAX.keyword
          : /^[A-Z][A-Z0-9_]*$/.test(ident) || /^pd[A-Z]/.test(ident) || /^port[A-Z]/.test(ident)
            ? SYNTAX.constant
            : call
              ? SYNTAX.fn
              : SYNTAX.text;
      out.push({ s: ident, color });
      if (call) out.push({ s: call, color: SYNTAX.text });
    } else if (ws) out.push({ s: all, color: SYNTAX.text });
    else out.push({ s: all, color: SYNTAX.text });
  }
  return out;
}

const Strong: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: C.amber, fontWeight: 700, background: hexA(C.amber, 0.14), borderRadius: 4 }}>{children}</span>
);

/**
 * One line of C as coloured spans (render inside a `white-space: pre` mono element).
 * `strong`: the values the scene is about, drawn in amber every time they appear.
 * `color`: draw the whole line in one colour instead (e.g. RED for a wrong line).
 */
export function highlightC(line: string, opts: { strong?: string[]; color?: string } = {}): React.ReactNode {
  if (opts.color) return <span style={{ color: opts.color }}>{line}</span>;
  const strong = (opts.strong ?? []).filter((s) => s && line.includes(s));
  if (strong.length) {
    // cut the line at the first strong token and colour each side
    const s = strong.sort((a, b) => line.indexOf(a) - line.indexOf(b))[0];
    const i = line.indexOf(s);
    return (
      <>
        {highlightC(line.slice(0, i))}
        <Strong>{s}</Strong>
        {highlightC(line.slice(i + s.length), opts)}
      </>
    );
  }
  return (
    <>
      {tokenizeC(line).map((t, k) => (
        <span key={k} style={{ color: t.color, fontStyle: t.italic ? 'italic' : undefined }}>
          {t.s}
        </span>
      ))}
    </>
  );
}
