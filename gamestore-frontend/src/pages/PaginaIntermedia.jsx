import { useNavigate } from 'react-router-dom';
import '../styles/Formularios.css'; // Reutilizaremos los estilos de los formularios

const PaginaIntermedia = () => {
  const navigate = useNavigate();

  return (
    <div className="form-container">
      <div className="form-card" style={{ textAlign: 'center' }}>
        <h2>Acceso de Usuario</h2>
        <p>Para ver tu perfil, necesitas iniciar sesión o crear una cuenta.</p>
        
        <button 
          onClick={() => navigate('/login')} 
          style={{ marginBottom: '1rem' }}
        >
          Iniciar Sesión
        </button>
        
        <button 
          onClick={() => navigate('/registro')}
        >
          Registrarse
        </button>
      </div>
    </div>
  );
};

export default PaginaIntermedia;