// Componente de cadastro de usuário/paciente baseado no fluxo do SaudePlena
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MenuPrincipal from './MenuPrincipal';
import PermissoesSistema from './PermissoesSistema';
import RecomendacoesMedicas from './RecomendacoesMedicas';
import ConfiguracoesSistema from './ConfiguracoesSistema';
import SegurancaSistema from './SegurancaSistema';

export default function CadastroUsuario({ onCadastro }) {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    senha: '',
    tipo: 'usuario',
    telefone: '',
    idade: '',
    sexo: ''
  });
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.senha) {
      setStatus('Preencha os campos obrigatórios.');
      return;
    }
    // Aqui seria feita a integração com backend ou serviço do SaudePlena
    setStatus('Cadastro realizado com sucesso!');
    localStorage.setItem('sexo', form.sexo);
    if (onCadastro) onCadastro(form);
    setTimeout(() => {
      if (form.tipo === 'medico') navigate('/medico');
      else navigate('/usuario');
    }, 1200);
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 24 }}>
      <h2>Cadastro de Usuário/Paciente</h2>
      <form onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome completo" value={form.nome} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="email" placeholder="E-mail" value={form.email} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="senha" type="password" placeholder="Senha" value={form.senha} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <select name="tipo" value={form.tipo} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }}>
          <option value="usuario">Usuário</option>
          <option value="paciente">Paciente</option>
          <option value="medico">Médico</option>
        </select>
        <input name="telefone" placeholder="Telefone" value={form.telefone} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="idade" placeholder="Idade" value={form.idade} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <select name="sexo" value={form.sexo} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }}>
          <option value="">Sexo</option>
          <option value="Masculino">Masculino</option>
          <option value="Feminino">Feminino</option>
          <option value="Outro">Outro</option>
        </select>
        <button type="submit" style={{ width: '100%', padding: 10, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6 }}>Cadastrar</button>
      </form>
      {status && <div style={{ color: '#43a047', marginTop: 8 }}>{status}</div>}
      <PermissoesSistema user={{ type: form.tipo }} />
      <RecomendacoesMedicas />
      <ConfiguracoesSistema />
      <SegurancaSistema />
    </div>
  );
}
