// Relatório de agendamentos para o painel do médico
import React, { useState } from 'react';
import { FaCalendarAlt, FaUserMd, FaClock } from 'react-icons/fa';

// Simulação de histórico de agendamentos
const agendamentos = [
  { paciente: 'Ana Lima', medico: 'Dr. João Souza', especialidade: 'Clínico Geral', data: '18/08/2025', hora: '09:00' },
  { paciente: 'Carlos Souza', medico: 'Dra. Paula Mendes', especialidade: 'Dermatologia', data: '19/08/2025', hora: '14:00' },
  { paciente: 'Maria Oliveira', medico: 'Dr. Carlos Lima', especialidade: 'Cardiologia', data: '20/08/2025', hora: '10:00' },
  { paciente: 'João Pedro', medico: 'Dr. João Souza', especialidade: 'Clínico Geral', data: '21/08/2025', hora: '11:00' },
  { paciente: 'Fernanda Costa', medico: 'Dra. Paula Mendes', especialidade: 'Dermatologia', data: '22/08/2025', hora: '15:00' },
  { paciente: 'Lucas Silva', medico: 'Dr. Carlos Lima', especialidade: 'Cardiologia', data: '23/08/2025', hora: '08:00' }
];


export default function RelatorioAgendamentos({ modoCalendario }) {
  const [showCalendar, setShowCalendar] = useState(modoCalendario || false);
  const [selectedDate, setSelectedDate] = useState(null);

  // Função para formatar data para comparar
  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR');
  };

  // Agendamentos do dia selecionado
  const agendamentosDia = selectedDate
    ? agendamentos.filter(a => a.data === formatDate(selectedDate))
    : [];

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0002' }}>
      <h2 style={{ color: '#1976d2', fontWeight: 700, marginBottom: 18 }}>Histórico de Agendamentos</h2>
      {showCalendar && (
        <div style={{ marginBottom: 24 }}>
          <Calendar
            onClickDay={setSelectedDate}
            tileContent={({ date }) => {
              const dataStr = date.toLocaleDateString('pt-BR');
              const ags = agendamentos.filter(a => a.data === dataStr);
              return ags.length > 0 ? (
                <span style={{ color: '#1976d2', fontWeight: 700 }}>•</span>
              ) : null;
            }}
          />
        </div>
      )}
      {selectedDate ? (
        <div>
          <h3 style={{ color: '#1565c0', marginBottom: 12 }}>Agendas de {formatDate(selectedDate)}</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {agendamentosDia.length === 0 ? (
              <li style={{ color: '#888', fontStyle: 'italic' }}>Nenhuma consulta agendada para este dia.</li>
            ) : (
              agendamentosDia.map((a, i) => (
                <li key={i} style={{ background: '#e3f2fd', borderRadius: 8, padding: 16, marginBottom: 12, boxShadow: '0 2px 8px #1976d233', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <FaUserMd style={{ color: '#1976d2' }} />
                  <span><b>{a.paciente}</b> | Médico: <b>{a.medico}</b> ({a.especialidade})</span>
                  <FaCalendarAlt style={{ marginLeft: 12, color: '#1565c0' }} />
                  <span>{a.data}</span>
                  <FaClock style={{ marginLeft: 12, color: '#1565c0' }} />
                  <span>{a.hora}</span>
                </li>
              ))
            )}
          </ul>
          <button
            style={{ marginTop: 12, background: '#e53935', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}
            onClick={() => setSelectedDate(null)}
          >Voltar ao histórico completo</button>
        </div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {agendamentos.length === 0 ? (
            <li style={{ color: '#888', fontStyle: 'italic' }}>Nenhuma consulta agendada.</li>
          ) : (
            agendamentos.map((a, i) => (
              <li key={i} style={{ background: '#e3f2fd', borderRadius: 8, padding: 16, marginBottom: 12, boxShadow: '0 2px 8px #1976d233', display: 'flex', alignItems: 'center', gap: 16 }}>
                <FaUserMd style={{ color: '#1976d2' }} />
                <span><b>{a.paciente}</b> | Médico: <b>{a.medico}</b> ({a.especialidade})</span>
                <FaCalendarAlt style={{ marginLeft: 12, color: '#1565c0' }} />
                <span>{a.data}</span>
                <FaClock style={{ marginLeft: 12, color: '#1565c0' }} />
                <span>{a.hora}</span>
              </li>
            ))
          )}
        </ul>
      )}
      {!modoCalendario && (
        <button
          style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}
          onClick={() => setShowCalendar(v => !v)}
        >
          {showCalendar ? 'Fechar calendário histórico' : 'Ver calendário histórico'}
        </button>
      )}
    </div>
  );
}
