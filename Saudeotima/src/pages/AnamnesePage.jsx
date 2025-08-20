// Página de anamnese IA
import React from 'react';
import MenuLateral from '../layout/MenuLateral';
import AnamneseIA from '../features/AnamneseIA';

export default function AnamnesePage() {
  return (
    <div style={{ display: 'flex', background: '#f4f6fb', minHeight: '100vh' }}>
      <MenuLateral tipo="usuario" />
      <main style={{ marginLeft: 240, padding: '40px 5vw', width: '100%' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: '#1976d2', marginBottom: 24 }}>Anamnese Inteligente</h2>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 40, maxWidth: 600, margin: '0 auto' }}>
          <AnamneseIA />
        </div>
      </main>
    </div>
  );
}
