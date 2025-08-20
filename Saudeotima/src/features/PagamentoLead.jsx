// Componente de cobrança/pagamento para geração de lead médico
import React, { useState } from 'react';

export default function PagamentoLead() {
  const [status, setStatus] = useState('');
  const [email, setEmail] = useState('');
  const [valor, setValor] = useState('49.90'); // valor padrão do lead

  const handlePagamento = () => {
    // Simulação de pagamento
    setStatus('Processando pagamento...');
    setTimeout(() => {
      setStatus('Pagamento aprovado! Lead liberado para o médico.');
    }, 2000);
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 32, background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px #0002' }}>
      <h2 style={{ color: '#1976d2', fontWeight: 700 }}>Pagamento do Lead Médico</h2>
      <div style={{ marginBottom: 18 }}>
        <label>Email do médico:</label><br />
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
      </div>
      <div style={{ marginBottom: 18 }}>
        <label>Valor do lead:</label><br />
        <input type="text" value={valor} onChange={e => setValor(e.target.value)} style={{ width: 120, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
      </div>
      <button onClick={handlePagamento} style={{ padding: '10px 24px', background: '#43a047', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 16 }}>
        Pagar e Liberar Lead
      </button>
      <div style={{ marginTop: 16, color: '#1565c0', fontWeight: 500 }}>{status}</div>
    </div>
  );
}
