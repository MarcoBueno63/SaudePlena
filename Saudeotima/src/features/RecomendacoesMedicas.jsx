// Componente de recomendações médicas baseado no SaudePlena
import React from 'react';

export default function RecomendacoesMedicas() {
  // Simulação de recomendações
  const recomendacoes = [
    'Mantenha uma alimentação equilibrada',
    'Pratique atividades físicas regularmente',
    'Realize exames preventivos',
    'Evite automedicação',
    'Procure um profissional em caso de sintomas persistentes'
  ];

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 16 }}>
      <h3>Recomendações Médicas</h3>
      <ul>
        {recomendacoes.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  );
}
