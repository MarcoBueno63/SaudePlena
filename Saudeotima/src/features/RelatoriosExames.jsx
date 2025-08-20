// Relatório de exames recebidos para o painel do médico
import React from 'react';
import jsPDF from 'jspdf';

export default function RelatoriosExames() {
  // Simulação de exames recebidos
  const exames = [
    { paciente: 'Ana Lima', exame: 'Hemograma', resultado: 'Normal', data: '09/08/2025' },
    { paciente: 'Carlos Souza', exame: 'PCR', resultado: 'Elevado', data: '11/08/2025' }
  ];

  const exportarPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Relatório de Exames Recebidos', 20, 20);
    doc.setFontSize(12);
    let y = 30;
    exames.forEach(e => {
      doc.text(`Paciente: ${e.paciente} | Exame: ${e.exame} | Resultado: ${e.resultado} | Data: ${e.data}`, 20, y);
      y += 8;
    });
    doc.save('relatorio-exames.pdf');
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 24, background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0002' }}>
      <h2 style={{ color: '#1976d2', fontWeight: 700 }}>Exames Recebidos</h2>
      <ul>
        {exames.map((e, i) => (
          <li key={i}>Paciente: <strong>{e.paciente}</strong> | Exame: {e.exame} | Resultado: {e.resultado} | Data: {e.data}</li>
        ))}
      </ul>
      <button onClick={exportarPDF} style={{ marginTop: 24, padding: '10px 24px', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16 }}>
        Exportar Exames em PDF
      </button>
    </div>
  );
}
