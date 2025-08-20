// Componente de agendamento estilo SaudePlena
import React, { useState } from 'react';
import { FaCalendarAlt, FaUserMd, FaClock, FaCheckCircle } from 'react-icons/fa';

const ESPECIALIDADES = [
  'Clínico Geral',
  'Cardiologia',
  'Dermatologia',
  'Pediatria',
  'Ortopedia',
];
const MEDICOS = {
  'Clínico Geral': ['Dr. Ana Silva', 'Dr. João Souza'],
  'Cardiologia': ['Dr. Carlos Lima'],
  'Dermatologia': ['Dra. Paula Mendes'],
  'Pediatria': ['Dra. Fernanda Costa'],
  'Ortopedia': ['Dr. Roberto Alves'],
};
const HORARIOS = ['08:00', '09:00', '10:00', '14:00', '15:00', '16:00'];

export default function Agendamento() {
  const [especialidade, setEspecialidade] = useState('');
  const [medico, setMedico] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [status, setStatus] = useState('');
  const [agendamentos, setAgendamentos] = useState([]);
  const [erro, setErro] = useState('');

  const handleAgendar = () => {
    setErro('');
    if (!especialidade || !medico || !data || !hora) {
      setErro('Preencha todos os campos.');
      return;
    }
    const novo = { especialidade, medico, data, hora };
    setAgendamentos([...agendamentos, novo]);
    setStatus('Consulta agendada com sucesso!');
    setEspecialidade('');
    setMedico('');
    setData('');
    setHora('');
    setTimeout(() => setStatus(''), 2000);
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0002' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#1976d2', fontWeight: 700 }}><FaCalendarAlt /> Agendar Consulta</h2>
      <label style={{ fontWeight: 500, marginTop: 18 }}>Especialidade:</label>
      <select value={especialidade} onChange={e => { setEspecialidade(e.target.value); setMedico(''); }} style={{ width: '100%', marginBottom: 8, padding: 8, borderRadius: 8, border: '1px solid #1976d2' }}>
        <option value="">Selecione</option>
        {ESPECIALIDADES.map(es => <option key={es} value={es}>{es}</option>)}
      </select>
      <label style={{ fontWeight: 500 }}>Médico:</label>
      <select value={medico} onChange={e => setMedico(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8, borderRadius: 8, border: '1px solid #1976d2' }} disabled={!especialidade}>
        <option value="">Selecione</option>
        {especialidade && MEDICOS[especialidade].map(m => <option key={m} value={m}>{m}</option>)}
      </select>
      <label style={{ fontWeight: 500 }}>Data:</label>
      <input type="date" value={data} onChange={e => setData(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8, borderRadius: 8, border: '1px solid #1976d2' }} />
      <label style={{ fontWeight: 500 }}>Horário:</label>
      <select value={hora} onChange={e => setHora(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8, borderRadius: 8, border: '1px solid #1976d2' }}>
        <option value="">Selecione</option>
        {HORARIOS.map(h => <option key={h} value={h}>{h}</option>)}
      </select>
      <button onClick={handleAgendar} style={{ width: '100%', padding: 12, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16, marginTop: 8 }}>Agendar</button>
      {erro && <div style={{ color: '#d32f2f', marginTop: 8, fontWeight: 500 }}>{erro}</div>}
      {status && <div style={{ color: '#43a047', marginTop: 8, fontWeight: 500 }}><FaCheckCircle /> {status}</div>}
      {agendamentos.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <h3 style={{ color: '#1565c0', fontWeight: 600, fontSize: 18 }}>Consultas Agendadas</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {agendamentos.map((a, i) => (
              <li key={i} style={{ background: '#e3f2fd', borderRadius: 8, padding: 12, marginBottom: 8, boxShadow: '0 2px 8px #1976d233', display: 'flex', alignItems: 'center', gap: 12 }}>
                <FaUserMd style={{ color: '#1976d2' }} />
                <span><b>{a.medico}</b> ({a.especialidade})</span>
                <FaCalendarAlt style={{ marginLeft: 12, color: '#1565c0' }} />
                <span>{a.data}</span>
                <FaClock style={{ marginLeft: 12, color: '#1565c0' }} />
                <span>{a.hora}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}