// Componente de menu principal baseado no SaudePlena
import React from 'react';
import { Link } from 'react-router-dom';

export default function MenuPrincipal() {
  return (
    <nav style={{ background: '#1976d2', padding: 16, marginBottom: 24, borderRadius: 8 }}>
  <Link to="/usuario" style={{ color: '#fff', marginRight: 16 }}>Dashboard Usuário</Link>
  <Link to="/medico" style={{ color: '#fff', marginRight: 16 }}>Dashboard Médico</Link>
  <Link to="/admin" style={{ color: '#fff', marginRight: 16 }}>Dashboard Admin</Link>
  <Link to="/cadastro" style={{ color: '#fff', marginRight: 16 }}>Cadastro Usuário</Link>
  <Link to="/cadastro-medico" style={{ color: '#fff', marginRight: 16 }}>Cadastro Médico</Link>
  <Link to="/cadastro-paciente" style={{ color: '#fff', marginRight: 16 }}>Cadastro Paciente</Link>
  <Link to="/cadastro-admin" style={{ color: '#fff', marginRight: 16 }}>Cadastro Admin</Link>
  <Link to="/login" style={{ color: '#fff' }}>Sair</Link>
    </nav>
  );
}
