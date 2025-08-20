// Página de segurança do sistema
import React from 'react';
import MenuLateral from '../layout/MenuLateral';
import SegurancaSistema from '../features/SegurancaSistema';

export default function SegurancaPage() {
  return (
    <div style={{ display: 'flex' }}>
      <MenuLateral tipo="usuario" />
      <main style={{ marginLeft: 240, padding: 32, width: '100%' }}>
        <h2>Segurança</h2>
        <SegurancaSistema />
      </main>
    </div>
  );
}
