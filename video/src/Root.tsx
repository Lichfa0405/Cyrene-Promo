import React from 'react';
import { Composition } from 'remotion';
import { CyreneTeaser } from './CyreneTeaser';
import { DURATION, FPS, HEIGHT, WIDTH } from './timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CyreneTeaser"
      component={CyreneTeaser}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
