/**
 * 2 · KITCHEN — the real-world picture before the real run. One chef always cooks the most
 * urgent order first; the kitchen has one big pan. The staff meal (1) is in the pan; a big
 * order (2) comes in and the chef switches to it; a VIP order (3) needs the pan and waits; the
 * staff meal can't be finished while the chef cooks the big order; the VIP waits for the whole
 * big order. Animated: the chef walks, bars fill, the pan moves.
 *
 * Then the mapping, with the kitchen still on screen: the chef = the CPU (core 0), the pan =
 * the lock, a task chip lands over each order (staff meal = the low task, VIP order = the high
 * task, big order = the medium task: 1 s of work, never touches the buffer).
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { col, glide, Kitchen as KitchenPic, KITCHEN_W, type KitchenState, progressAt } from './graphics';
import { after, Shell } from './parts';
import { FPS, KITCHEN as K, sceneDur } from './timeline';

export const kitchenStory = (t: number): KitchenState => {
  const lowEnd1 = K.switches; // the chef leaves the staff meal
  const medDone = K.whole + 1.0;
  const lowBack = K.finish - 0.6; // the chef returns to the staff meal
  const lowDone = K.gets - 0.4;
  const lowRate1 = 0.55 / Math.max(1, lowEnd1 - K.staff);
  const lowRate2 = 0.45 / Math.max(0.5, lowDone - lowBack);
  const lowP = progressAt(t, [[K.staff, lowEnd1, lowRate1], [lowBack, lowDone, lowRate2]]);
  const medP = progressAt(t, [[K.switches + 0.4, medDone, 1 / Math.max(1, medDone - K.switches - 0.4)]]);
  const highP = progressAt(t, [[K.gets + 0.6, K.gets + 6, 0.16]]);
  const lowDoneNow = t >= lowDone;
  const medDoneNow = t >= medDone;
  const vipHasPan = t >= K.gets;
  const chefX = glide(t, [[K.staff, col('low')], [K.switches, col('medium')], [lowBack, col('low')], [K.gets, col('high')]], col('low'));
  const panX = glide(t, [[K.gets, col('high')]], col('low'));
  return {
    show: { low: after(t, K.staff - 0.4), medium: after(t, K.big - 0.3), high: after(t, K.vip - 0.3) },
    progress: { low: lowP, medium: medP, high: highP },
    status: {
      low: t >= K.mapLow ? 'has the lock for 50 ms' : lowDoneNow ? 'done' : t >= K.switches && t < lowBack ? 'in the pan · paused' : 'in the pan · cooking',
      medium: t >= K.second ? '1 s of work · no buffer' : medDoneNow ? 'done' : t >= K.switches ? 'cooking · no pan needed' : 'just came in',
      high: t >= K.mapHigh ? 'needs the lock → LED on' : vipHasPan ? 'has the pan · cooking' : 'needs the pan · waiting',
    },
    waiting: { low: t >= K.switches && t < lowBack, medium: false, high: t >= K.wait && !vipHasPan },
    done: { low: lowDoneNow && t < K.mapLow, medium: medDoneNow && t < K.second, high: false },
    chefX,
    panX,
    sticker: 0,
    map: { chef: after(t, K.cpu - 0.2), pan: after(t, K.lock - 0.2), low: after(t, K.mapLow - 0.2), high: after(t, K.mapHigh - 0.2), medium: after(t, K.mapMed - 0.2) },
  };
};

const SCALE = 1.12;

export const Kitchen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <Shell frames={Math.round(sceneDur('kitchen') * FPS)} kicker={t < K.program - 0.3 ? 'The same problem, in a kitchen' : 'The kitchen is the program'} captions={K.captions} t={t}>
      <div style={{ position: 'absolute', left: (1920 - KITCHEN_W * SCALE) / 2, top: 150, opacity: after(t, 0.3), transform: `scale(${SCALE})`, transformOrigin: 'top left' }}>
        <KitchenPic s={kitchenStory(t)} />
      </div>
    </Shell>
  );
};
