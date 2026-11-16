/**
 * PROTOTYPE (throwaway): can the house look carry a 3D bench (three.js) and tasks with a body?
 * One beat of the semaphores video: the setup task works while the work task sleeps; setup gives
 * the semaphore; the work task wakes and the LED on GPIO 2 comes on.
 *
 *   three.js   the bench: a dev board, a breadboard, a wire and an LED whose light really lands
 *              on the board and the desk; one slow camera move that pushes in on the LED
 *   TaskBot    one robot per task, drawn in code (./TaskBot.tsx); the timeline picks its state.
 *              (Rive was tried first: it works in Remotion, but its files have to be drawn in
 *              the Rive editor, and there is no designer.)
 *
 * Every time is a pure function of the frame, like the real videos. Not part of the course.
 * Render 3D in software and a few tabs at a time: `--gl=swangle --concurrency=3`. On the GPU at
 * full concurrency this scene ran the card out of memory and locked the machine.
 */
import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useThree } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { mono } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { type BotState, TaskBot } from './TaskBot';
import VO_EDGE from './vo-edge.json';
import VO_MAIR from './vo-mair.json';

export const PROTO_FPS = 30;
export const PROTO_SECONDS = 18;
export const PROTO_FRAMES = PROTO_FPS * PROTO_SECONDS;

/**
 * The beat, cued from the voice that is playing (scripts/proto-vo.ts writes vo-<name>.json):
 * setup works from T_START to "gives", the work task wakes on "wakes", the LED comes on on "LED",
 * and the time it really took appears on "39". The picture shows the steps at the speed of the
 * words; the readout says how fast it really was.
 */
type VoCues = { at: Record<string, number>; words: Record<string, (string | number)[][]> };
const VO_CUES: Record<string, VoCues> = { edge: VO_EDGE, mair: VO_MAIR };
type Beat = { give: number; wake: number; led: number; result: number };
const beatFor = (audio: string | null | undefined): Beat => {
  const name = /vo-([\w-]+)\.wav$/.exec(audio ?? '')?.[1] ?? 'edge';
  const vo = VO_CUES[name] ?? VO_EDGE;
  /** the time a line's word starts: the n-th word that begins with `word` */
  const w = (id: string, word: string, n = 1) => {
    const hits = vo.words[id].filter(([x]) => String(x).toLowerCase().startsWith(word.toLowerCase()));
    if (hits.length < n) throw new Error(`vo-${name}.json: no word "${word}" (#${n}) in ${id}`);
    return vo.at[id] + Number(hits[n - 1][1]);
  };
  return { give: w('p2', 'gives'), wake: w('p2', 'wakes'), led: w('p2', 'LED'), result: w('p3', '39') };
};
const T_START = 1.2;
const SETUP = '#ff6ec7';
const WORK = '#4d8dff';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;

// ── the bench (three.js) ───────────────────────────────────────────────────

const LED_POS: [number, number, number] = [1.9, 0.62, 0.35];

const Board: React.FC = () => {
  const pins = useMemo(() => Array.from({ length: 19 }, (_, i) => -1.26 + i * 0.14), []);
  return (
    <group position={[-1.5, 0.3, 0]}>
      {/* the PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.07, 2.9]} />
        <meshStandardMaterial color="#2a48d8" roughness={0.5} metalness={0.1} />
      </mesh>
      {/* the module: a metal can and its antenna end */}
      <mesh position={[0, 0.12, -0.55]} castShadow>
        <boxGeometry args={[0.95, 0.17, 1.05]} />
        <meshStandardMaterial color="#cfd6e6" roughness={0.35} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.045, -1.25]}>
        <boxGeometry args={[0.95, 0.02, 0.32]} />
        <meshStandardMaterial color="#0e1440" roughness={0.6} />
      </mesh>
      {/* USB */}
      <mesh position={[0, 0.11, 1.36]} castShadow>
        <boxGeometry args={[0.46, 0.16, 0.34]} />
        <meshStandardMaterial color="#c2c8d6" roughness={0.35} metalness={0.35} />
      </mesh>
      {/* the two pin rows */}
      {[-0.56, 0.56].map((x) =>
        pins.map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -0.12, z]}>
            <boxGeometry args={[0.035, 0.34, 0.035]} />
            <meshStandardMaterial color="#e2b84a" roughness={0.3} metalness={1} />
          </mesh>
        )),
      )}
      {/* a tiny power LED, always on */}
      <mesh position={[0.35, 0.06, 0.9]}>
        <boxGeometry args={[0.07, 0.04, 0.12]} />
        <meshStandardMaterial color="#ff5470" emissive="#ff5470" emissiveIntensity={2} />
      </mesh>
    </group>
  );
};

const Breadboard: React.FC = () => (
  <group position={[0.6, 0.1, 0]}>
    <mesh receiveShadow castShadow>
      <boxGeometry args={[6.4, 0.2, 3.6]} />
      <meshStandardMaterial color="#2f2478" roughness={0.7} />
    </mesh>
    {/* the centre groove and the two power rails */}
    {[
      { z: 0, w: 0.14, c: '#120b33' },
      { z: -1.45, w: 0.03, c: C.cyan },
      { z: 1.45, w: 0.03, c: C.magenta },
    ].map((r) => (
      <mesh key={r.z} position={[0, 0.101, r.z]}>
        <boxGeometry args={[6.2, 0.005, r.w]} />
        <meshStandardMaterial color={r.c} emissive={r.c} emissiveIntensity={r.w < 0.1 ? 0.6 : 0} />
      </mesh>
    ))}
  </group>
);

const Wire: React.FC<{ on: number }> = ({ on }) => {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.94, 0.3, 0.42), new THREE.Vector3(-0.3, 0.75, 0.6), new THREE.Vector3(1.1, 0.8, 0.5), new THREE.Vector3(1.78, 0.22, 0.35)]);
    return new THREE.TubeGeometry(curve, 48, 0.035, 10, false);
  }, []);
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial color={C.pink} emissive={C.pink} emissiveIntensity={0.25 + 1.4 * on} roughness={0.4} />
    </mesh>
  );
};

const Led: React.FC<{ on: number }> = ({ on }) => (
  <group position={LED_POS}>
    <mesh castShadow>
      <sphereGeometry args={[0.19, 32, 24]} />
      <meshStandardMaterial color="#5a3a12" emissive={C.amber} emissiveIntensity={0.05 + 5 * on} roughness={0.2} transparent opacity={0.95} />
    </mesh>
    <mesh position={[0, -0.2, 0]}>
      <cylinderGeometry args={[0.19, 0.21, 0.22, 32]} />
      <meshStandardMaterial color="#5a3a12" emissive={C.amber} emissiveIntensity={0.03 + 3 * on} roughness={0.25} />
    </mesh>
    {/* the halo: two additive shells stand in for bloom */}
    {[0.42, 0.8].map((r, i) => (
      <mesh key={r}>
        <sphereGeometry args={[r, 24, 16]} />
        <meshBasicMaterial color={C.amber} transparent opacity={on * (i ? 0.07 : 0.16)} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    ))}
    {/* the light it throws on the bench */}
    <pointLight color={C.amber} intensity={on * 26} distance={9} decay={1.8} castShadow />
  </group>
);

const Bench: React.FC<{ t: number; beat: Beat }> = ({ t, beat }) => {
  const on = ease((t - beat.led) / 0.25);
  // one camera move: a slow drift, then a push-in from the give that lands on the LED as it lights
  const push = ease((t - beat.give) / (beat.led + 0.4 - beat.give));
  const drift = interpolate(t, [0, PROTO_SECONDS], [-0.5, 0.5], clamp);
  const cam = new THREE.Vector3(0.2 + drift * 1.4 + push * 0.8, 5.0 - push * 1.3, 8.4 - push * 2.0);
  const look = new THREE.Vector3(0.4 + push * 0.8, 1.55 - push * 0.35, 0);
  return (
    <>
      <color attach="background" args={['#0b0522']} />
      <fog attach="fog" args={['#0b0522', 9, 22]} />
      <CameraRig position={cam} target={look} />
      <ambientLight intensity={0.9} color="#8a7cff" />
      <hemisphereLight args={['#a9c0ff', '#2a1466', 1.1]} />
      <directionalLight position={[-6, 9, 5]} intensity={2.4} color="#b8f4ff" castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[7, 3, -5]} intensity={40} color={C.magenta} distance={22} />
      {/* the desk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#1c1150" roughness={0.6} metalness={0.1} />
      </mesh>
      <Breadboard />
      <Board />
      <Wire on={on} />
      <Led on={on} />
    </>
  );
};

/** set the camera from the timeline on every frame (no controls, no clock) */
const CameraRig: React.FC<{ position: THREE.Vector3; target: THREE.Vector3 }> = ({ position, target }) => {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  camera.fov = 32;
  camera.near = 0.1;
  camera.far = 80;
  camera.position.copy(position);
  camera.lookAt(target);
  camera.updateProjectionMatrix();
  return null;
};

// ── the task characters (drawn in code) ────────────────────────────────────

const STATE_WORDS: Record<BotState, string> = { asleep: 'asleep · z z', working: 'working', waiting: 'waiting', idle: 'done' };

/** a task: its robot in the state the timeline says, a name and the state in words */
const TaskActor: React.FC<{ name: string; color: string; state: BotState; note: string; t: number; holding?: React.ReactNode; side?: React.ReactNode; w?: number }> = ({ name, color, state, note, t, holding, side, w = 430 }) => (
  <div style={{ width: w, borderRadius: 22, border: `2px solid ${hexA(color, state === 'asleep' ? 0.45 : 0.85)}`, background: `linear-gradient(${hexA(color, 0.18)}, rgba(10,4,32,.82))`, boxShadow: state === 'working' ? `0 0 36px ${hexA(color, 0.55)}` : undefined, padding: '14px 18px 16px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <div style={{ ...mono(34, '#fff', { fontWeight: 800 }) }}>{name}</div>
      <div style={{ ...mono(24, state === 'asleep' ? C.muted : color, { fontWeight: 700 }) }}>{STATE_WORDS[state]}</div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, height: 236 }}>
      <TaskBot color={color} state={state} t={t} size={side ? 200 : 224} holding={holding} />
      {side}
    </div>
    <div style={{ ...mono(24, C.ink), textAlign: 'center' }}>{note}</div>
  </div>
);

/** a wrench for the robot's hand: this task is doing setup work */
const Wrench: React.FC = () => (
  <g transform="rotate(-35)">
    <rect x={-4} y={-34} width={8} height={40} rx={3} fill="#cfd6e6" />
    <path d="M -11 -46 a 11 11 0 1 0 22 0 l -7 0 l 0 8 l -8 0 l 0 -8 z" fill="#cfd6e6" />
  </g>
);

/** what "getting things ready" is made of: the steps tick off as the setup task works through them */
const SETUP_STEPS = ['load settings', 'start the sensor', 'self-test'];
const SetupList: React.FC<{ p: number; t: number; done: boolean }> = ({ p, t, done }) => (
  <div style={{ display: 'grid', gap: 12, width: 250 }}>
    {SETUP_STEPS.map((step, i) => {
      const ticked = done || p >= (i + 1) / SETUP_STEPS.length;
      const busy = !ticked && p >= i / SETUP_STEPS.length && p > 0;
      return (
        <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 10, ...mono(23, ticked ? '#7dffb0' : busy ? '#fff' : C.muted, { fontWeight: busy || ticked ? 700 : 400 }), whiteSpace: 'nowrap' }}>
          <svg width={26} height={26} viewBox="0 0 26 26">
            <circle cx={13} cy={13} r={10} fill="none" stroke={ticked ? '#7dffb0' : 'rgba(255,255,255,.25)'} strokeWidth={2.5} />
            {busy && <path d="M 13 3 A 10 10 0 0 1 23 13" fill="none" stroke={C.amber} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t * 360} 13 13)`} />}
            {ticked && <path d="M 7.5 13.5 L 11.5 17.5 L 18.5 9" fill="none" stroke="#7dffb0" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
          {step}
        </div>
      );
    })}
    <div style={{ ...mono(23, done ? C.cyan : C.muted, { fontWeight: 800 }), marginTop: 4, opacity: done ? 1 : 0.35 }}>{done ? 'ready → give' : 'not ready yet'}</div>
  </div>
);

/** the semaphore's token, small enough for a robot's hand */
const TokenInHand: React.FC = () => <circle r={13} fill={C.amber} stroke="#fff7d6" strokeWidth={2} style={{ filter: `drop-shadow(0 0 8px ${C.amber})` }} />;

/** all four states side by side, to judge the characters on their own */
export const ProtoBots: React.FC = () => {
  const t = useCurrentFrame() / PROTO_FPS;
  const states: BotState[] = ['asleep', 'working', 'waiting', 'idle'];
  return (
    <AbsoluteFill style={{ background: '#0b0522', display: 'grid', placeItems: 'center' }}>
      <div style={{ display: 'flex', gap: 50 }}>
        {states.map((st, i) => (
          <TaskActor key={st} name={['work', 'setup', 'high', 'low'][i]} color={[WORK, SETUP, C.magenta, '#4d8dff'][i]} state={st} t={t} holding={st === 'working' ? <Wrench /> : undefined} note={['waiting for the semaphore', 'getting things ready', 'needs the lock', 'nothing to do'][i]} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── the shot ───────────────────────────────────────────────────────────────

export const ProtoVisual: React.FC<{ audio?: string | null }> = ({ audio = 'proto-visual/vo.wav' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const beat = useMemo(() => beatFor(audio), [audio]);
  const given = t >= beat.give;
  const awake = t >= beat.wake;
  const lit = t >= beat.led;
  const setupP = interpolate(t, [T_START, beat.give], [0, 1], clamp);
  const fade = interpolate(t, [0, 0.6, PROTO_SECONDS - 0.5, PROTO_SECONDS], [0, 1, 1, 0], clamp);
  const hit = ease((t - beat.result) / 0.4);
  return (
    <AbsoluteFill style={{ opacity: fade, background: '#0b0522' }}>
      {audio && <Audio src={staticFile(audio)} />}
      <ThreeCanvas width={width} height={height} shadows style={{ position: 'absolute', inset: 0 }}>
        <Bench t={t} beat={beat} />
      </ThreeCanvas>
      {/* kicker */}
      <div style={{ position: 'absolute', top: 40, width: '100%', textAlign: 'center', ...mono(24, C.cyan, { letterSpacing: '.5em', fontWeight: 700, textTransform: 'uppercase' }), textShadow: `0 0 18px ${hexA(C.cyan, 0.7)}` }}>prototype · three.js bench + task characters</div>
      {/* the two tasks */}
      <div style={{ position: 'absolute', left: 60, top: 110 }}>
        <TaskActor name="setup" color={SETUP} t={t} w={560} state={t < T_START ? 'idle' : given ? 'idle' : 'working'} note={given ? 'done · gave the semaphore' : 'getting things ready'} holding={!given && t >= T_START ? <Wrench /> : undefined} side={<SetupList p={setupP} t={t} done={given} />} />
      </div>
      <div style={{ position: 'absolute', right: 60, top: 110 }}>
        <TaskActor name="work" color={WORK} t={t} state={awake ? 'working' : 'asleep'} note={lit ? 'woke up · LED on' : awake ? 'woke up' : 'waiting for the semaphore'} holding={t >= beat.give + 0.5 ? <TokenInHand /> : undefined} />
      </div>
      {/* setup's progress, and the give travelling to the work task */}
      <div style={{ position: 'absolute', left: 660, right: 530, top: 196 }}>
        <div style={{ height: 14, borderRadius: 7, background: 'rgba(255,255,255,.1)', overflow: 'hidden' }}>
          <div style={{ width: `${setupP * 100}%`, height: '100%', background: `linear-gradient(90deg, ${SETUP}, ${C.amber})`, boxShadow: `0 0 16px ${SETUP}` }} />
        </div>
        <div style={{ ...mono(26, given ? C.cyan : C.muted, { fontWeight: 700 }), textAlign: 'center', marginTop: 14, textShadow: given ? `0 0 16px ${hexA(C.cyan, 0.8)}` : undefined }}>{given ? 'xSemaphoreGive(ready);  →  go!' : 'xSemaphoreTake(ready, portMAX_DELAY);'}</div>
        {given && <div style={{ position: 'absolute', top: -13, left: `${ease((t - beat.give) / 0.5) * 100}%`, width: 40, height: 40, marginLeft: -20, borderRadius: '50%', background: C.amber, boxShadow: `0 0 30px ${C.amber}`, opacity: 1 - ease((t - beat.give - 0.5) / 0.3) }} />}
      </div>
      {/* the result, big */}
      <div style={{ position: 'absolute', left: 660, right: 530, top: 290, textAlign: 'center', opacity: hit, transform: `translateY(${(1 - hit) * 30}px) scale(${0.9 + 0.1 * hit})` }}>
        <span style={{ ...mono(104, C.amber, { fontWeight: 800 }), textShadow: `0 0 50px ${hexA(C.amber, 0.7)}`, fontVariantNumeric: 'tabular-nums' }}>39 µs</span>
        <div style={{ ...mono(26, C.ink), marginTop: -8 }}>from the give to the LED</div>
      </div>
    </AbsoluteFill>
  );
};
