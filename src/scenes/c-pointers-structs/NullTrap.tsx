/**
 * 9 · THE TRAP — a pointer to nothing.
 *   nothing  int *count = NULL: count holds 0, the arrow goes nowhere ("no box yet")
 *   crash    follow it → Guru Meditation Error … (LoadProhibited) → Rebooting... (lab v5)
 *   fix      you will meet this one: look for a pointer to nothing; point it at a real variable
 *   unset    int *count; → the build stops first: 'count' is used uninitialized (lab v6)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { C, hexA } from '../../theme/palette';
import { after, Arrow, BigCode, Boxes, clamp01, CodeLines, Def, fadeUp, GREEN, Group, Monitor, mono, Pill, RED, RH, RW, Split } from './parts';
import { CODE_NULL, ERR_UNINIT, FPS, LOG_PANIC, NULLTRAP as S, sceneDur } from './timeline';

const FIXED = CODE_NULL.map((l, i) => (i === 7 ? '    int presses = 0;' : i === 8 ? '    count_press(&presses);' : l));

export const NullTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const fixed = t >= S.fix.point;
  const live = t >= S.crash.follow && t < S.views.fix ? 8 : -1;
  return (
    <Split
      t={t}
      frames={Math.round(sceneDur('nulltrap') * FPS)}
      kicker="The trap · a pointer to nothing"
      accent="amber"
      codeLabel={fixed ? 'main.c · the fix' : 'main.c · the trap'}
      code={
        <CodeLines
          lines={fixed ? FIXED : CODE_NULL}
          t={t}
          size={22}
          live={live}
          liveSince={S.crash.follow}
          strong={fixed ? [] : ['NULL']}
          green={fixed ? [7, 8] : []}
          marks={fixed ? [{ line: 8, at: S.fix.point, label: 'a real variable', color: GREEN }] : [{ line: 7, at: S.nothing.null, label: 'points at nothing' }]}
        />
      }
      views={[
        { at: S.views.nothing, component: NothingView, label: 'NULL', accent: C.amber },
        { at: S.views.crash, component: CrashView, label: 'follow it anyway', accent: RED, right: () => 'register dump left out' },
        { at: S.views.fix, component: FixView, label: 'the fix', accent: GREEN },
        { at: S.views.unset, component: UnsetView, label: 'a pointer never set', accent: RED, right: () => 'idf.py build · trimmed' },
      ]}
      captions={S.captions}
    />
  );
};

const NothingView: React.FC<{ t: number }> = ({ t }) => {
  const n = S.nothing;
  const real = after(t, n.real);
  const nul = after(t, n.null);
  const arrow = clamp01((t - n.nothing) / 0.7);
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={RW} height={RH} style={{ position: 'absolute', left: 0, top: 0 }}>
        <g opacity={real}>
          <text x={40} y={70} style={mono(24, C.ink)}>
            a pointer must point at a real variable
          </text>
        </g>
        <g opacity={nul}>
          <Boxes x={40} y={190} n={4} cell={90} h={74} />
          <Group x={40} y={190} cell={90} h={74} from={0} len={4} name="count" value="0x00000000" valueSize={26} valueColor={C.amber} />
        </g>
        <Arrow x1={400} y1={227} x2={640} y2={227} p={arrow} bend={-60} color={hexA(C.ink, 0.8)} />
        <g opacity={after(t, n.nothing + 0.6)}>
          <rect x={650} y={180} width={200} height={94} rx={12} fill="none" stroke={RED} strokeWidth={2} strokeDasharray="8 8" />
          <text x={750} y={235} textAnchor="middle" style={mono(24, RED, { fontWeight: 800 })}>
            ✗ nothing
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 40, top: 420, display: 'grid', gap: 16 }}>
        <Def term="NULL" def="zero: points at nothing" p={nul} size={30} color={C.amber} />
        <div style={{ ...fadeUp(after(t, n.yet)), fontSize: 30, color: C.ink }}>C's way of saying “no box yet”</div>
      </div>
    </div>
  );
};

const CrashView: React.FC<{ t: number }> = ({ t }) => {
  const c = S.crash;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 20, paddingTop: 20 }}>
      <div style={{ ...fadeUp(after(t, c.stops)), fontSize: 30, color: C.ink }}>the chip stops</div>
      <Monitor
        t={t}
        size={17}
        minLines={2}
        lines={[
          { at: c.guru, text: LOG_PANIC[0], color: RED },
          { at: c.restarts, text: LOG_PANIC[1], color: C.ink },
        ]}
      />
      <div style={{ display: 'grid', gap: 12 }}>
        <Def term="Guru Meditation Error" def="the chip's name for a crash" p={after(t, c.crash)} size={26} color={RED} />
        <Def term="LoadProhibited" def="a read from where there is nothing to read" p={after(t, c.load)} size={26} color={RED} />
        <div style={{ ...fadeUp(after(t, c.restarts)), fontSize: 26, color: C.ink }}>then the board restarts</div>
      </div>
    </div>
  );
};

const FixView: React.FC<{ t: number }> = ({ t }) => {
  const f = S.fix;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 28, padding: '0 20px' }}>
      <div style={fadeUp(after(t, f.meet))}>
        <Pill color={C.amber} size={28}>
          you will meet this one
        </Pill>
      </div>
      <div style={{ ...fadeUp(after(t, f.look)), fontSize: 30, color: C.ink }}>
        see <span style={mono(28, RED)}>Guru Meditation Error</span> → look for a pointer that points at nothing
      </div>
      <BigCode line="count_press(&presses);" size={40} color={GREEN} accent={GREEN} p={after(t, f.point)} />
      <div style={{ ...fadeUp(after(t, f.presses)), fontSize: 26, color: C.muted }}>point it at a real variable first</div>
    </div>
  );
};

const UnsetView: React.FC<{ t: number }> = ({ t }) => {
  const u = S.unset;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'start', gap: 20, padding: '40px 10px 0' }}>
      <div style={{ ...fadeUp(after(t, u.never)) }}>
        <CodeLines lines={['int *count;', 'count_press(count);']} t={t} size={30} red={[0]} />
      </div>
      <div style={{ ...fadeUp(after(t, u.catches)), fontSize: 28, color: C.ink }}>in a case like this, the build catches it first:</div>
      <div style={{ ...fadeUp(after(t, u.error)), borderRadius: 12, background: 'rgba(6,3,18,.92)', border: `1px solid ${hexA(RED, 0.5)}`, padding: '14px 18px' }}>
        {ERR_UNINIT.map((l, i) => (
          <div key={i} style={{ ...mono(22, l.startsWith('error') ? RED : l.startsWith('note') ? C.cyan : C.ink), whiteSpace: 'pre', lineHeight: 1.5 }}>
            {l}
          </div>
        ))}
      </div>
    </div>
  );
};
