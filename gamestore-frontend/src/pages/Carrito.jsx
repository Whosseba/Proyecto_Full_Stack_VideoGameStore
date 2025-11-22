import { useUser } from "../contexts/UserContext"

export default function Carrito() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useUser()

  return (
    <div style={{ padding: "20px" }}>
      <h1>Carrito de Compras</h1>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0", display: "flex", alignItems: "center" }}>
              <img src={item.imagenUrl} alt={item.nombre} style={{ width: "100px", height: "100px", objectFit: "cover", marginRight: "20px" }} />
              <div style={{ flex: 1 }}>
                <h3>{item.nombre}</h3>
                <p>${item.precio}</p>
                <div>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span style={{ margin: "0 10px" }}>Cantidad: {item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: "20px", color: "red" }}>Eliminar</button>
                </div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: "20px", fontSize: "1.2em", fontWeight: "bold" }}>
            Total: ${getTotalPrice().toFixed(2)}
          </div>
        </div>
      )}
    </div>
  )
}
