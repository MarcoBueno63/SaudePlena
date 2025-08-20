// Página de recomendações médicas
import React from 'react';
import MenuLateral from '../layout/MenuLateral';
import RecomendacoesMedicas from '../features/RecomendacoesMedicas';

export default function RecomendacoesPage() {
  return (
    <div style={{ display: 'flex' }}>
      <MenuLateral tipo="usuario" />
      <main style={{ marginLeft: 240, padding: 32, width: '100%' }}>
        <h2>Recomendações Médicas</h2>
        <RecomendacoesMedicas />
      </main>
    </div>
  );
}
