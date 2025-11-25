import { useCarrito } from "../contexts/ContextoCarrito.jsx";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import "../styles/Carrito.css";

const formatCLP = (value) => {
  const number = Number(value);
  if (isNaN(number)) {
    return "$0 CLP";
  }
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(number);
};

function Carrito() {
  const { itemsCarrito, eliminarDelCarrito, actualizarCantidad, limpiarCarrito } = useCarrito();
  const navigate = useNavigate();

  const calcularTotal = () => {
    return itemsCarrito.reduce(
      (total, item) => total + item.precio * item.cantidad,
      0
    );
  };

  const handleCheckout = () => {
    // Aquí podrías añadir una lógica para verificar si el usuario está logueado
    navigate("/checkout");
  };

  return (
    <div className="carrito-container">
      <h1 className="carrito-titulo">Tu Carrito de Compras</h1>
      {itemsCarrito.length === 0 ? (
        <div className="carrito-vacio">
          <p>Tu carrito está vacío.</p>
          <Link to="/juegos" className="btn btn-primary">
            Explorar Juegos
          </Link>
        </div>
      ) : (
        <div className="carrito-contenido">
          <div className="carrito-items">
            {itemsCarrito.map((item) => (
              <div key={item.id} className="carrito-item">
                <img src={item.imagen} alt={item.nombre} className="item-imagen" />
                <div className="item-detalles">
                  <h3 className="item-nombre">{item.nombre}</h3>
                  <p className="item-precio">{formatCLP(item.precio)}</p>
                </div>
                <div className="item-cantidad">
                  <button onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}>-</button>
                  <span>{item.cantidad}</span>
                  <button onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}>+</button>
                </div>
                <div className="item-subtotal">
                  <p>{formatCLP(item.precio * item.cantidad)}</p>
                </div>
                <button onClick={() => eliminarDelCarrito(item.id)} className="item-eliminar">
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="carrito-resumen">
            <h2 className="resumen-titulo">Resumen del Pedido</h2>
            <div className="resumen-total">
              <span>Total</span>
              <span>{formatCLP(calcularTotal())}</span>
            </div>
            <button onClick={handleCheckout} className="btn btn-success btn-block">
              Ir a Pagar
            </button>
            <button onClick={limpiarCarrito} className="btn btn-danger btn-block">
              Vaciar Carrito
            </button>
            <Link to="/juegos" className="btn btn-secondary btn-block">
              Seguir Comprando
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Carrito;