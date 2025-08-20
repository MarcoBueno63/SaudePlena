// Dashboard do usuário
import React from 'react';
import AnamneseIA from '../features/AnamneseIA';
import UploadExames from '../features/UploadExames';
import DiagnosticoIA from '../features/DiagnosticoIA';
import Agendamento from '../features/Agendamento';
import Relatorios from '../features/Relatorios';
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

function UsuarioDashboard() {
  return (
    <div style={{ display: 'flex', background: '#f4f6fb', minHeight: '100vh' }}>
      <MenuLateral tipo="usuario" />
      <main style={{ marginLeft: 240, padding: '40px 5vw', width: '100%' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#1976d2', marginBottom: 16 }}>Bem-vindo ao SaudePlena!</h1>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Perfil */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Perfil</h3>
            <PerfilPaciente />
            <a href="/perfil"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver perfil completo</button></a>
          </div>
          {/* Card Consultas */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Consultas</h3>
            <Agendamento />
            <a href="/agendamento"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Agendar nova consulta</button></a>
          </div>
          {/* Card Exames */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Exames</h3>
            <UploadExames />
            <a href="/exames"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver exames</button></a>
          </div>
          {/* Card Histórico */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Histórico</h3>
            <HistoricoMedico />
            <a href="/historico"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Ver histórico completo</button></a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Anamnese */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Anamnese Inteligente</h3>
            <a href="/anamnese"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Iniciar anamnese IA</button></a>
          </div>
          {/* Card Diagnóstico */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Diagnóstico IA</h3>
            <a href="/diagnostico"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Solicitar diagnóstico</button></a>
          </div>
          {/* Card Chat */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Chat</h3>
            <a href="/chat"><button style={{ marginTop: 18, width: '100%', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 0', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #1976d233' }}>Abrir chat</button></a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginTop: 32 }}>
          {/* Card Recomendações */}
          <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0001', padding: 32, minWidth: 280, flex: '1 1 320px', transition: 'box-shadow 0.2s', position: 'relative' }}>
            <h3 style={{ fontSize: 20, color: '#1565c0', marginBottom: 12 }}>Recomendações</h3>
            <RecomendacoesMedicas />
          </div>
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
          <Relatorios />
        </div>
        <div style={{ marginTop: 40 }}>
          <NotificacoesSistema />
        </div>
      </main>
    </div>

  );
}

export default UsuarioDashboard;
