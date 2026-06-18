import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import QRCode from 'react-qr-code';

export default function Professor() {
  const [qrCodeData, setQrCodeData] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  // Se não tiver token salvo, chuta de volta pro login
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
  }, [navigate]);

  const abrirChamada = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Chamando a Lambda que cria a sessão de 2 minutos
      // Chamando a Lambda que cria a sessão de 2 minutos
      const response = await axios.post(
        'https://2myp1tmdlb.execute-api.us-east-1.amazonaws.com/turmas/SistemasDistribuidos/sessoes',
        {},
        { headers: { Authorization: `Bearer ${token}` } } 
      );
      
      setQrCodeData(response.data.codigo_qr);
      setErro('');
    } catch (error) {
      setErro('Erro ao abrir sessão. Verifique se o CORS da AWS está liberado.');
    }
  };

  const sair = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center">
        <h1 className="text-2xl font-bold text-blue-600 mb-6">Painel do Professor</h1>
        
        {!qrCodeData ? (
          <button 
            onClick={abrirChamada}
            className="w-full bg-green-600 text-white font-bold py-4 rounded-lg hover:bg-green-700 transition duration-300 shadow-md"
          >
            Abrir Chamada (Gerar QR)
          </button>
        ) : (
          <div className="flex flex-col items-center space-y-4 w-full">
            <p className="text-gray-600 font-medium text-center">
              Peça aos alunos para escanearem este código:
            </p>
            <div className="p-4 bg-white border-4 border-blue-500 rounded-xl">
              <QRCode value={qrCodeData} size={220} />
            </div>
            <p className="text-sm text-red-500 font-bold mt-2 animate-pulse">
              Expira em 2 minutos
            </p>
          </div>
        )}

        {erro && <p className="text-red-500 text-sm mt-4 font-medium text-center">{erro}</p>}

        <button 
          onClick={sair}
          className="mt-8 text-gray-500 underline hover:text-gray-700"
        >
          Sair do sistema
        </button>
      </div>
    </div>
  );
}