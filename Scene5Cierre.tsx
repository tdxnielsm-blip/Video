import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import manifest from '../data/vo-manifest.json';

export const Scene5Cierre: React.FC = () => {
  const seg = manifest[4];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg, #064E3B, #0F172A)', color: '#F8FAFC', padding: '80px 80px 140px', fontFamily: 'Inter, system-ui, sans-serif', justifyContent: 'center'}}>
      <Audio src={staticFile('audio/vo/S05.mp3')} />
      <h2 style={{fontSize: 54, fontWeight: 900, color: '#34D399'}}>La prevención también se compila en equipo</h2>
      <p style={{fontSize: 32, marginTop: 20}}>Usa siempre carrito auxiliar o realiza dos viajes: una mano libre en el pasamanos salva tu integridad.</p>
      <div style={{marginTop: 40, fontSize: 24, color: '#CBD5E1'}}>
        Tyler Daniel Santos Martinez · Ficha 3458816 · ADSO SENA · IbaguéTech Solutions S.A.S.
      </div>
      <div style={{position: 'absolute', bottom: 48, left: 80, right: 80, background: 'rgba(15,23,42,0.88)', padding: '14px 24px', borderRadius: 12, fontSize: 24, textAlign: 'center'}}>
        {seg.caption}
      </div>
    </AbsoluteFill>
  );
};
