import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import "./Navbar.css";

const categorias = [
  { nombre: "Exclusivos de Playstation", slug: "exclusivos-de-playstation" },
  { nombre: "Exclusivos de PC", slug: "exclusivos-de-pc" },
  { nombre: "Juegos Indies", slug: "juegos-indies" },
  { nombre: "Proximas Incorporaciones", slug: "proximas-incorporaciones" },
];

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <h1>Tu Tienda de Juegos</h1>
        </Link>
        <nav className="nav-menu">
          <ul className="nav-items">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <span className="nav-link">Categorías</span>
              <ul className="dropdown-menu">
                {categorias.map((cat) => (
                  <li key={cat.slug}>
                    <Link to={`/categorias/${cat.slug}`}>{cat.nombre}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <Link to="/sobre-nosotros" className="nav-link">
                Sobre Nosotros
              </Link>
            </li>
          </ul>
        </nav>
        <div className="navbar-icons">
          <div className="search-bar">
            <input type="text" placeholder="Buscar juegos..." />
            <button className="search-button">
              <FaSearch />
            </button>
          </div>
          <Link to="/carrito" className="nav-icon">
            <FaShoppingCart />
          </Link>
          <Link to="/login" className="nav-icon">
            <FaUser />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;