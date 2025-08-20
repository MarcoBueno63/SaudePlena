// Componente de configurações do sistema baseado no SaudePlena
import React, { useState } from 'react';

export default function ConfiguracoesSistema() {
  const [notificacoes, setNotificacoes] = useState(true);
  const [tema, setTema] = useState('claro');

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 16 }}>
      <h3>Configurações do Sistema</h3>
      <div style={{ marginBottom: 8 }}>
        <label>
          <input type="checkbox" checked={notificacoes} onChange={e => setNotificacoes(e.target.checked)} />
          Receber notificações
        </label>
      </div>
      <div>
        <label>
          Tema:
          <select value={tema} onChange={e => setTema(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="claro">Claro</option>
            <option value="escuro">Escuro</option>
          </select>
        </label>
      </div>
    </div>
  );
}
