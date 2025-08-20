// Componente de relatórios do sistema
import React from 'react';
import jsPDF from 'jspdf';

export default function Relatorios() {
  // Simulação de dados detalhados
  const dados = {
    consultas: [
      { paciente: 'Ana Lima', medico: 'Dr. João', data: '10/08/2025', status: 'Finalizada' },
      { paciente: 'Carlos Souza', medico: 'Dra. Maria', data: '12/08/2025', status: 'Agendada' }
    ],
    exames: [
      { paciente: 'Ana Lima', exame: 'Hemograma', resultado: 'Normal', data: '09/08/2025' },
      { paciente: 'Carlos Souza', exame: 'PCR', resultado: 'Elevado', data: '11/08/2025' }
    ],
    diagnosticos: [
      { paciente: 'Ana Lima', diagnostico: 'Gripe', especialidade: 'Clínico Geral', data: '10/08/2025' },
      { paciente: 'Carlos Souza', diagnostico: 'Infecção', especialidade: 'Infectologia', data: '12/08/2025' }
    ],
    usuarios: [
      { nome: 'Ana Lima', tipo: 'Paciente', email: 'ana@email.com', telefone: '(11) 98888-3333' },
      { nome: 'Carlos Souza', tipo: 'Paciente', email: 'carlos@email.com', telefone: '(21) 97777-4444' },
      { nome: 'Dr. João', tipo: 'Médico', email: 'joao@email.com', especialidade: 'Clínico Geral', crm: '12345', telefone: '(11) 99999-1111' },
      { nome: 'Dra. Maria', tipo: 'Médico', email: 'maria@email.com', especialidade: 'Ginecologia', crm: '67890', telefone: '(21) 98888-2222' }
    ]
  };

  const exportarPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Relatórios do Sistema', 20, 20);
    doc.setFontSize(12);
    let y = 30;
    doc.text('Consultas Realizadas:', 20, y);
    y += 8;
    dados.consultas.forEach(c => {
      doc.text(`Paciente: ${c.paciente} | Médico: ${c.medico} | Data: ${c.data} | Status: ${c.status}`, 20, y);
      y += 8;
    });
    y += 8;
    doc.text('Exames Importados:', 20, y);
    y += 8;
    dados.exames.forEach(e => {
      doc.text(`Paciente: ${e.paciente} | Exame: ${e.exame} | Resultado: ${e.resultado} | Data: ${e.data}`, 20, y);
      y += 8;
    });
    y += 8;
    doc.text('Diagnósticos IA:', 20, y);
    y += 8;
    dados.diagnosticos.forEach(d => {
      doc.text(`Paciente: ${d.paciente} | Diagnóstico: ${d.diagnostico} | Especialidade: ${d.especialidade} | Data: ${d.data}`, 20, y);
      y += 8;
    });
    y += 8;
    doc.text('Usuários e Médicos:', 20, y);
    y += 8;
    dados.usuarios.forEach(u => {
      if (u.tipo === 'Médico') {
        doc.text(`Nome: ${u.nome} | Tipo: Médico | Email: ${u.email} | Especialidade: ${u.especialidade} | CRM: ${u.crm} | Telefone: ${u.telefone}`, 20, y);
      } else {
        doc.text(`Nome: ${u.nome} | Tipo: ${u.tipo} | Email: ${u.email} | Telefone: ${u.telefone}`, 20, y);
      }
      y += 8;
    });
    doc.save('relatorios-sistema.pdf');
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0002' }}>
      <h2 style={{ color: '#1976d2', fontWeight: 700 }}>Relatórios do Sistema</h2>
      <h3 style={{ color: '#1565c0' }}>Consultas Realizadas</h3>
      <ul>
        {dados.consultas.map((c, i) => (
          <li key={i}>Paciente: <strong>{c.paciente}</strong> | Médico: {c.medico} | Data: {c.data} | Status: {c.status}</li>
        ))}
      </ul>
      <h3 style={{ color: '#1565c0' }}>Exames Importados</h3>
      <ul>
        {dados.exames.map((e, i) => (
          <li key={i}>Paciente: <strong>{e.paciente}</strong> | Exame: {e.exame} | Resultado: {e.resultado} | Data: {e.data}</li>
        ))}
      </ul>
      <h3 style={{ color: '#1565c0' }}>Diagnósticos IA</h3>
      <ul>
        {dados.diagnosticos.map((d, i) => (
          <li key={i}>Paciente: <strong>{d.paciente}</strong> | Diagnóstico: {d.diagnostico} | Especialidade: {d.especialidade} | Data: {d.data} | Suplementação: {d.suplementos || 'Nenhuma recomendação.'}</li>
        ))}
      </ul>
      <h3 style={{ color: '#1565c0' }}>Usuários e Médicos</h3>
      <ul>
        {dados.usuarios.map((u, i) => (
          u.tipo === 'Médico' ? (
            <li key={i}><strong>{u.nome}</strong> | Tipo: Médico | Email: {u.email} | Especialidade: {u.especialidade} | CRM: {u.crm} | Telefone: {u.telefone}</li>
          ) : (
            <li key={i}><strong>{u.nome}</strong> | Tipo: {u.tipo} | Email: {u.email} | Telefone: {u.telefone}</li>
          )
        ))}
      </ul>
      <button onClick={exportarPDF} style={{ marginTop: 24, padding: '10px 24px', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16 }}>
        Exportar Relatórios em PDF
      </button>
    </div>
  );
}
