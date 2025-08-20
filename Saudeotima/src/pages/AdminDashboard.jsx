// Dashboard administrativo
import React from 'react';

import Relatorios from '../features/Relatorios';
import PagamentoLead from '../features/PagamentoLead';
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


function AdminDashboard() {
  return (
    <div style={{ display: 'flex', background: '#f4f6fb', minHeight: '100vh' }}>
      <MenuLateral tipo="admin" />
      <main style={{ marginLeft: 240, padding: '40px 5vw', width: '100%' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#1976d2', marginBottom: 16 }}>Painel Administrativo</h1>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
            {/* Card Pagamento de Lead */}
            <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
              <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Cobrança de Lead Médico</h3>
              <PagamentoLead />
            </div>
          {/* Card Gestão de Usuários */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Gestão de Usuários</h3>
            <ul>
              <li>Usuários ativos: 120</li>
              <li>Médicos cadastrados: 15</li>
            </ul>
            <a href="/usuarios"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Gerenciar usuários</button></a>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, justifyContent: 'flex-start' }}>
              <a href="/cadastro"><button style={{ background: '#43a047', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 12px', fontWeight: 500, fontSize: 15, cursor: 'pointer', flex: '1 1 140px', minWidth: 120 }}>Cadastrar Usuário</button></a>
              <a href="/cadastro-medico"><button style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 12px', fontWeight: 500, fontSize: 15, cursor: 'pointer', flex: '1 1 140px', minWidth: 120 }}>Cadastrar Médico</button></a>
              <a href="/cadastro-paciente"><button style={{ background: '#1565c0', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 12px', fontWeight: 500, fontSize: 15, cursor: 'pointer', flex: '1 1 140px', minWidth: 120 }}>Cadastrar Paciente</button></a>
              <a href="/cadastro-admin"><button style={{ background: '#fbc02d', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 12px', fontWeight: 500, fontSize: 15, cursor: 'pointer', flex: '1 1 140px', minWidth: 120 }}>Cadastrar Admin</button></a>
            </div>
          </div>
          {/* Card Estatísticas */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Estatísticas</h3>
            <ul>
              <li>Consultas realizadas: 320</li>
              <li>Exames importados: 210</li>
            </ul>
            <a href="/estatisticas"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver estatísticas</button></a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Relatórios */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Relatórios</h3>
            <Relatorios />
            <a href="/relatorios"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver relatórios</button></a>
          </div>
          {/* Card Histórico */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Histórico</h3>
            <HistoricoMedico />
            <a href="/historico"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver histórico</button></a>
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
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Recomendações */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Recomendações</h3>
            <RecomendacoesMedicas />
          </div>
          {/* Card Chat */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Chat</h3>
            <a href="/chat"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Abrir chat</button></a>
          </div>
        </div>
        <div style={{ marginTop: 40 }}>
          <NotificacoesSistema />
        </div>
        <div style={{ marginTop: 40 }}>
          <PermissoesSistema user={{ type: 'admin' }} />
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
