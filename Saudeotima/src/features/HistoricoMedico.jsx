// Componente de histórico médico do usuário
import React from 'react';

export default function HistoricoMedico() {
  // Simulação de dados
  const historico = [
    { data: '10/08/2025', descricao: 'Consulta com Dr. João', tipo: 'consulta' },
    { data: '12/08/2025', descricao: 'Exame de sangue', tipo: 'exame' },
    { data: '15/08/2025', descricao: 'Diagnóstico IA: Quadro viral leve', tipo: 'diagnostico' }
  ];

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 16 }}>
      <h3>Histórico Médico</h3>
      <ul>
        {historico.map((h, i) => (
          <li key={i} style={{ marginBottom: 8 }}>
            <strong>{h.data}:</strong> {h.descricao} ({h.tipo})
          </li>
        ))}
      </ul>
    </div>
  );
}
