import { registerRoot, Composition } from 'remotion';
import React from 'react';
import { VideoFinal } from './VideoFinal';

export const RemotionRoot: React.FC = () => (
  <Composition id="VideoFinal" component={VideoFinal} durationInFrames={1920} fps={30} width={1920} height={1080} />
);
registerRoot(RemotionRoot);
