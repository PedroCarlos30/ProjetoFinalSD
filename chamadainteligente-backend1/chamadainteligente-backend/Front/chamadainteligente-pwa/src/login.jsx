import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro('');

    try {
      // 1. Faz a requisição para a sua API na AWS
      // 1. Faz a requisição para a sua API na AWS
      const response = await axios.post('https://2myp1tmdlb.execute-api.us-east-1.amazonaws.com/auth/login', {
        email,
        senha
      });

      // 2. Salva o token retornado
      const token = response.data.token;
      localStorage.setItem('token', token);

      // 3. Descobre se é professor ou aluno lendo o Token
      const payloadBase64 = token.split('.')[1];
      const payloadDecoded = JSON.parse(window.atob(payloadBase64));
      
      // 4. Redireciona para a tela certa
      if (payloadDecoded.papel === 'professor') {
        navigate('/professor');
      } else {
        navigate('/aluno');
      }
      
    } catch (error) {
      setErro('Credenciais inválidas ou erro no servidor.');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Chamada Inteligente
        </h1>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">E-mail</label>
            <input 
              type="email" 
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Senha</label>
            <input 
              type="password" 
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </div>

          {erro && <p className="text-red-500 text-sm text-center font-medium">{erro}</p>}

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}