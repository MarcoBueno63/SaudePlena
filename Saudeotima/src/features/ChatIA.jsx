// Componente de chat com IA/profissional
import React, { useState } from 'react';

export default function ChatIA() {
  const [mensagens, setMensagens] = useState([
    { autor: 'ia', texto: 'Olá! Sou a IA da Saudeotima. Como posso ajudar?' }
  ]);
  const [input, setInput] = useState('');

  const enviarMensagem = () => {
    if (!input.trim()) return;
    setMensagens([...mensagens, { autor: 'usuario', texto: input }]);
    setTimeout(() => {
      setMensagens(msgs => [...msgs, { autor: 'ia', texto: 'Recebi sua mensagem. Em breve um profissional irá responder.' }]);
    }, 1000);
    setInput('');
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 16 }}>
      <h3>Chat com IA/Profissional</h3>
      <div style={{ background: '#f5f5f5', borderRadius: 8, padding: 16, minHeight: 120 }}>
        {mensagens.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.autor === 'ia' ? 'left' : 'right', margin: '8px 0' }}>
            <span style={{ background: msg.autor === 'ia' ? '#e0e0e0' : '#c8e6c9', padding: 8, borderRadius: 6 }}>{msg.texto}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', marginTop: 16 }}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Digite sua mensagem..." style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
        <button onClick={enviarMensagem} style={{ marginLeft: 8, padding: '8px 16px', borderRadius: 6, background: '#43a047', color: '#fff', border: 'none' }}>Enviar</button>
      </div>
    </div>
  );
}
