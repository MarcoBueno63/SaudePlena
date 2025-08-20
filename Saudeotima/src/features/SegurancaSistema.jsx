// Componente de segurança do sistema baseado no SaudePlena
import React from 'react';

export default function SegurancaSistema() {
  // Simulação de status de segurança
  const status = [
    'Autenticação por senha',
    'Rotas protegidas',
    'Permissões por tipo de usuário',
    'Validação de dados no cadastro',
    'Logout seguro'
  ];

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 16 }}>
      <h3>Segurança do Sistema</h3>
      <ul>
        {status.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
