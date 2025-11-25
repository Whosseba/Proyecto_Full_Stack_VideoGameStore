import { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Formularios.css';

const PaginaRegistro = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    rut: '',
    telefono: ''
  });
  const [error, setError] = useState('');
  const { registrar } = useUser();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const { nombre, email, password, rut, telefono } = formData;

    if (!nombre || !email || !password || !rut || !telefono) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    const resultado = registrar(formData);

    if (resultado.success) {
      navigate('/perfil');
    } else {
      setError(resultado.message);
    }
  };

  return (
    <div className="contenedor-formulario-centrado">
      <div className="formulario-caja">
        <h2 className="formulario-titulo">Crear una Cuenta</h2>
        {error && <p className="formulario-error-mensaje">{error}</p>}
        <form onSubmit={handleSubmit} noValidate>
          <div className="grupo-formulario">
            <label htmlFor="nombre">Nombre Completo</label>
            <input id="nombre" type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
          </div>
          <div className="grupo-formulario">
            <label htmlFor="email">Correo Electrónico</label>
            <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="grupo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input id="password" type="password" name="password" value={formData.password} onChange={handleChange} required />
          </div>
          <div className="grupo-formulario">
            <label htmlFor="rut">RUT</label>
            <input id="rut" type="text" name="rut" value={formData.rut} onChange={handleChange} placeholder="Ej: 12345678-9" required />
          </div>
          <div className="grupo-formulario">
            <label htmlFor="telefono">Teléfono</label>
            <input id="telefono" type="tel" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="Ej: 912345678" required />
          </div>
          <button type="submit" className="btn-submit">Registrarse</button>
          <p className="formulario-texto-inferior">
            ¿Ya tienes una cuenta? <a href="/login" className="formulario-enlace">Inicia sesión</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default PaginaRegistro;