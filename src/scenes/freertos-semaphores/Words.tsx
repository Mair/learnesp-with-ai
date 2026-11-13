/**
 * 4 · WORDS — what give and take mean, for people new to all of it: a semaphore is a box of
 * tokens. Give puts a token in; take takes one out, and waits, asleep, while the box is empty.
 * A binary semaphore's box holds at most one token and starts empty (the first take waits:
 * a signal). A mutex is the same kind of box that starts with its one token inside, the key
 * (what "free" meant). Mutex: only the taker puts the key back; semaphore: any task gives.
 * A give on a full box changes nothing: pdFALSE, lost (the buzzer pressed while buzzing).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { mono } from '../../components/Explainer';
import { C } from '../../theme/palette';
import { TokenBox } from './graphics';
import { after, Chip, GREEN, RED, rise, Shell } from './parts';
import { FPS, sceneDur, TASK_COLOR, WORDS as S } from './timeline';

const u = (t: number, a: number, d = 0.9) => Math.min(1, Math.max(0, (t - a) / d));

export const Words: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // view 1 (t1–t3): one box, give then take, then an empty box with a waiting taker
  const p1 = after(t, 0.3) * (1 - after(t, S.binary - 0.4));
  const tokens1 = (t >= S.give + 0.9 && t < S.take) || (t >= S.gives + 0.7 && t < S.gives + 0.8) ? 1 : 0;
  const incoming1 = t < S.take ? u(t, S.give) : u(t, S.gives, 0.7);
  const outgoing1 = t < S.gives ? u(t, S.take) : u(t, S.gives + 0.8, 0.8);
  const takerAsleep = t >= S.waits && t < S.gives + 0.9;
  // view 2 (t4–t6): the binary semaphore's box next to the mutex's: what's inside at the start, and who may give
  const p2 = after(t, S.binary - 0.3);
  const line = (p: number, children: React.ReactNode, strong = false) => <div style={{ ...mono(strong ? 30 : 27, strong ? C.ink : C.muted, { fontWeight: strong ? 700 : 400 }), marginTop: 10, opacity: p }}>{children}</div>;
  return (
    <Shell frames={Math.round(sceneDur('words') * FPS)} kicker="Give and take: what they mean" captions={S.captions} t={t}>
      {/* view 1 */}
      <div style={{ opacity: p1 }}>
        <div style={{ position: 'absolute', left: 250, top: 400 }}>
          <div style={{ transform: 'scale(1.3)', transformOrigin: 'top left' }}>
            <Chip name="a task" color={TASK_COLOR.setup} w={220} glow={t >= S.give && t < S.give + 1 ? 0.8 : 0} />
          </div>
          <div style={{ ...mono(32, TASK_COLOR.setup, { fontWeight: 800 }), marginTop: 50, width: 400, marginLeft: -55, textAlign: 'center', opacity: after(t, S.give - 0.2) }}>give → puts one in</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 320, display: 'grid', justifyItems: 'center' }}>
          <div style={{ transform: 'scale(1.25)', transformOrigin: 'top center' }}>
            <TokenBox cap={2} tokens={tokens1} incoming={incoming1} outgoing={outgoing1} slot={130} label="a semaphore: a box of tokens" sub={t >= S.empty && t < S.gives ? <span style={{ color: RED, fontWeight: 700 }}>empty: nothing to take</span> : ' '} />
          </div>
        </div>
        <div style={{ position: 'absolute', left: 1385, top: 400 }}>
          <div style={{ transform: 'scale(1.3)', transformOrigin: 'top left' }}>
            <Chip name="a task" color={TASK_COLOR.work} w={220} sleep={takerAsleep ? 1 : 0} />
          </div>
          <div style={{ ...mono(32, TASK_COLOR.work, { fontWeight: 800 }), marginTop: 50, width: 440, marginLeft: -75, textAlign: 'center', opacity: after(t, S.take - 0.2) }}>{takerAsleep ? 'take → waits, asleep' : 'take → takes one out'}</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', ...mono(36, C.ink), opacity: after(t, S.waits) }}>
          box empty → take <span style={{ color: C.cyan, fontWeight: 700 }}>waits, asleep</span>, until a task gives a token
        </div>
      </div>

      {/* view 2 */}
      <div style={{ opacity: p2 }}>
        <div style={{ position: 'absolute', left: 130, width: 800, top: 190, textAlign: 'center' }}>
          <div style={{ display: 'grid', justifyItems: 'center' }}>
            <TokenBox cap={1} tokens={0} slot={150} label={<span style={{ ...mono(34, C.cyan, { fontWeight: 800 }) }}>binary semaphore</span>} />
          </div>
          {line(1, 'holds 1 token at most')}
          {line(after(t, S.startsEmpty - 0.3), <>starts <span style={{ color: C.amber }}>empty</span>: 0 tokens</>, true)}
          {line(after(t, S.signal - 0.4), 'the first take waits for a give → a signal')}
          <div style={{ marginTop: 44, opacity: after(t, S.any - 0.2) }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24 }}>
              <Chip name="setup" color={TASK_COLOR.setup} w={190} glow={t >= S.setupGives && t < S.setupGives + 1 ? 0.8 : 0} />
              <span style={mono(26, TASK_COLOR.setup, { fontWeight: 700 })}>gives</span>
              <span style={mono(30, C.muted)}>→</span>
              <span style={{ ...mono(26, TASK_COLOR.work, { fontWeight: 700 }), opacity: after(t, S.workTakes - 0.2) }}>takes</span>
              <div style={{ opacity: 0.35 + 0.65 * after(t, S.workTakes - 0.2) }}>
                <Chip name="work" color={TASK_COLOR.work} w={190} />
              </div>
            </div>
            {line(1, <><b style={{ color: C.ink }}>any task</b> may give</>, true)}
          </div>
        </div>
        <div style={{ position: 'absolute', left: 990, width: 800, top: 190, textAlign: 'center', ...rise(after(t, S.mutex - 0.2)) }}>
          <div style={{ display: 'grid', justifyItems: 'center' }}>
            <TokenBox cap={1} tokens={1} keyToken slot={150} label={<span style={{ ...mono(34, GREEN, { fontWeight: 800 }) }}>mutex</span>} />
          </div>
          {line(1, 'the same kind of box')}
          {line(after(t, S.key - 0.6), <>starts with its token inside: <span style={{ color: GREEN }}>the key</span></>, true)}
          {line(after(t, S.key - 0.6), 'the first take gets it straight away ("free")')}
          <div style={{ marginTop: 44, opacity: after(t, S.only - 0.2) }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24 }}>
              <Chip name="task X" color={TASK_COLOR.B} w={190} />
              <span style={mono(26, GREEN, { fontWeight: 700 })}>takes the key ⟲ puts it back</span>
            </div>
            {line(1, <><b style={{ color: C.ink }}>only the task that took it</b> may give</>, true)}
          </div>
        </div>
      </div>
    </Shell>
  );
};
