// Componente de perfil do paciente
import React from 'react';

export default function PerfilPaciente() {
  // Simulação de dados
  const perfil = {
    nome: 'João Silva',
    email: 'joao.silva@email.com',
    idade: 32,
    sexo: 'Masculino',
    telefone: '(11) 99999-9999'
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 16 }}>
      <h3>Perfil do Paciente</h3>
      <ul>
        <li><strong>Nome:</strong> {perfil.nome}</li>
        <li><strong>E-mail:</strong> {perfil.email}</li>
        <li><strong>Idade:</strong> {perfil.idade}</li>
        <li><strong>Sexo:</strong> {perfil.sexo}</li>
        <li><strong>Telefone:</strong> {perfil.telefone}</li>
      </ul>
    </div>
  );
}
