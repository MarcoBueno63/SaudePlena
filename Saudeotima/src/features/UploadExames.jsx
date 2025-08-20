// Componente para upload e solicitação de exames
import React, { useState } from 'react';

export default function UploadExames() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');

  const handleFile = e => {
    setFile(e.target.files[0]);
    setStatus('');
  };

  // Salva exames no localStorage ao finalizar upload
  const salvarExames = () => {
    if (file) {
      localStorage.setItem('exames', `Exame enviado: ${file.name}`);
    }
  };

  const handleUpload = () => {
    if (!file) {
      setStatus('Selecione um arquivo primeiro.');
      return;
    }
    setStatus('Arquivo enviado com sucesso (simulado).');
    salvarExames();
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 24 }}>
      <h2>Importar/solicitar exames</h2>
      <input type="file" onChange={handleFile} />
      <button onClick={handleUpload} style={{ marginLeft: 8, padding: '8px 16px', borderRadius: 6, background: '#1976d2', color: '#fff', border: 'none' }}>Enviar</button>
      <div style={{ marginTop: 16, color: '#43a047' }}>{status}</div>
    </div>
  );
}
