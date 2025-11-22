import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">GameStore</h2>
      <div className="links">
        <Link to="/">Inicio</Link>
        <Link to="/juegos">Juegos</Link>
        <Link to="/carrito">Carrito</Link>
        <Link to="/perfil">Perfil</Link>
      </div>
    </nav>
  );
}
