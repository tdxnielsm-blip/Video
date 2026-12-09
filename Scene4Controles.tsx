import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import manifest from '../data/vo-manifest.json';

export const Scene4Controles: React.FC = () => {
  const seg = manifest[3];
  return (
    <AbsoluteFill style={{background: '#0F172A', color: '#F8FAFC', padding: '80px 80px 140px', fontFamily: 'Inter, system-ui, sans-serif'}}>
      <Audio src={staticFile('audio/vo/S04.mp3')} />
      <h2 style={{fontSize: 46, color: '#10B981', fontWeight: 800}}>Plan de Acción · Jerarquía de Controles</h2>
      <ul style={{fontSize: 28, lineHeight: 1.65, marginTop: 28}}>
        <li><strong>Eliminación / Sustitución:</strong> Dotar carritos rodantes con freno y maletines acolchados de hombro para trasladar equipos en viajes seguros.</li>
        <li><strong>Control de Ingeniería:</strong> Instalar cinta antideslizante fotoluminiscente en todos los escalones y revisar pasamanos continuos.</li>
        <li><strong>Control Administrativo:</strong> Política obligatoria «Una mano libre al pasamanos» y señalización NTC 1461 en descansos.</li>
        <li><strong>EPP / Calzado:</strong> Guía de calzado con suela antideslizante en jornadas presenciales.</li>
      </ul>
      <div style={{position: 'absolute', bottom: 48, left: 80, right: 80, background: 'rgba(15,23,42,0.88)', padding: '14px 24px', borderRadius: 12, fontSize: 24, textAlign: 'center'}}>
        {seg.caption}
      </div>
    </AbsoluteFill>
  );
};
