// Página de perfil do usuário
import React from 'react';
import MenuLateral from '../layout/MenuLateral';
import PerfilPaciente from '../features/PerfilPaciente';

export default function PerfilPage() {
  return (
    <div style={{ display: 'flex', background: '#f4f6fb', minHeight: '100vh' }}>
      <MenuLateral tipo="usuario" />
      <main style={{ marginLeft: 240, padding: '40px 5vw', width: '100%' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: '#1976d2', marginBottom: 24 }}>Perfil do Usuário</h2>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 40, maxWidth: 480, margin: '0 auto' }}>
          <PerfilPaciente />
        </div>
      </main>
    </div>
  );
}
