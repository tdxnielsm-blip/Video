import React from 'react';
import { Series } from 'remotion';
import { Scene1Caso } from './scenes/Scene1Caso';
import { Scene2Hechos } from './scenes/Scene2Hechos';
import { Scene3Causas } from './scenes/Scene3Causas';
import { Scene4Controles } from './scenes/Scene4Controles';
import { Scene5Cierre } from './scenes/Scene5Cierre';

export const VideoFinal: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={300}><Scene1Caso /></Series.Sequence>
    <Series.Sequence durationInFrames={420}><Scene2Hechos /></Series.Sequence>
    <Series.Sequence durationInFrames={450}><Scene3Causas /></Series.Sequence>
    <Series.Sequence durationInFrames={420}><Scene4Controles /></Series.Sequence>
    <Series.Sequence durationInFrames={330}><Scene5Cierre /></Series.Sequence>
  </Series>
);
