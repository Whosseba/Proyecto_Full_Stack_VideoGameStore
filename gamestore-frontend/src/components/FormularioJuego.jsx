import { useState, useEffect } from 'react';
import { useJuego } from '../contexts/ContextoJuego';
import '../styles/Formularios.css'; // Reutilizamos los estilos

const FormularioJuego = ({ juegoAEditar, alTerminar }) => {
  const initialState = {
    nombre: '',
    descripcion: '',
    imagenUrl: '',
    precio: '',
    categoria: '',
    edadRecomendada: '',
    consola: '',
    desarrollador: '',
    fechaLanzamiento: '',
    calificacion: '',
    requisitos: '',
    detalles: '',
  };

  const [formState, setFormState] = useState(initialState);
  const { agregarJuego, actualizarJuego } = useJuego();

  useEffect(() => {
    if (juegoAEditar) {
      setFormState({
        ...juegoAEditar,
        precio: juegoAEditar.precio.toString(),
        calificacion: juegoAEditar.calificacion.toString(),
      });
    } else {
      setFormState(initialState);
    }
  }, [juegoAEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const datosJuego = {
      ...formState,
      id: juegoAEditar ? juegoAEditar.id : Date.now(),
      slug: formState.nombre.toLowerCase().replace(/\s+/g, '-'),
      precio: parseFloat(formState.precio) || 0,
      calificacion: parseFloat(formState.calificacion) || 0,
    };

    if (juegoAEditar) {
      actualizarJuego(datosJuego);
    } else {
      agregarJuego(datosJuego);
    }
    
    alTerminar(); 
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h3>{juegoAEditar ? 'Editar Juego' : 'Agregar Nuevo Juego'}</h3>
      
      <label>Nombre: <input type="text" name="nombre" value={formState.nombre} onChange={handleChange} required /></label>
      <label>Descripción Corta: <textarea name="descripcion" value={formState.descripcion} onChange={handleChange} required /></label>
      <label>URL de la Imagen: <input type="text" name="imagenUrl" value={formState.imagenUrl} onChange={handleChange} required /></label>
      <label>Precio: <input type="number" name="precio" value={formState.precio} onChange={handleChange} required /></label>
      <label>Categoría: <input type="text" name="categoria" value={formState.categoria} onChange={handleChange} required /></label>
      <label>Edad Recomendada: <input type="text" name="edadRecomendada" value={formState.edadRecomendada} onChange={handleChange} /></label>
      <label>Consola: <input type="text" name="consola" value={formState.consola} onChange={handleChange} /></label>
      <label>Desarrollador: <input type="text" name="desarrollador" value={formState.desarrollador} onChange={handleChange} /></label>
      <label>Fecha de Lanzamiento: <input type="date" name="fechaLanzamiento" value={formState.fechaLanzamiento} onChange={handleChange} /></label>
      <label>Calificación (0-10): <input type="number" step="0.1" name="calificacion" value={formState.calificacion} onChange={handleChange} /></label>
      <label>Requisitos: <input type="text" name="requisitos" value={formState.requisitos} onChange={handleChange} /></label>
      <label>Detalles Adicionales: <textarea name="detalles" value={formState.detalles} onChange={handleChange} /></label>
      
      <button type="submit">{juegoAEditar ? 'Actualizar Juego' : 'Agregar Juego'}</button>
      <button type="button" onClick={alTerminar} style={{ backgroundColor: '#555', marginTop: '1rem' }}>Cancelar</button>
    </form>
  );
};

export default FormularioJuego;