import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function Aluno() {
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Configura e liga a câmera
    const scanner = new Html5QrcodeScanner('leitor-qr', {
      qrbox: { width: 250, height: 250 },
      fps: 5, // 5 leituras por segundo para não travar celulares fracos
    });

    scanner.render(sucessoAoLer, erroAoLer);

    async function sucessoAoLer(textoDecodificado) {
      // Assim que lê com sucesso, desliga a câmera
      scanner.clear(); 
      
      try {
        const token = localStorage.getItem('token');
        
        // Dispara a presença para a sua rota na AWS
        await axios.post(
          'https://2myp1tmdlb.execute-api.us-east-1.amazonaws.com/presencas',
          { codigo_sessao: textoDecodificado },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        setMensagem('Presença registrada com sucesso! ✅');
        setErro('');
      } catch (error) {
        setErro('Erro ao registrar presença. O tempo pode ter esgotado.');
      }
    }

    function erroAoLer(err) {
      // Ignora os errinhos contínuos enquanto a câmera tenta focar
    }

    // Desliga a câmera se o aluno fechar a página do nada
    return () => {
      scanner.clear().catch(error => console.error("Falha ao limpar", error));
    };
  }, [navigate]);

  const sair = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center">
        <h1 className="text-2xl font-bold text-blue-600 mb-6">Painel do Aluno</h1>
        
        {!mensagem ? (
          <div className="w-full flex flex-col items-center">
            <p className="text-gray-600 font-medium text-center mb-4">
              Aponte a câmera para o QR Code do professor
            </p>
            {/* O ID abaixo é onde a biblioteca injeta o vídeo da câmera */}
            <div id="leitor-qr" className="w-full max-w-sm rounded-lg overflow-hidden border-2 border-blue-200"></div>
          </div>
        ) : (
          <div className="bg-green-100 p-6 rounded-lg border border-green-300 w-full text-center">
            <p className="text-xl font-bold text-green-700">{mensagem}</p>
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