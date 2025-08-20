// Componente de anamnese conversacional com IA
import React, { useState } from 'react';

export default function AnamneseIA() {
  const sexo = localStorage.getItem('sexo') || '';
  const perguntaInicial = sexo === 'Feminino'
    ? 'Olá! Vamos começar sua anamnese. Como você está se sentindo hoje? Há sintomas ginecológicos, alterações menstruais ou dúvidas sobre saúde feminina?'
    : sexo === 'Masculino'
      ? 'Olá! Vamos começar sua anamnese. Como você está se sentindo hoje? Alguma alteração urológica, sintomas masculinos ou dúvidas sobre saúde do homem?'
      : 'Olá! Vamos começar sua anamnese. Como você está se sentindo hoje?';
  const [mensagens, setMensagens] = useState([
    { autor: 'ia', texto: perguntaInicial }
  ]);
  const [input, setInput] = useState('');

  // Salva anamnese no localStorage ao finalizar
  const salvarAnamnese = () => {
    const respostas = mensagens.filter(m => m.autor === 'usuario').map(m => m.texto).join('. ');
    if (respostas.length > 10) {
      localStorage.setItem('anamnese', respostas);
    }
  };

  const enviarMensagem = () => {
    if (!input.trim()) return;
    setMensagens([...mensagens, { autor: 'usuario', texto: input }]);
    // Simulação de resposta da IA
    setTimeout(() => {
      setMensagens(msgs => [...msgs, { autor: 'ia', texto: 'Conte-me mais sobre seus sintomas.' }]);
      salvarAnamnese();
    }, 1000);
    setInput('');
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 24 }}>
      <h2>Anamnese Inteligente</h2>
      <div style={{ background: '#f5f5f5', borderRadius: 8, padding: 16, minHeight: 200 }}>
        {mensagens.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.autor === 'ia' ? 'left' : 'right', margin: '8px 0' }}>
            <span style={{ background: msg.autor === 'ia' ? '#e0e0e0' : '#c8e6c9', padding: 8, borderRadius: 6 }}>{msg.texto}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', marginTop: 16 }}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Digite sua resposta..." style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
        <button onClick={enviarMensagem} style={{ marginLeft: 8, padding: '8px 16px', borderRadius: 6, background: '#43a047', color: '#fff', border: 'none' }}>Enviar</button>
      </div>
    </div>
  );
}
