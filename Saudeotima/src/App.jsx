import Relatorios from './features/Relatorios';
import ConfiguracoesPage from './pages/ConfiguracoesPage';
import RecomendacoesPage from './pages/RecomendacoesPage';
import SegurancaPage from './pages/SegurancaPage';
// App principal com rotas e contexto de autenticação
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import UsuarioDashboard from './pages/UsuarioDashboard';
import MedicoDashboard from './pages/MedicoDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PerfilPage from './pages/PerfilPage';
import AnamnesePage from './pages/AnamnesePage';
import ExamesPage from './pages/ExamesPage';
import HistoricoPage from './pages/HistoricoPage';
import ChatPage from './pages/ChatPage';
import CadastroUsuario from './features/CadastroUsuario';
import CadastroMedico from './features/CadastroMedico';
import CadastroPaciente from './features/CadastroPaciente';
import CadastroAdmin from './features/CadastroAdmin';
import AgendamentoPage from './pages/AgendamentoPage';
import Agendamento from './features/Agendamento';
import PacientesPage from './pages/PacientesPage';
import DiagnosticoIA from './features/DiagnosticoIA';
import RelatorioCompleto from './features/RelatorioCompleto';

function PrivateRoute({ children, tipo }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (tipo && user.type !== tipo) return <Navigate to="/login" />;
  return children;
}

import { useNavigate } from 'react-router-dom';
import MenuPrincipal from './features/MenuPrincipal';
function Login() {
  // Simples login para demonstração
  const { login } = useAuth();
  const [email, setEmail] = React.useState('');
  const [senha, setSenha] = React.useState('');
  const [tipo, setTipo] = React.useState('usuario');
  const [erro, setErro] = React.useState('');
  const navigate = useNavigate();

  const handleLogin = async e => {
    e.preventDefault();
    if (!email || !senha) {
      setErro('Preencha todos os campos.');
      return;
    }
    await login(email, senha, tipo);
    if (tipo === 'admin') navigate('/admin');
    else if (tipo === 'medico') navigate('/medico');
    else navigate('/usuario');
  };

  return (
  <div style={{ maxWidth: 400, margin: '0 auto', padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <h2>Login</h2>
      <div style={{ background: '#e3f2fd', borderRadius: 8, padding: 16, marginBottom: 18, fontSize: 15, color: '#1565c0', textAlign: 'left' }}>
        <strong>Sobre o aplicativo:</strong><br />
        <span>
          <u>Usuário/Paciente:</u> Cadastre-se, realize sua anamnese inteligente, envie exames, receba diagnóstico por IA, recomendações, especialidade indicada e exporte seu relatório em PDF. Agende consultas, converse com profissionais e acompanhe seu histórico médico de forma segura e prática.<br /><br />
          <u>Médico:</u> Cadastre-se, acesse leads de pacientes, visualize relatórios completos, receba recomendações de suplementos, gerencie consultas, exporte relatórios em PDF e acompanhe estatísticas e histórico dos atendimentos.<br /><br />
              O sistema é seguro, moderno e pensado para facilitar o cuidado e a gestão da saúde!
        </span>
      </div>
      <form onSubmit={handleLogin}>
        <input placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input placeholder="Senha" type="password" value={senha} onChange={e => setSenha(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <select value={tipo} onChange={e => setTipo(e.target.value)} style={{ width: '100%', marginBottom: 8, padding: 8 }}>
          <option value="usuario">Usuário</option>
          <option value="medico">Médico</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" style={{ width: '100%', padding: 10, background: '#43a047', color: '#fff', border: 'none', borderRadius: 6 }}>Entrar</button>
        {erro && <div style={{ color: 'red', marginTop: 8 }}>{erro}</div>}
      </form>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          type="button"
          style={{ background: 'none', border: 'none', color: '#1976d2', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 16 }}
          onClick={() => navigate('/cadastro')}
        >
          Não tem cadastro de usuário/paciente? Clique aqui para registrar-se
        </button>
        <button
          type="button"
          style={{ background: 'none', border: 'none', color: '#1976d2', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 16 }}
          onClick={() => navigate('/cadastro-medico')}
        >
          Médico? Cadastre-se aqui
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<CadastroUsuario />} />
            <Route path="/cadastro-medico" element={<CadastroMedico />} />
            <Route path="/cadastro-paciente" element={<CadastroPaciente />} />
            <Route path="/cadastro-admin" element={<CadastroAdmin />} />
            <Route path="/usuario" element={<PrivateRoute tipo="usuario"><UsuarioDashboard /></PrivateRoute>} />
            <Route path="/perfil" element={<PrivateRoute tipo="usuario"><PerfilPage /></PrivateRoute>} />
            <Route path="/anamnese" element={<PrivateRoute tipo="usuario"><AnamnesePage /></PrivateRoute>} />
            <Route path="/diagnostico" element={<PrivateRoute tipo="usuario"><DiagnosticoIA /></PrivateRoute>} />
            <Route path="/relatorio" element={<PrivateRoute tipo="usuario"><RelatorioCompleto /></PrivateRoute>} />
            <Route path="/agendamento" element={<PrivateRoute tipo="usuario"><AgendamentoPage /> </PrivateRoute>} />
            <Route path="/exames" element={<PrivateRoute tipo="usuario"><ExamesPage /></PrivateRoute>} />
            <Route path="/historico" element={<PrivateRoute tipo="usuario"><HistoricoPage /></PrivateRoute>} />
            <Route path="/chat" element={<PrivateRoute tipo="usuario"><ChatPage /></PrivateRoute>} />
            <Route path="/recomendacoes" element={<PrivateRoute tipo="usuario"><RecomendacoesPage /></PrivateRoute>} />
            <Route path="/configuracoes" element={<PrivateRoute tipo="usuario"><ConfiguracoesPage /></PrivateRoute>} />
            <Route path="/seguranca" element={<PrivateRoute tipo="usuario"><SegurancaPage /></PrivateRoute>} />

            <Route path="/medico" element={<PrivateRoute tipo="medico"><MedicoDashboard /></PrivateRoute>} />
            <Route path="/pacientes" element={<PrivateRoute tipo="medico"><PacientesPage /></PrivateRoute>} />
            <Route path="/consultas" element={<PrivateRoute tipo="medico"><Agendamento /></PrivateRoute>} />
            <Route path="/relatorios" element={<PrivateRoute tipo="medico"><Relatorios /></PrivateRoute>} />
            <Route path="/chat-medico" element={<PrivateRoute tipo="medico"><ChatPage /></PrivateRoute>} />
            <Route path="/configuracoes-medico" element={<PrivateRoute tipo="medico"><ConfiguracoesPage /></PrivateRoute>} />
            <Route path="/seguranca-medico" element={<PrivateRoute tipo="medico"><SegurancaPage /></PrivateRoute>} />

            <Route path="/admin" element={<PrivateRoute tipo="admin"><AdminDashboard /></PrivateRoute>} />
            <Route path="/usuarios" element={<PrivateRoute tipo="admin"><CadastroUsuario /></PrivateRoute>} />
            <Route path="/estatisticas" element={<PrivateRoute tipo="admin"><Relatorios /></PrivateRoute>} />
            <Route path="/relatorios-admin" element={<PrivateRoute tipo="admin"><Relatorios /></PrivateRoute>} />
            <Route path="/configuracoes-admin" element={<PrivateRoute tipo="admin"><ConfiguracoesPage /></PrivateRoute>} />
            <Route path="/seguranca-admin" element={<PrivateRoute tipo="admin"><SegurancaPage /></PrivateRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
