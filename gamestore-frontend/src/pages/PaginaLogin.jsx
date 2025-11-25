import { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Formularios.css'; // Usamos los mismos estilos

const PaginaLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  // La página a la que redirigir después del login (si viene de una ruta protegida)
  const from = location.state?.from?.pathname || "/perfil";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('El email y la contraseña son obligatorios.');
      return;
    }

    const resultado = login(email, password);

    if (resultado.success) {
      navigate(from, { replace: true }); // Redirige a la página anterior o al perfil
    } else {
      setError(resultado.message);
    }
  };

  return (
    <div className="form-container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Iniciar Sesión</h2>
        {error && <p className="form-error">{error}</p>}
        <label>
          Email:
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </label>
        <label>
          Contraseña:
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </label>
        <button type="submit">Entrar</button>
        <p>¿No tienes una cuenta? <a href="/registro">Crea una aquí</a></p>
      </form>
    </div>
  );
};

export default PaginaLogin;