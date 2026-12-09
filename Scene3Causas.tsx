import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import manifest from '../data/vo-manifest.json';

export const Scene3Causas: React.FC = () => {
  const seg = manifest[2];
  return (
    <AbsoluteFill style={{background: '#1E293B', color: '#F8FAFC', padding: '80px 80px 140px', fontFamily: 'Inter, system-ui, sans-serif'}}>
      <Audio src={staticFile('audio/vo/S03.mp3')} />
      <h2 style={{fontSize: 46, color: '#F59E0B', fontWeight: 800}}>Análisis de Causas Raíz (5 Porqués · Ishikawa)</h2>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: 32, fontSize: 26}}>
        <div style={{background: 'rgba(239,68,68,0.12)', padding: 26, borderRadius: 14, border: '1px solid #EF4444'}}>
          <h3 style={{color: '#FCA5A5', marginTop: 0}}>Causas Inmediatas</h3>
          <p><strong>Acto subestándar:</strong> Bajar escaleras cargando dos equipos simultáneamente sin usar el pasamanos.</p>
          <p><strong>Condición subestándar:</strong> Escalones lisos sin cinta antideslizante y sin ayuda mecánica.</p>
        </div>
        <div style={{background: 'rgba(59,130,246,0.12)', padding: 26, borderRadius: 14, border: '1px solid #3B82F6'}}>
          <h3 style={{color: '#93C5FD', marginTop: 0}}>Causas Básicas</h3>
          <p><strong>Factor del trabajo:</strong> Inexistencia de protocolo de traslado de hardware entre pisos ni carritos rodantes.</p>
          <p><strong>Factor personal:</strong> Exceso de confianza y afán por pruebas en laboratorio.</p>
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 48, left: 80, right: 80, background: 'rgba(15,23,42,0.88)', padding: '14px 24px', borderRadius: 12, fontSize: 24, textAlign: 'center'}}>
        {seg.caption}
      </div>
    </AbsoluteFill>
  );
};
