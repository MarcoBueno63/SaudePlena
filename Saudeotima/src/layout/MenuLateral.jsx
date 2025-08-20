// Menu lateral inspirado no SaudePlena
import React from 'react';
import { Link } from 'react-router-dom';

export default function MenuLateral({ tipo }) {
  // Itens do menu por tipo de usuário
  const menus = {
    usuario: [
      { to: '/usuario', label: 'Dashboard' },
      { to: '/perfil', label: 'Perfil' },
  { to: '/anamnese', label: 'Anamnese IA' },
  { to: '/diagnostico', label: 'Diagnóstico IA' },
      { to: '/agendamento', label: 'Agendar Consulta' },
      { to: '/exames', label: 'Exames' },
      { to: '/chat', label: 'Chat' },
      { to: '/historico', label: 'Histórico' },
      { to: '/recomendacoes', label: 'Recomendacoes' },
      { to: '/configuracoes', label: 'Configuracoes' },
      { to: '/seguranca', label: 'Seguranca' },
  { to: '/relatorio', label: 'Relatório Completo' },
  { to: '/logout', label: 'Sair' }
    ],
    medico: [
      { to: '/medico', label: 'Dashboard Médico' },
      { to: '/pacientes', label: 'Pacientes' },
      { to: '/consultas', label: 'Consultas' },
      { to: '/exames', label: 'Exames' },
      { to: '/relatorios', label: 'Relatorios' },
      { to: '/chat-medico', label: 'Chat' },
      { to: '/configuracoes-medico', label: 'Configuracoes' },
      { to: '/seguranca-medico', label: 'Seguranca' },
      { to: '/logout', label: 'Sair' }
    ],
    admin: [
      { to: '/admin', label: 'Dashboard Admin' },
      { to: '/usuarios', label: 'Usuários' },
      { to: '/estatisticas', label: 'Estatisticas' },
      { to: '/relatorios-admin', label: 'Relatorios' },
      { to: '/configuracoes-admin', label: 'Configuracoes' },
      { to: '/seguranca-admin', label: 'Seguranca' },
      { to: '/logout', label: 'Sair' }
    ]
  };

  return (
    <aside style={{ width: 240, background: 'linear-gradient(180deg, #1976d2 80%, #1565c0 100%)', color: '#fff', minHeight: '100vh', padding: 32, boxSizing: 'border-box', position: 'fixed', left: 0, top: 0, fontFamily: 'Segoe UI, Arial, sans-serif', boxShadow: '2px 0 12px #0002', zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
        <img src="/vite.svg" alt="Logo" style={{ width: 38, height: 38, marginRight: 12 }} />
        <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>SaudePlena</span>
      </div>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {menus[tipo || 'usuario'].map((item, i) => (
            <li key={i} style={{ marginBottom: 22 }}>
              <Link
                to={item.to}
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: 17,
                  padding: '10px 18px',
                  borderRadius: 8,
                  display: 'block',
                  transition: 'background 0.2s',
                }}
                onMouseOver={e => (e.target.style.background = '#1565c0')}
                onMouseOut={e => (e.target.style.background = 'none')}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div style={{ position: 'absolute', bottom: 24, left: 0, width: '100%', textAlign: 'center', fontSize: 13, color: '#bbdefb' }}>
        &copy; {new Date().getFullYear()} SaudePlena
      </div>
    </aside>
  );
}
