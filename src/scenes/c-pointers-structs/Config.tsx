/**
 * 5 · gpio_config(&io_conf) — passing a struct by its address.
 *   address  gpio_config gets the address of io_conf (an arrow into its boxes), not a copy
 *   three    one call does the job of three; its esp_err_t goes to ESP_ERROR_CHECK
 *   decl     esp_err_t gpio_config(const gpio_config_t *pGPIOConfig); → const = only reads
 *   size     an address: 4 boxes · io_conf: 24 boxes (lab v8)
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Explainer, VIEW_H as H, VIEW_W as W } from '../../components/Explainer';
import { C, hexA } from '../../theme/palette';
import { after, Arrow, BigCode, Boxes, clamp01, CodeLines, Def, fadeUp, GREEN, mono, RED, Verdict } from './parts';
import { CODE_CONF, CODE_THREE, CONFIG as S, FPS, sceneDur, SIZE_GPIO_CONFIG, SIZE_PTR } from './timeline';

export const Config: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const V = S.views;
  return (
    <Explainer
      t={t}
      frames={Math.round(sceneDur('config') * FPS)}
      kicker="Passing a struct · gpio_config(&io_conf)"
      code={S.code}
      run={S.run}
      args={S.args.map((a) => ({ ...a, color: C.amber }))}
      captions={S.captions}
      views={[
        { at: V.address, component: AddressView, active: [0], label: 'the address, not a copy', accent: C.cyan },
        { at: V.three, component: ThreeView, active: [0], label: 'one call instead of three', accent: GREEN },
        { at: V.decl, component: DeclView, active: [0], label: 'how driver/gpio.h declares it', accent: C.amber, right: () => 'ESP-IDF v6.0.2' },
        { at: V.size, component: SizeView, active: [0], label: 'an address is small', accent: C.cyan, right: () => 'sizes from a QEMU run' },
      ]}
    />
  );
};

/** io_conf's 24 boxes, by field: 8 for the pin mask, 4 for each of the others */
const FIELDS: [string, number][] = [
  ['pin_bit_mask', 8],
  ['mode', 4],
  ['pull_up_en', 4],
  ['pull_down_en', 4],
  ['intr_type', 4],
];
const CELL = 46;
const X0 = 330;
const Y0 = 150;

const AddressView: React.FC<{ t: number }> = ({ t }) => {
  const a = S.address;
  const arrow = clamp01((t - S.views.address) / 0.7);
  const gets = after(t, a.gets);
  const copy = after(t, a.copy);
  let off = 0;
  return (
    <svg width={W} height={H}>
      <rect x={20} y={Y0 - 10} width={240} height={96} rx={16} fill={hexA(C.cyan, 0.1)} stroke={C.cyan} strokeWidth={2} />
      <text x={140} y={Y0 + 30} textAnchor="middle" style={mono(28, C.ink, { fontWeight: 700 })}>
        gpio_config
      </text>
      <text x={140} y={Y0 + 64} textAnchor="middle" style={mono(18, C.muted)}>
        gets &io_conf
      </text>
      <Boxes x={X0} y={Y0} n={24} cell={CELL} h={76} lit={() => 0.7} />
      {FIELDS.map(([name, n], i) => {
        const x = X0 + off * CELL;
        off += n;
        return (
          <g key={name}>
            <rect x={x + 2} y={Y0 - 4} width={n * CELL - 4} height={84} rx={10} fill="none" stroke={hexA(C.cyan, 0.9)} strokeWidth={2} />
            <text x={x + (n * CELL) / 2} y={Y0 + 116 + (i % 2) * 30} textAnchor="middle" style={mono(18, C.cyan)}>
              .{name}
            </text>
          </g>
        );
      })}
      <text x={X0} y={Y0 - 22} style={mono(24, C.cyan, { fontWeight: 700 })}>
        io_conf · in app_main's memory
      </text>
      <Arrow x1={260} y1={Y0 + 30} x2={X0 + 8} y2={Y0 + 30} p={arrow} bend={-60} />
      <g opacity={gets}>
        <text x={20} y={Y0 + 260} style={mono(30, C.ink)}>
          gpio_config reads your settings <tspan style={{ fill: C.amber, fontWeight: 700 }}>where they are</tspan>
        </text>
      </g>
      <g opacity={copy}>
        <text x={20} y={Y0 + 320} style={mono(28, RED, { fontWeight: 700 })}>
          ✗ no copy is made
        </text>
      </g>
    </svg>
  );
};

const ThreeView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.three;
  const job = after(t, s.job);
  const check = after(t, s.check);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 80px 1fr', alignItems: 'center', padding: '0 20px' }}>
      <div style={{ opacity: 1 - 0.6 * job }}>
        <CodeLines lines={CODE_THREE} t={t} size={22} struck={job > 0.5 ? [0, 1, 2] : []} />
        <div style={{ fontSize: 20, color: C.muted, padding: '6px 10px' }}>GPIO input: three calls</div>
      </div>
      <div style={{ ...mono(50, C.muted), textAlign: 'center', opacity: job }}>→</div>
      <div style={{ ...fadeUp(job) }}>
        <CodeLines lines={CODE_CONF} t={t} size={21} live={5} liveSince={s.job} />
        <div style={{ marginTop: 16 }}>
          <Verdict ok p={job} size={22}>
            one call does the job of three
          </Verdict>
        </div>
        <div style={{ ...fadeUp(check), fontSize: 21, color: C.ink, marginTop: 12 }}>
          it returns an <span style={mono(21, C.cyan)}>esp_err_t</span> → <span style={mono(21, C.cyan)}>ESP_ERROR_CHECK</span> checks it
        </div>
      </div>
    </div>
  );
};

const DeclView: React.FC<{ t: number }> = ({ t }) => {
  const d = S.decl;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', alignContent: 'center', gap: 26, padding: '0 20px' }}>
      <BigCode line="esp_err_t gpio_config(const gpio_config_t *pGPIOConfig);" size={34} strong={t >= d.const ? ['const'] : t >= d.pointer ? ['gpio_config_t *'] : []} p={after(t, d.declares)} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <Def term="gpio_config_t *" def="a pointer to a gpio_config_t" p={after(t, d.pointer)} size={26} color={C.cyan} />
        <Def term="const" def="the call only reads it" p={after(t, d.const)} size={26} color={C.amber} />
      </div>
      <Verdict ok p={after(t, d.never)} size={26}>
        io_conf is the same after the call
      </Verdict>
    </div>
  );
};

const SizeView: React.FC<{ t: number }> = ({ t }) => {
  const s = S.size;
  const four = after(t, s.four);
  const tf = after(t, s.twentyFour);
  const way = after(t, s.way);
  const C2 = 56;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={W} height={330}>
        <g opacity={four}>
          <text x={20} y={60} style={mono(26, C.ink, { fontWeight: 700 })}>
            an address
          </text>
          <Boxes x={300} y={20} n={SIZE_PTR} cell={C2} h={60} lit={() => 1} litColor={C.amber} />
          <text x={300 + SIZE_PTR * C2 + 20} y={60} style={mono(26, C.amber, { fontWeight: 800 })}>
            4 bytes
          </text>
        </g>
        <g opacity={tf}>
          <text x={20} y={180} style={mono(26, C.ink, { fontWeight: 700 })}>
            io_conf
          </text>
          <Boxes x={300} y={140} n={SIZE_GPIO_CONFIG} cell={C2 * 0.86} h={60} lit={() => 0.7} />
          <text x={300} y={240} style={mono(26, C.cyan, { fontWeight: 800 })}>
            24 bytes
          </text>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 20, top: 320, ...fadeUp(way) }}>
        <div style={{ fontSize: 30, color: C.ink }}>setup calls in ESP-IDF take their settings this way:</div>
        <div style={{ marginTop: 14 }}>
          <BigCode line="ESP_ERROR_CHECK(gpio_config(&io_conf));" size={34} strong={['&io_conf']} />
        </div>
        <div style={{ fontSize: 24, color: C.muted, marginTop: 10 }}>a struct, passed by its address</div>
      </div>
    </div>
  );
};
