/**
 * The memory picture shared by the copy and pointer scenes: one row of RAM boxes around
 * `presses` (real addresses, lab v9), and a second place below for count_press's own boxes.
 */
import React from 'react';
import { C } from '../../theme/palette';
import { Boxes, Group, hexAddr } from './parts';
import { ADDR_PRESSES } from './timeline';

export const M = {
  x: 12,
  cell: 80,
  y: 200,
  h: 74,
  n: 11,
  /** presses = boxes 3..6 */
  p0: 3,
  /** count_press's boxes, second row */
  y2: 460,
  c0: 1,
};
export const boxX = (i: number) => M.x + i * M.cell;
export const addrOf = (i: number) => ADDR_PRESSES + i - M.p0;

/** the RAM row; `presses` laid over boxes 3..6 with its value */
export const RamRow: React.FC<{ addrP?: number; p?: number; presses?: { value: string; p: number; glow?: number; color?: string; name?: boolean }; text?: (i: number) => string | null }> = ({
  addrP = 1,
  p = 1,
  presses,
  text,
}) => (
  <g>
    <Boxes x={M.x} y={M.y} n={M.n} cell={M.cell} h={M.h} p={p} addr={(i) => hexAddr(addrOf(i))} addrP={addrP} addrSize={12.5} text={text} textColor={() => C.muted} textSize={22} />
    {presses && (
      <Group
        x={M.x}
        y={M.y}
        cell={M.cell}
        h={M.h}
        from={M.p0}
        len={4}
        name={presses.name === false ? undefined : 'presses'}
        value={presses.value}
        valueColor={presses.color ?? C.amber}
        p={presses.p}
        glow={presses.glow ?? 0}
      />
    )}
  </g>
);

/** count_press's own boxes (no address: the compiler decides where they go) */
export const CountBoxes: React.FC<{ value: string; p: number; valueSize?: number; valueColor?: string; label?: string }> = ({ value, p, valueSize = 34, valueColor = C.amber, label = 'count' }) => (
  <g opacity={p}>
    <Boxes x={M.x} y={M.y2} n={4} cell={M.cell} h={M.h} />
    <Group x={M.x} y={M.y2} cell={M.cell} h={M.h} from={0} len={4} name={label} value={value} valueSize={valueSize} valueColor={valueColor} color={C.cyan} />
  </g>
);
