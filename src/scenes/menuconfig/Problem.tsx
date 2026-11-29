/**
 * 1 · THE PROBLEM — a friend's board has its LED on GPIO 4 and the button on GPIO 19.
 *   want   your board (2 / 18) and your friend's (4 / 19); the program now logs its pins first
 *   first  the obvious first try: your friend edits the two #defines in main.c (code mutation)
 *   run    it works on their board (lab p1, presses simulated) ✓
 *   next   your next version brings 2 and 18 back: their LED stays dark ✗ (your version's line, lab p0)
 *   ?      how can each board choose its own pins without touching main.c?
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT } from '../../theme/palette';
import { after, Board, CodeLines, fadeUp, FileCard, GREEN, mono, Monitor, RED, Split, Verdict } from './parts';
import { APP_P0, APP_P1, FPS, MAIN_FRIEND, MAIN_LINE, MAIN_YOURS, PROBLEM as P, sceneDur } from './timeline';

export const Problem: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const theirs = t >= P.change && t < P.again;
  const code = theirs ? MAIN_FRIEND : MAIN_YOURS;
  const L = MAIN_LINE;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('problem') * FPS)}
      kicker="menuconfig"
      accent="amber"
      codeLabel={theirs ? 'main/main.c · your friend’s copy' : 'main/main.c · from the components video'}
      code={
        <CodeLines
          lines={code}
          t={t}
          size={19}
          foldColor={(i) => (code[i].includes('btn_cfg') ? C.amber : C.cyan)}
          marks={[
            { line: L.log + 1, at: P.logs, label: 'new: logs the pins', color: GREEN },
            ...(theirs ? [{ line: L.led, at: P.change, label: 'their edit' }, { line: L.button, at: P.change, label: 'their edit' }] : []),
            ...(t >= P.again ? [{ line: L.led, at: P.again, label: 'your next version', color: RED }, { line: L.button, at: P.again, label: '2 and 18 again', color: RED }] : []),
          ]}
          strong={theirs ? ['GPIO_NUM_4', 'GPIO_NUM_19'] : []}
        />
      }
      views={[
        { at: P.views.want, component: WantView, label: "let's say you want…", accent: C.amber },
        { at: P.views.first, component: FirstView, label: 'the first try · edit main.c', accent: C.amber },
        { at: P.views.run, component: RunView, label: 'the first try · on their board', accent: GREEN, right: () => 'recorded in QEMU' },
        { at: P.views.next, component: NextView, label: 'your next version', accent: RED },
        { at: P.views.question, component: QuestionView, label: 'the question', accent: C.amber },
      ]}
      captions={P.captions}
    />
  );
};

const WantView: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    <Board x={20} y={20} title="your board" led="GPIO 2" button="GPIO 18" lit={0} />
    <Board x={470} y={20} title="your friend’s board" led={t >= P.four ? 'GPIO 4' : '…'} button={t >= P.nineteen ? 'GPIO 19' : '…'} lit={0} p={after(t, P.friend)} pinGlow={after(t, P.four)} />
    <div style={{ position: 'absolute', left: 20, top: 360, width: 860, ...fadeUp(after(t, P.logs)) }}>
      <div style={{ fontSize: 26, color: C.ink, marginBottom: 12 }}>
        new: the first line of <span style={mono(26, C.cyan)}>app_main</span> logs the pins
      </div>
      <Monitor t={t} lines={[{ at: P.first, text: APP_P0[2] }]} size={22} minLines={1} label="monitor · your board · recorded in QEMU (ESP32 emulator)" />
    </div>
  </div>
);

const FirstView: React.FC<{ t: number }> = ({ t }) => {
  const ch = after(t, P.change);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ fontSize: 26, color: C.ink, ...fadeUp(after(t, P.open)) }}>your friend opens main.c and changes two lines:</div>
      <div style={{ marginTop: 26, display: 'grid', gap: 18 }}>
        <FileCard name="main/main.c · your friend’s copy" p={after(t, P.open)} accent={C.amber}>
          <CodeLines lines={ch > 0.5 ? MAIN_FRIEND.slice(7, 9) : MAIN_YOURS.slice(7, 9)} t={t} size={30} strong={['GPIO_NUM_4', 'GPIO_NUM_19']} />
        </FileCard>
      </div>
      <Board x={240} y={280} title="your friend’s board" led="GPIO 4" button="GPIO 19" lit={0} p={after(t, P.numbers)} />
    </div>
  );
};

const RunView: React.FC<{ t: number }> = ({ t }) => {
  const t0 = P.line;
  const pressAt = P.pressAt;
  const lines = APP_P1.map((text, i) => ({ text, at: i < 3 ? t0 + i * 0.12 : pressAt(i - 3) }));
  // the LED follows the log: on, off, a blink, on
  const on = t >= pressAt(3) ? 1 : t >= pressAt(2) && t < pressAt(2) + 0.2 ? 1 : t >= pressAt(0) && t < pressAt(1) ? 1 : 0;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Monitor t={t} lines={lines} size={21} minLines={7} label="monitor · your friend’s board · recorded in QEMU · presses simulated" />
      <Board x={20} y={330} title="your friend’s board" led="GPIO 4" button="GPIO 19" lit={on} />
      <div style={{ position: 'absolute', left: 470, top: 420, width: 420 }}>
        <Verdict ok p={after(t, P.works)} size={26}>
          it works on their board
        </Verdict>
      </div>
    </div>
  );
};

const NextView: React.FC<{ t: number }> = ({ t }) => {
  const fly = after(t, P.next, 0.8);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 20, top: 10, width: 860 }}>
        <Verdict ok={false} p={after(t, P.your)} size={24}>
          they had to change your code
        </Verdict>
      </div>
      <div style={{ position: 'absolute', left: 20 + (1 - fly) * 500, top: 110, width: 520, opacity: fly }}>
        <FileCard name="main/main.c · your next version" accent={C.cyan}>
          <CodeLines lines={MAIN_YOURS.slice(7, 9)} t={t} size={26} red={t >= P.again ? [0, 1] : []} />
        </FileCard>
      </div>
      <Board x={20} y={260} title="your friend’s board" led="GPIO 4" button="GPIO 19" lit={0} />
      <div style={{ position: 'absolute', left: 430, top: 300, width: 470, ...fadeUp(after(t, P.again)) }}>
        <Monitor t={t} lines={[{ at: P.again + 0.2, text: APP_P0[2] }]} size={17} minLines={1} label="their board now · recorded in QEMU" />
      </div>
      <div style={{ position: 'absolute', left: 430, top: 440, width: 470 }}>
        <Verdict ok={false} p={after(t, P.dark)} size={24}>
          their LED stays dark
        </Verdict>
      </div>
      <div style={{ position: 'absolute', left: 430, top: 540, width: 470, fontSize: 22, color: C.muted, ...fadeUp(after(t, P.edit)) }}>
        … until they make the same edit again
      </div>
    </div>
  );
};

const QuestionView: React.FC<{ t: number }> = ({ t }) => {
  const q = after(t, P.views.question, 0.5);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
      <div style={{ textAlign: 'center', ...fadeUp(q, 14) }}>
        <div style={{ ...mono(130, C.amber, { fontWeight: 800 }) }}>?</div>
        <div style={{ fontSize: 34, color: C.ink, fontFamily: FONT.sans, fontWeight: 600, width: 760 }}>how can each board choose its own pins, without anyone touching main.c?</div>
      </div>
    </div>
  );
};
