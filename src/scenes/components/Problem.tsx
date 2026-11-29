/**
 * 1 · THE PROBLEM — the button code from the callbacks video, in a place of its own.
 *   want   main.c holds two blocks; the button code slides out into a box of its own; one piece,
 *          carried to the next project
 *   try    cut it into main/button_helper.c (the tree grows a file); main.c is 24 lines shorter
 *   build  real errors (lab h0, h0b): implicit declaration · undefined reference; ✓ / ✗; "?"
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, hexA } from '../../theme/palette';
import { after, CodeLines, Def, fadeUp, FileCard, GREEN, mono, RED, RW, Split, Term, Tree, Verdict } from './parts';
import { BTN_CODE, BTN_LINES, ERR_IMPLICIT, ERR_UNDEF, FPS, MAIN_CB, MAIN_TRY, PROBLEM as P, sceneDur } from './timeline';

export const Problem: React.FC = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const cutDone = t >= P.paste;
  const code = cutDone ? MAIN_TRY : MAIN_CB;
  const callLine = code.findIndex((l) => l.includes('watch_button(BUTTON'));
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('problem') * FPS)}
      kicker="Components and the registry"
      accent="amber"
      codeLabel="main/main.c · from the callbacks video"
      code={
        <CodeLines
          lines={code}
          t={t}
          size={20}
          foldColor={(i) => (code[i].includes('watch_button') ? C.amber : C.cyan)}
          dim={!cutDone && t >= P.cut ? [10] : []}
          marks={[
            ...(!cutDone ? [{ line: 10, at: P.cut, label: `cut: ${BTN_LINES} lines` }] : []),
            ...(cutDone ? [{ line: callLine, at: P.stops, label: 'unknown here', color: RED }] : []),
          ]}
        />
      }
      views={[
        { at: P.want, component: WantView, label: "let's say you want…", accent: C.amber },
        { at: P.tryIn, component: TryView, label: 'the first try · cut and paste', accent: C.amber },
        { at: P.build, component: BuildView, label: 'the first try · build', accent: RED, right: () => 'ESP-IDF v6.1 · lab' },
      ]}
      captions={P.captions}
    />
  );
};

/** a code block drawn as a box of lines */
const Block: React.FC<{ x: number; y: number; w: number; h: number; color: string; title: string; sub?: string; p?: number; glow?: boolean }> = ({ x, y, w, h, color, title, sub, p = 1, glow }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      opacity: p,
      borderRadius: 14,
      border: `2px solid ${color}`,
      background: hexA(color, 0.1),
      boxShadow: glow ? `0 0 30px ${hexA(color, 0.5)}` : undefined,
      display: 'grid',
      alignContent: 'center',
      justifyItems: 'center',
      gap: 4,
    }}
  >
    <div style={mono(24, color, { fontWeight: 700 })}>{title}</div>
    {sub && <div style={{ fontSize: 20, color: C.muted }}>{sub}</div>}
  </div>
);

const WantView: React.FC<{ t: number }> = ({ t }) => {
  const out = after(t, P.own, 0.8);
  const only = after(t, P.yours);
  const piece = after(t, P.piece);
  const next = after(t, P.next, 0.6);
  const fly = after(t, P.next + 0.5, 0.9);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* main.c */}
      <div style={{ position: 'absolute', left: 20, top: 30, width: 380, height: 420, borderRadius: 18, border: `2px solid ${hexA(C.muted, 0.6)}`, background: 'rgba(8,4,26,.6)' }} />
      <div style={{ position: 'absolute', left: 40, top: 44, ...mono(24, C.ink, { fontWeight: 700 }) }}>main.c</div>
      <Block x={50 + out * 430} y={100 + out * 0} w={320} h={130} color={C.amber} title="the button code" sub="watch_button()" glow={out > 0.9} />
      <Block x={50} y={260} w={320} h={150} color={C.cyan} title="your code" sub="toggle() · blink() · app_main()" />
      <div style={{ position: 'absolute', left: 490, top: 266, width: 360, ...fadeUp(out) }}>
        <div style={{ fontSize: 24, color: C.amber, fontWeight: 700 }}>a place of its own</div>
      </div>
      <div style={{ position: 'absolute', left: 40, top: 470, ...fadeUp(only) }}>
        <Verdict ok p={only} size={24}>
          main.c holds only your code
        </Verdict>
      </div>
      {/* one piece → the next project */}
      <div style={{ position: 'absolute', left: 470, top: 80, width: 360, height: 170, borderRadius: 18, border: `2px dashed ${hexA(C.amber, 0.9 * piece)}`, opacity: piece }} />
      <div style={{ position: 'absolute', left: 480, top: 40, ...fadeUp(piece), ...mono(20, C.amber) }}>one piece</div>
      <div style={{ position: 'absolute', left: 470, top: 560, width: 400, height: 150, borderRadius: 18, border: `2px solid ${hexA(C.muted, 0.6)}`, background: 'rgba(8,4,26,.6)', ...fadeUp(next) }}>
        <div style={{ position: 'absolute', left: 16, top: 10, ...mono(22, C.ink, { fontWeight: 700 }) }}>your next project</div>
      </div>
      {next > 0 && <Block x={480 + 0 * fly} y={100 + fly * 500} w={300 - fly * 40} h={130 - fly * 40} color={C.amber} title="the button code" p={fly > 0 ? 1 : 0} />}
    </div>
  );
};

const TryView: React.FC<{ t: number }> = ({ t }) => {
  const shorter = after(t, P.shorter);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', left: 10, top: 10, width: 420 }}>
        <Tree
          t={t}
          size={24}
          rows={[
            { d: 0, name: 'button_project', dir: true },
            { d: 1, name: 'main', dir: true },
            { d: 2, name: 'CMakeLists.txt' },
            { d: 2, name: 'main.c', lit: P.cut, note: `−${BTN_LINES} lines`, noteAt: P.shorter },
            { d: 2, name: 'button_helper.c', at: P.paste, lit: P.newFile, color: C.amber, note: 'new', noteAt: P.newFile },
            { d: 1, name: 'CMakeLists.txt' },
          ]}
        />
      </div>
      <div style={{ position: 'absolute', left: 10, top: 290, width: RW - 20 }}>
        <FileCard name="main/button_helper.c" p={after(t, P.paste, 0.6)} accent={C.amber}>
          <CodeLines lines={[...BTN_CODE.slice(0, 9), '    …']} t={t} size={18} lineHeight={1.35} />
        </FileCard>
      </div>
      <div style={{ position: 'absolute', right: 20, top: 40, ...fadeUp(shorter) }}>
        <div style={{ ...mono(46, GREEN, { fontWeight: 800 }) }}>−{BTN_LINES}</div>
        <div style={{ fontSize: 20, color: C.muted }}>lines in main.c</div>
      </div>
    </div>
  );
};

const BuildView: React.FC<{ t: number }> = ({ t }) => {
  const q = after(t, P.question, 0.5);
  const fade = 1 - 0.75 * q;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ opacity: fade }}>
        <Verdict ok p={after(t, P.build, 0.3)} size={22}>
          main.c is {BTN_LINES} lines shorter
        </Verdict>
        <div style={{ marginTop: 14 }}>
          <Term
            t={t}
            title="idf.py build · lab h0"
            size={16}
            minLines={4}
            lines={ERR_IMPLICIT.map((text) => ({ text, at: P.implicit - 0.6 }))}
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <Verdict ok={false} p={after(t, P.know)} size={22}>
            main.c doesn’t know <span style={mono(22, C.cyan)}>watch_button</span>
          </Verdict>
        </div>
        <div style={{ marginTop: 14, ...fadeUp(after(t, P.last)) }}>
          <Def term="the last step of the build" def="joins all the compiled pieces into one program" p={after(t, P.joins)} size={20} color={C.cyan} />
        </div>
        <div style={{ marginTop: 10 }}>
          <Term t={t} title="with a header added · lab h0b" size={16} minLines={2} lines={ERR_UNDEF.map((text) => ({ text, at: P.undefined - 0.5 }))} />
        </div>
        <div style={{ marginTop: 10 }}>
          <Verdict ok={false} p={after(t, P.nothing)} size={22}>
            nothing compiled <span style={mono(22, C.amber)}>button_helper.c</span>
          </Verdict>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', ...fadeUp(q, 14) }}>
        <div style={{ ...mono(110, C.amber, { fontWeight: 800 }) }}>?</div>
        <div style={{ fontSize: 34, color: C.ink, fontFamily: FONT.sans, fontWeight: 600 }}>how do you tell the build about new code?</div>
      </div>
    </div>
  );
};
