import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import manifest from '../data/vo-manifest.json';

export const Scene1Caso: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = spring({frame, fps, config: {damping: 12}});
  const opacity = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const seg = manifest[0];

  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg, #0F172A, #1E293B)', color: '#F8FAFC', padding: '80px 80px 140px', fontFamily: 'Inter, system-ui, sans-serif'}}>
      <Audio src={staticFile('audio/vo/S01.mp3')} />
      <div style={{transform: `scale(${scale})`, opacity}}>
        <span style={{background: '#F59E0B', color: '#0F172A', padding: '10px 22px', borderRadius: 999, fontWeight: 800, fontSize: 22}}>
          CASO #13 DE 30 · SST TI · RES. 1401/2007
        </span>
        <h1 style={{fontSize: 56, fontWeight: 900, marginTop: 28, lineHeight: 1.15}}>
          Caída en escaleras cargando portátil y monitor sin pasamanos
        </h1>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 32, background: 'rgba(255,255,255,0.06)', padding: 28, borderRadius: 16}}>
          <div><strong>Empresa:</strong> IbaguéTech Solutions S.A.S.</div>
          <div><strong>Rol afectado:</strong> Desarrolladora de Software</div>
          <div><strong>Lugar:</strong> Escaleras Piso 2 → Lab. de Pruebas</div>
          <div><strong>Lesión:</strong> Trauma en cadera y espalda (4 escalones)</div>
        </div>
        <p style={{marginTop: 28, fontSize: 30, color: '#FBBF24', fontWeight: 700}}>
          ¿Vale la pena bajar escaleras con ambas manos ocupadas?
        </p>
      </div>
      <div style={{position: 'absolute', bottom: 48, left: 80, right: 80, background: 'rgba(15,23,42,0.88)', padding: '14px 24px', borderRadius: 12, fontSize: 24, textAlign: 'center'}}>
        {seg.caption}
      </div>
    </AbsoluteFill>
  );
};
