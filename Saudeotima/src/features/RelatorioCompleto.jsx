// Relatório consolidado do usuário: anamnese, exames, diagnóstico, especialidade, suplementos, médicos
import React from 'react';
import ExportarRelatorioPDF from './ExportarRelatorioPDF';

export default function RelatorioCompleto() {
  const nome = localStorage.getItem('nome') || '';
  const sexo = localStorage.getItem('sexo') || '';
  const idade = localStorage.getItem('idade') || '';
  const anamnese = localStorage.getItem('anamnese') || '';
  const exames = localStorage.getItem('exames') || '';
  const diagnostico = localStorage.getItem('diagnostico') || '';
  const recomendacao = localStorage.getItem('recomendacao') || '';
  const especialidade = localStorage.getItem('especialidade') || '';
  const suplementos = localStorage.getItem('suplementos') || '';
  // Médicos indicados: simulação
  const medicos = [
    { nome: 'Dr. João Silva', especialidade: 'Clínico Geral', cidade: 'São Paulo' },
    { nome: 'Dra. Maria Souza', especialidade: 'Ginecologia', cidade: 'Rio de Janeiro' }
  ];

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0002' }}>
      <h2 style={{ color: '#1976d2', fontWeight: 700 }}>Relatório Completo do Usuário</h2>
      <div style={{ marginBottom: 18 }}><strong>Nome:</strong> {nome} &nbsp; <strong>Sexo:</strong> {sexo} &nbsp; <strong>Idade:</strong> {idade}</div>
      <h3 style={{ color: '#1565c0' }}>Anamnese</h3>
      <div style={{ marginBottom: 18 }}>{anamnese || 'Não preenchida.'}</div>
      <h3 style={{ color: '#1565c0' }}>Exames</h3>
      <div style={{ marginBottom: 18 }}>{exames || 'Não enviados.'}</div>
      <h3 style={{ color: '#1565c0' }}>Diagnóstico IA</h3>
      <div style={{ marginBottom: 18 }}>{diagnostico || 'Não gerado.'}</div>
      <h3 style={{ color: '#1565c0' }}>Recomendações</h3>
      <div style={{ marginBottom: 18 }}>{recomendacao || 'Não disponível.'}</div>
      <h3 style={{ color: '#1565c0' }}>Especialidade Médica Recomendada</h3>
      <div style={{ marginBottom: 18 }}>{especialidade || 'Não definida.'}</div>
  <h3 style={{ color: '#1565c0' }}>Suplementação para Suporte ao Tratamento</h3>
  <div style={{ marginBottom: 18 }}>{suplementos || 'Nenhuma suplementação recomendada.'}</div>
      <h3 style={{ color: '#1565c0' }}>Médicos Indicados</h3>
      <ul>
        {medicos.map((m, i) => (
          <li key={i}><strong>{m.nome}</strong> - {m.especialidade} ({m.cidade})</li>
        ))}
      </ul>
      <ExportarRelatorioPDF />
    </div>
  );
}
