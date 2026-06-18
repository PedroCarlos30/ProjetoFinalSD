import './index.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './login';
import Professor from './professor';
import Aluno from './aluno'; // Adicionei isso

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/professor" element={<Professor />} />
        <Route path="/aluno" element={<Aluno />} /> {/* Adicionei isso */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;