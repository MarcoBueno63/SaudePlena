// Dashboard do médico
import React, { useState } from 'react';

import Relatorios from '../features/Relatorios';
import RelatorioAgendamentos from '../features/RelatorioAgendamentos';
import RelatoriosExames from '../features/RelatoriosExames';
import Agendamento from '../features/Agendamento';
import UploadExames from '../features/UploadExames';
import NotificacoesSistema from '../features/NotificacoesSistema';
import HistoricoMedico from '../features/HistoricoMedico';
import PerfilPaciente from '../features/PerfilPaciente';
import ChatIA from '../features/ChatIA';
import MenuLateral from '../layout/MenuLateral';
import MenuPrincipal from '../features/MenuPrincipal';
import PermissoesSistema from '../features/PermissoesSistema';
import RecomendacoesMedicas from '../features/RecomendacoesMedicas';
import ConfiguracoesSistema from '../features/ConfiguracoesSistema';
import SegurancaSistema from '../features/SegurancaSistema';


function MedicoDashboard() {

  const [mostrarRelatorioExames, setMostrarRelatorioExames] = useState(false);
  const [mostrarRelatorioConsultas, setMostrarRelatorioConsultas] = useState(false);

  return (
    <div style={{ display: 'flex', background: '#f4f6fb', minHeight: '100vh' }}>
      <MenuLateral tipo="medico" />
      <main style={{ marginLeft: 240, padding: '40px 5vw', width: '100%' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#1976d2', marginBottom: 16 }}>Painel do Médico</h1>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Consultas */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Consultas</h3>
            <RelatorioAgendamentos />
            <button
              style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}
              onClick={() => setMostrarRelatorioConsultas((v) => !v)}
            >
              {mostrarRelatorioConsultas ? 'Ocultar relatório de consultas' : 'Ver todas as consultas'}
            </button>
          </div>
          {/* Card Exames */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Exames</h3>
            <UploadExames />
            <button
              style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}
              onClick={() => setMostrarRelatorioExames((v) => !v)}
            >
              {mostrarRelatorioExames ? 'Ocultar relatório de exames' : 'Ver exames recebidos'}
            </button>
          </div>
          {/* Card Pacientes */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Pacientes</h3>
            <PerfilPaciente />
            <a href="/pacientes"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver lista de pacientes</button></a>
          </div>
        </div>
        {/* Relatório de Consultas Agendadas */}
        {mostrarRelatorioConsultas && (
          <div id="relatorio-consultas" style={{ marginTop: 32, position: 'relative' }}>
            <button
              style={{ position: 'absolute', top: 12, right: 12, background: '#e53935', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 600, fontSize: 14, cursor: 'pointer', zIndex: 2 }}
              onClick={() => setMostrarRelatorioConsultas(false)}
            >
              Fechar relatório
            </button>
            <RelatorioAgendamentos modoCalendario />
          </div>
        )}
        {mostrarRelatorioExames && (
          <div id="relatorio-exames" style={{ marginTop: 32, position: 'relative' }}>
            <button
              style={{ position: 'absolute', top: 12, right: 12, background: '#e53935', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 600, fontSize: 14, cursor: 'pointer', zIndex: 2 }}
              onClick={() => setMostrarRelatorioExames(false)}
            >
              Fechar relatório
            </button>
            <RelatoriosExames />
          </div>
        )}
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Histórico */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Histórico</h3>
            <HistoricoMedico />
            <a href="/historico"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver histórico</button></a>
          </div>
          {/* Card Relatórios */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Relatórios</h3>
            <Relatorios />
            <a href="/relatorios"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver relatórios</button></a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Chat */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Chat</h3>
            <a href="/chat"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Abrir chat</button></a>
          </div>
          {/* Card Recomendações */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Recomendações</h3>
            <RecomendacoesMedicas />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Configurações */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Configurações</h3>
            <ConfiguracoesSistema />
          </div>
          {/* Card Segurança */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Segurança</h3>
            <SegurancaSistema />
          </div>
        </div>
        <div style={{ marginTop: 40 }}>
          <NotificacoesSistema />
        </div>
        <div style={{ marginTop: 40 }}>
          <PermissoesSistema user={{ type: 'medico' }} />
        </div>
      </main>
    </div>
  );
}

export default MedicoDashboard;
