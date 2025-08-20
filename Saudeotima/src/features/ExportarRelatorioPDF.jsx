// Exporta o relatório completo do usuário em PDF
import React from 'react';
import jsPDF from 'jspdf';

export default function ExportarRelatorioPDF() {
  const gerarPDF = () => {
    const nome = localStorage.getItem('nome') || '';
    const sexo = localStorage.getItem('sexo') || '';
    const idade = localStorage.getItem('idade') || '';
    const anamnese = localStorage.getItem('anamnese') || '';
    const exames = localStorage.getItem('exames') || '';
    const diagnostico = localStorage.getItem('diagnostico') || '';
    const recomendacao = localStorage.getItem('recomendacao') || '';
    const especialidade = localStorage.getItem('especialidade') || '';
    const suplementos = localStorage.getItem('suplementos') || '';
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Relatório Completo do Usuário', 20, 20);
    doc.setFontSize(12);
    doc.text(`Nome: ${nome}`, 20, 30);
    doc.text(`Sexo: ${sexo}`, 20, 38);
    doc.text(`Idade: ${idade}`, 20, 46);
    doc.text('Anamnese:', 20, 56);
    doc.text(anamnese, 20, 64);
    doc.text('Exames:', 20, 74);
    doc.text(exames, 20, 82);
    doc.text('Diagnóstico IA:', 20, 92);
    doc.text(diagnostico, 20, 100);
    doc.text('Recomendações:', 20, 110);
    doc.text(recomendacao, 20, 118);
    doc.text('Especialidade Médica Recomendada:', 20, 128);
    doc.text(especialidade, 20, 136);
    doc.text('Suplementos Indicados:', 20, 146);
    doc.text(suplementos, 20, 154);
    doc.save('relatorio-completo.pdf');
  };

  return (
    <button onClick={gerarPDF} style={{ marginTop: 24, padding: '10px 24px', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16 }}>
      Exportar Relatório em PDF
    </button>
  );
}
