// Página de configurações do sistema
import React from 'react';
import MenuLateral from '../layout/MenuLateral';
import ConfiguracoesSistema from '../features/ConfiguracoesSistema';

export default function ConfiguracoesPage() {
  return (
    <div style={{ display: 'flex' }}>
      <MenuLateral tipo="usuario" />
      <main style={{ marginLeft: 240, padding: 32, width: '100%' }}>
        <h2>Configurações</h2>
        <ConfiguracoesSistema />
      </main>
    </div>
  );
}
