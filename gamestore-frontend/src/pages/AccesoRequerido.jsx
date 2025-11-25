import { useNavigate } from 'react-router-dom';
import '../styles/Formularios.css'; 

const AccesoRequerido = () => {
  const navigate = useNavigate();

  return (
    <div className="form-container">
      <div className="form-card" style={{ textAlign: 'center', gap: '1.5rem' }}>
        <h2>Acceso Requerido</h2>
        <p>Para acceder a esta página, necesitas una cuenta.</p>
        
        <button 
          onClick={() => navigate('/login')}
        >
          Iniciar Sesión
        </button>
        
        <p>¿No tienes una cuenta?</p>

        <button 
          onClick={() => navigate('/registro')}
          style={{ backgroundColor: '#555' }}
        >
          Crear Cuenta
        </button>
      </div>
    </div>
  );
};

export default AccesoRequerido;