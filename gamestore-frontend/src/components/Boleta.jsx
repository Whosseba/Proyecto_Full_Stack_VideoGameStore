import React from 'react';
import '../styles/Boleta.css'; // Crearemos este archivo a continuación

const Boleta = ({ datosCompra, alCerrar }) => {
  const { usuario, carrito, subtotal, iva, total, fecha } = datosCompra;

  return (
    <div className="boleta-overlay">
      <div className="boleta-contenido">
        <div className="boleta-header">
          <h2>¡Gracias por tu compra, {usuario.nombre}!</h2>
          <p>Aquí está el resumen de tu pedido:</p>
        </div>

        <div className="boleta-info">
          <div><strong>Nº de Pedido:</strong> <span>{`GS-${fecha.getTime()}`}</span></div>
          <div><strong>Fecha:</strong> <span>{new Date(fecha).toLocaleDateString('es-CL')}</span></div>
          <div><strong>Cliente:</strong> <span>{usuario.nombre}</span></div>
          <div><strong>RUT:</strong> <span>{usuario.rut}</span></div>
        </div>

        <table className="boleta-tabla">
          <thead>
            <tr>
              <th>Juego</th>
              <th>Cantidad</th>
              <th>Precio Unitario</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {carrito.map(item => (
              <tr key={item.id}>
                <td>{item.nombre}</td>
                <td>{item.cantidad}</td>
                <td>${item.precio.toLocaleString('es-CL')}</td>
                <td>${(item.precio * item.cantidad).toLocaleString('es-CL')}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="boleta-totales">
          <div className="linea-total"><span>Subtotal:</span> <span>${subtotal.toLocaleString('es-CL')}</span></div>
          <div className="linea-total"><span>IVA (19%):</span> <span>${iva.toLocaleString('es-CL')}</span></div>
          <div className="linea-total gran-total"><span>Total Pagado:</span> <span>${total.toLocaleString('es-CL')}</span></div>
        </div>

        <div className="boleta-acciones">
          <button onClick={alCerrar} className="btn-secundario">
            Seguir Comprando
          </button>
          <button onClick={() => window.print()} className="btn-primario">
            Imprimir Boleta
          </button>
        </div>
        
        <div className="boleta-footer">
          <p>GameStore</p>
        </div>
      </div>
    </div>
  );
};

export default Boleta;