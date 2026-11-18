/**
 * Course trailer: a promo for the survey and social posts (not in the course order).
 *   hook → goal → why → look → parts → plan → cta
 * Picture and soundtrack are both driven by ./course-trailer/timeline.ts.
 */
import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { SCENE_COMPONENTS } from './course-trailer/Scenes';
import { FPS, sceneDur, SCENES, sceneStart, TRAILER_FRAMES } from './course-trailer/timeline';

export const COURSE_TRAILER_FRAMES = TRAILER_FRAMES;

export const CourseTrailer: React.FC = () => (
  <>
    <Audio src={staticFile('course-trailer/mix.wav')} />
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
