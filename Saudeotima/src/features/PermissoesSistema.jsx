// Componente de permissões do sistema baseado no SaudePlena
import React from 'react';

export default function PermissoesSistema({ user }) {
  // Simulação de permissões por tipo de usuário
  const permissoes = {
    usuario: ['Visualizar perfil', 'Agendar consulta', 'Enviar exames', 'Chat com IA'],
    paciente: ['Visualizar histórico', 'Solicitar exames', 'Receber notificações'],
    medico: ['Visualizar pacientes', 'Gerenciar consultas', 'Acessar exames', 'Gerar relatórios'],
    admin: ['Gerenciar usuários', 'Acessar estatísticas', 'Configurar sistema']
  };

  const tipo = user?.type || 'usuario';

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 16 }}>
      <h3>Permissões do Sistema</h3>
      <ul>
        {permissoes[tipo].map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
