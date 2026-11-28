/**
 * Core skills intro — module 2's intro video (section intro, SCRIPT.md).
 *   want (the Basic GPIO button and LED, grown: short / long press, the board says what it saw)
 *     → what (core skills = the everyday tools of ESP-IDF) → map (five theory videos · the build)
 *     → needs → go
 * Picture and soundtrack are both driven by ./core-skills-intro/timeline.ts.
 */
import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { SCENE_COMPONENTS } from './core-skills-intro/Scenes';
import { FPS, INTRO_FRAMES, sceneDur, SCENES, sceneStart } from './core-skills-intro/timeline';

export const CORE_SKILLS_INTRO_FRAMES = INTRO_FRAMES;

export const CoreSkillsIntro: React.FC = () => (
  <>
    <Audio src={staticFile('core-skills-intro/mix.wav')} />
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
