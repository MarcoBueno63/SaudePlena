// Componente de cadastro de admin
import React, { useState } from 'react';
import MenuPrincipal from './MenuPrincipal';

export default function CadastroAdmin() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    senha: '',
    telefone: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.senha) {
      setStatus('Preencha os campos obrigatórios.');
      return;
    }
    setStatus('Cadastro de admin realizado com sucesso!');
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 24 }}>
      <MenuPrincipal />
      <h2>Cadastro de Admin</h2>
      <form onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome completo" value={form.nome} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="email" placeholder="E-mail" value={form.email} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="senha" type="password" placeholder="Senha" value={form.senha} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="telefone" placeholder="Telefone" value={form.telefone} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <button type="submit" style={{ width: '100%', padding: 10, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6 }}>Cadastrar</button>
      </form>
      {status && <div style={{ color: '#43a047', marginTop: 8 }}>{status}</div>}
    </div>
  );
}
