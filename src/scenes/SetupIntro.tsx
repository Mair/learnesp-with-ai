/**
 * Setup intro: the course's first video (section intro + welcome, SCRIPT.md "Section intro").
 *   welcome → what (microcontroller, ESP32) → ai → goal → steer → method → map (Setup) → needs → go
 * Picture and soundtrack are both driven by ./setup-intro/timeline.ts.
 */
import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { SCENE_COMPONENTS } from './setup-intro/Scenes';
import { FPS, INTRO_FRAMES, sceneDur, SCENES, sceneStart } from './setup-intro/timeline';

export const SETUP_INTRO_FRAMES = INTRO_FRAMES;

export const SetupIntro: React.FC = () => (
  <>
    <Audio src={staticFile('setup-intro/mix.wav')} />
    {SCENES.map(({ id }) => {
      const C = SCENE_COMPONENTS[id];
      return (
        <Sequence key={id} from={Math.round(sceneStart(id) * FPS)} durationInFrames={Math.round(sceneDur(id) * FPS)} name={id}>
          <C />
        </Sequence>
      );
    })}
  </>
);
