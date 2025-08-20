
import React, { useState, useEffect } from 'react';
import { FaStethoscope, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const DiagnosticoIA = () => {
  const [sintomas, setSintomas] = useState('');
  const [exames, setExames] = useState('');
  useEffect(() => {
    const anamneseSalva = localStorage.getItem('anamnese') || '';
    const examesSalvos = localStorage.getItem('exames') || '';
    if (anamneseSalva && !sintomas) setSintomas(anamneseSalva);
    if (examesSalvos && !exames) setExames(examesSalvos);
    // eslint-disable-next-line
  }, []);
  const [diagnostico, setDiagnostico] = useState('');
  const [especialidade, setEspecialidade] = useState('');
  const [suplementos, setSuplementos] = useState('');
  const [recomendacao, setRecomendacao] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  const handleDiagnostico = async () => {
    setErro('');
    if (!sintomas.trim() && !exames.trim()) {
      setErro('Descreva sintomas ou exames para diagnóstico.');
      return;
    }
    setLoading(true);
    const sexo = localStorage.getItem('sexo') || '';
  const prompt = `Paciente apresenta os seguintes sintomas: ${sintomas}. Exames clínicos: ${exames}. Sexo: ${sexo}. Gere um diagnóstico médico detalhado, indique a especialidade médica recomendada e forneça uma lista de suplementos alimentares e nutricionais que possam auxiliar e dar suporte ao tratamento, detalhando o motivo de cada recomendação.`;
    try {
      const response = await fetch('http://localhost:5000/api/diagnostico', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      // Separar diagnóstico, especialidade e suplementos
      let texto = data.resultado || '';
      let diag = texto;
      let recomendacao = '';
      let especialidade = '';
      let suplementos = '';
      if (texto.includes('Recomendação:')) {
        [diag, recomendacao] = texto.split('Recomendação:');
      }
      if (texto.includes('Especialidade recomendada:')) {
        [, especialidade] = texto.split('Especialidade recomendada:');
        especialidade = especialidade.split('\n')[0].trim();
      }
      if (texto.includes('Suplementos indicados:')) {
        [, suplementos] = texto.split('Suplementos indicados:');
        suplementos = suplementos.split('\n')[0].trim();
      }
      setDiagnostico(diag.trim());
      setRecomendacao(recomendacao.trim());
      setEspecialidade(especialidade);
      setSuplementos(suplementos);
      localStorage.setItem('diagnostico', diag.trim());
      localStorage.setItem('recomendacao', recomendacao.trim());
      localStorage.setItem('especialidade', especialidade);
      localStorage.setItem('suplementos', suplementos);
    } catch (err) {
      setErro('Erro ao obter diagnóstico. Tente novamente.');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0002' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#1976d2', fontWeight: 700 }}><FaStethoscope /> Diagnóstico Inteligente</h2>
      <label style={{ fontWeight: 500, marginTop: 24, display: 'block' }} htmlFor="sintomas">Sintomas do paciente:</label>
      <textarea
        id="sintomas"
        value={sintomas}
        onChange={e => setSintomas(e.target.value)}
        rows={3}
        style={{ width: '100%', marginTop: 8, borderRadius: 8, border: '1px solid #1976d2', padding: 12, fontSize: 16 }}
        placeholder="Ex: febre, dor de cabeça, tosse..."
      />
      <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>
        {sintomas ? 'Sintomas preenchidos automaticamente.' : 'Preencha manualmente ou realize a anamnese.'}
      </div>
      <label style={{ fontWeight: 500, marginTop: 18, display: 'block' }} htmlFor="exames">Exames clínicos:</label>
      <textarea
        id="exames"
        value={exames}
        onChange={e => setExames(e.target.value)}
        rows={2}
        style={{ width: '100%', marginTop: 8, borderRadius: 8, border: '1px solid #1976d2', padding: 12, fontSize: 16 }}
        placeholder="Ex: hemograma normal, PCR elevado..."
      />
      <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>
        {exames ? 'Exames preenchidos automaticamente.' : 'Preencha manualmente ou faça upload de exames.'}
      </div>
      {erro && <div style={{ color: '#d32f2f', marginTop: 8, fontWeight: 500 }}><FaExclamationTriangle style={{ marginRight: 4 }} /> {erro}</div>}
      <button
        onClick={handleDiagnostico}
        disabled={loading}
        style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}
      >
        {loading ? 'Consultando IA...' : 'Solicitar Diagnóstico'}
      </button>
      {diagnostico && (
        <div style={{ marginTop: 32, padding: 24, background: '#e3f2fd', borderRadius: 12, boxShadow: '0 2px 8px #1976d233' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#43a047', fontWeight: 600, fontSize: 18 }}><FaCheckCircle /> {diagnostico}</div>
          <div style={{ marginTop: 12, color: '#1565c0', fontWeight: 500 }}>{recomendacao}</div>
          {especialidade && <div style={{ marginTop: 12, color: '#1976d2', fontWeight: 500 }}>Especialidade: {especialidade}</div>}
          {suplementos && <div style={{ marginTop: 12, color: '#388e3c', fontWeight: 500 }}>Suplementos: {suplementos}</div>}
        </div>
      )}
    </div>
  );
};

export default DiagnosticoIA;