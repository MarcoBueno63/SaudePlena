// Componente de cadastro de médico
import React, { useState } from 'react';
import MenuPrincipal from './MenuPrincipal';


export default function CadastroMedico() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    senha: '',
    crm: '',
    especialidade: '',
    telefone: '',
    foto: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    pais: '',
    cep: '',
    formacoes: '',
    programaMedico: '',
    cobranca: '',
    cartaoCredito: '',
  });
  const [status, setStatus] = useState('');
  const [fotoPreview, setFotoPreview] = useState('');

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'foto' && files && files[0]) {
      setForm({ ...form, foto: files[0] });
      setFotoPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.nome || !form.email || !form.senha || !form.crm || !form.especialidade) {
      setStatus('Preencha os campos obrigatórios.');
      return;
    }
    setStatus('Cadastro de médico realizado com sucesso!');
    // Aqui pode ser feita integração com backend para salvar os dados
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 24 }}>
      <h2>Cadastro de Médico</h2>
      <form onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome completo" value={form.nome} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="email" placeholder="E-mail" value={form.email} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="senha" type="password" placeholder="Senha" value={form.senha} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="crm" placeholder="CRM" value={form.crm} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="especialidade" placeholder="Especialidade" value={form.especialidade} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="telefone" placeholder="Telefone" value={form.telefone} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <label style={{ fontWeight: 500 }}>Foto:</label>
        <input name="foto" type="file" accept="image/*" onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        {fotoPreview && <img src={fotoPreview} alt="Preview" style={{ width: 80, height: 80, borderRadius: '50%', marginBottom: 8 }} />}
        <input name="logradouro" placeholder="Logradouro" value={form.logradouro} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="numero" placeholder="Número" value={form.numero} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="complemento" placeholder="Complemento" value={form.complemento} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="bairro" placeholder="Bairro" value={form.bairro} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="cidade" placeholder="Cidade" value={form.cidade} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="pais" placeholder="País" value={form.pais} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="cep" placeholder="CEP" value={form.cep} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <textarea name="formacoes" placeholder="Formações (ex: Graduação, Pós, Residência...)" value={form.formacoes} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8, minHeight: 60 }} />
        <textarea name="programaMedico" placeholder="Programa Médico (ex: plano, serviços, diferenciais...)" value={form.programaMedico} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8, minHeight: 60 }} />
        <input name="cobranca" placeholder="Dados de cobrança (ex: CNPJ, empresa, etc)" value={form.cobranca} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <input name="cartaoCredito" placeholder="Cartão de crédito para cobrança de leads" value={form.cartaoCredito} onChange={handleChange} style={{ width: '100%', marginBottom: 8, padding: 8 }} />
        <button type="submit" style={{ width: '100%', padding: 10, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6 }}>Cadastrar</button>
      </form>
      {status && <div style={{ color: '#43a047', marginTop: 8 }}>{status}</div>}
    </div>
  );
}
