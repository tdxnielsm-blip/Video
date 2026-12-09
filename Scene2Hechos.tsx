import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import manifest from '../data/vo-manifest.json';

export const Scene2Hechos: React.FC = () => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 25], [30, 0], {extrapolateRight: 'clamp'});
  const seg = manifest[1];

  return (
    <AbsoluteFill style={{background: '#0F172A', color: '#F8FAFC', padding: '80px 80px 140px', fontFamily: 'Inter, system-ui, sans-serif'}}>
      <Audio src={staticFile('audio/vo/S02.mp3')} />
      <div style={{transform: `translateY(${y}px)`}}>
        <h2 style={{fontSize: 46, color: '#38BDF8', fontWeight: 800}}>Relato de los Hechos (Caso #13)</h2>
        <ul style={{fontSize: 30, lineHeight: 1.6, marginTop: 28}}>
          <li>Traslado de portátil + monitor secundario del Piso 2 al laboratorio de pruebas.</li>
          <li>Ambas manos ocupadas sosteniendo equipos (cero sujeción al pasamanos).</li>
          <li>Pisada en borde liso de escalón sin cinta antideslizante.</li>
          <li>Pérdida de equilibrio y caída rodando 4 escalones: trauma en cadera y espalda.</li>
        </ul>
      </div>
      <div style={{position: 'absolute', bottom: 48, left: 80, right: 80, background: 'rgba(15,23,42,0.88)', padding: '14px 24px', borderRadius: 12, fontSize: 24, textAlign: 'center'}}>
        {seg.caption}
      </div>
    </AbsoluteFill>
  );
};
