// Componente de notificações do sistema
import React, { useState } from 'react';

export default function NotificacoesSistema() {
  const [notificacoes, setNotificacoes] = useState([
    { tipo: 'login', titulo: 'Login realizado', mensagem: 'Bem-vindo!', icone: '🔑' },
    { tipo: 'cadastro', titulo: 'Cadastro realizado', mensagem: 'Usuário cadastrado com sucesso!', icone: '📝' }
  ]);

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 16 }}>
      <h3>Notificações</h3>
      <ul>
        {notificacoes.map((n, i) => (
          <li key={i} style={{ marginBottom: 8 }}>
            <span style={{ marginRight: 8 }}>{n.icone}</span>
            <strong>{n.titulo}:</strong> {n.mensagem}
          </li>
        ))}
      </ul>
    </div>
  );
}
