import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import { useCarrito } from "../contexts/ContextoCarrito";
import Boleta from "../components/Boleta"; // Importamos el componente Boleta
import "../styles/Formularios.css";

const Checkout = () => {
  const { usuario } = useUser();
  const { carrito, obtenerTotal, vaciarCarrito } = useCarrito();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rut: "",
    numeroTarjeta: "",
    fechaExpiracion: "",
    cvv: "",
    nombreBanco: "",
  });
  const [errores, setErrores] = useState({});
  const [datosCompra, setDatosCompra] = useState(null); // Estado para guardar los datos de la boleta

  useEffect(() => {
    if (usuario && usuario.rut) {
      setFormData((prev) => ({ ...prev, rut: usuario.rut, nombre: usuario.nombre }));
    }
  }, [usuario]);

  const formatearNumeroTarjeta = (value) => {
    const digitos = value.replace(/\D/g, "");
    return (digitos.match(/.{1,4}/g) || []).join(" ").slice(0, 19);
  };
  
  const formatearFechaExpiracion = (value) => {
    const digitos = value.replace(/\D/g, "");
    if (digitos.length <= 2) return digitos;
    return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let valorProcesado = value;

    if (name === "numeroTarjeta") {
      valorProcesado = formatearNumeroTarjeta(value);
    } else if (name === "fechaExpiracion") {
      valorProcesado = formatearFechaExpiracion(value);
    } else if (name === "cvv") {
      valorProcesado = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData({ ...formData, [name]: valorProcesado });
  };

  const validar = () => {
    const nuevosErrores = {};
    const rutLimpio = formData.rut.replace(/[\.-]/g, '');
    if (!/^[0-9]{7,8}[0-9kK]$/i.test(rutLimpio)) {
      nuevosErrores.rut = "El RUT debe tener 7 u 8 dígitos y un dígito verificador (ej: 12345678k).";
    }
    if (formData.numeroTarjeta.replace(/\s/g, "").length !== 16) {
      nuevosErrores.numeroTarjeta = "El número de tarjeta debe tener 16 dígitos.";
    }
    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(formData.fechaExpiracion)) {
      nuevosErrores.fechaExpiracion = "La fecha debe tener el formato MM/AA.";
    }
    if (formData.cvv.length < 3 || formData.cvv.length > 4) {
      nuevosErrores.cvv = "El CVV debe tener entre 3 y 4 dígitos.";
    }
    if (!formData.nombreBanco.trim()) {
      nuevosErrores.nombreBanco = "El nombre del banco es obligatorio.";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const subtotal = useMemo(() => obtenerTotal(), [carrito, obtenerTotal]);
  const iva = subtotal * 0.19;
  const total = subtotal + iva;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      console.log("Procesando pago...");
      setTimeout(() => {
        // Guardamos los datos de la compra para la boleta
        setDatosCompra({
          usuario: { nombre: usuario.nombre, rut: formData.rut },
          carrito,
          subtotal,
          iva,
          total,
          fecha: new Date(),
        });
        vaciarCarrito();
      }, 1500);
    }
  };

  const handleCerrarBoleta = () => {
    setDatosCompra(null);
    navigate("/juegos");
  };

  // Si hay datos de compra, muestra la boleta
  if (datosCompra) {
    return <Boleta datosCompra={datosCompra} alCerrar={handleCerrarBoleta} />;
  }

  if (carrito.length === 0 && !datosCompra) {
    return (
      <div className="contenedor-formulario" style={{ textAlign: "center" }}>
        <h2>Tu carrito está vacío</h2>
        <p>Añade juegos a tu carrito antes de proceder al pago.</p>
        <button onClick={() => navigate("/juegos")} className="btn-primario">
          Explorar Juegos
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-pagina">
      <div className="resumen-compra">
        <h3>Resumen de tu Compra</h3>
        {carrito.map((item) => (
          <div key={item.id} className="item-resumen">
            <span>{item.nombre} x {item.quantity}</span>
            <span>${(item.precio * item.quantity).toLocaleString("es-CL")}</span>
          </div>
        ))}
        <hr />
        <div className="total-resumen">
          <p>Subtotal: <span>${subtotal.toLocaleString("es-CL")}</span></p>
          <p>IVA (19%): <span>${iva.toLocaleString("es-CL")}</span></p>
          <h4>Total: <span>${total.toLocaleString("es-CL")}</span></h4>
        </div>
      </div>

      <div className="contenedor-formulario">
        <form onSubmit={handleSubmit} noValidate>
          <h2>Información de Pago</h2>
          <div className="grupo-formulario">
            <label htmlFor="rut">RUT</label>
            <input type="text" id="rut" name="rut" value={formData.rut} onChange={handleChange} placeholder="12345678-9" required />
            {errores.rut && <p className="error-formulario">{errores.rut}</p>}
          </div>

          <div className="grupo-formulario">
            <label htmlFor="numeroTarjeta">Número de Tarjeta</label>
            <input type="text" id="numeroTarjeta" name="numeroTarjeta" value={formData.numeroTarjeta} onChange={handleChange} placeholder="0000 0000 0000 0000" required />
            {errores.numeroTarjeta && <p className="error-formulario">{errores.numeroTarjeta}</p>}
          </div>

          <div className="grupo-formulario-doble">
            <div className="grupo-formulario">
              <label htmlFor="fechaExpiracion">Fecha de Exp. (MM/AA)</label>
              <input type="text" id="fechaExpiracion" name="fechaExpiracion" value={formData.fechaExpiracion} onChange={handleChange} placeholder="MM/AA" required />
              {errores.fechaExpiracion && <p className="error-formulario">{errores.fechaExpiracion}</p>}
            </div>
            <div className="grupo-formulario">
              <label htmlFor="cvv">CVV</label>
              <input type="text" id="cvv" name="cvv" value={formData.cvv} onChange={handleChange} placeholder="123" required />
              {errores.cvv && <p className="error-formulario">{errores.cvv}</p>}
            </div>
          </div>

          <div className="grupo-formulario">
            <label htmlFor="nombreBanco">Nombre del Banco</label>
            <input type="text" id="nombreBanco" name="nombreBanco" value={formData.nombreBanco} onChange={handleChange} placeholder="Ej: Banco Estado" required />
            {errores.nombreBanco && <p className="error-formulario">{errores.nombreBanco}</p>}
          </div>
          <button type="submit" className="btn-submit">Pagar ${total.toLocaleString("es-CL")}</button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;