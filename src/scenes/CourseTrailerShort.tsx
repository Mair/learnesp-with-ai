/**
 * Course trailer, short cut (45–60 s, social feeds): the full trailer's scenes, driven by
 * ./course-trailer-short/timeline.ts (its own VO and cues). problem → hook → goal → why → cta
 */
import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import * as LONG from './course-trailer/timeline';
import { SCENE_COMPONENTS, TrailerTimeline, type TrailerTL } from './course-trailer/Scenes';
import * as SHORT from './course-trailer-short/timeline';

export const COURSE_TRAILER_SHORT_FRAMES = SHORT.SHORT_FRAMES;

/** the short cut's cue tables; the scenes it leaves out keep the full trailer's (never shown) */
const TL = { ...LONG, ...SHORT } as unknown as TrailerTL;

export const CourseTrailerShort: React.FC = () => (
  <TrailerTimeline value={TL}>
    <Audio src={staticFile('course-trailer-short/mix.wav')} />
    {SHORT.SCENES.map(({ id }) => {
      const C = SCENE_COMPONENTS[id];
      return (
        <Sequence key={id} from={Math.round(SHORT.sceneStart(id) * SHORT.FPS)} durationInFrames={Math.round(SHORT.sceneDur(id) * SHORT.FPS)} name={id}>
          <C />
        </Sequence>
      );
    })}
  </TrailerTimeline>
);
