import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Juegos from "./pages/Juegos.jsx";
import SobreNosotros from "./pages/SobreNosotros.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import DetalleJuego from "./pages/DetalleJuego.jsx";
import Carrito from "./pages/Carrito.jsx";
import Perfil from "./pages/Perfil.jsx";
import PaginaLogin from "./pages/PaginaLogin.jsx";
import PaginaRegistro from "./pages/PaginaRegistro.jsx";
import Checkout from "./pages/Checkout.jsx";
import Admin from "./pages/Admin.jsx"; 
import { UserProvider } from "./contexts/UserContext.jsx";
import { ProveedorCarrito } from "./contexts/ContextoCarrito.jsx";
import { ProveedorJuego } from "./contexts/ContextoJuego.jsx";
import RutaProtegida from "./components/RutaProtegida.jsx";
import AccesoRequerido from "./pages/AccesoRequerido.jsx";
import "./App.css";

function App() {
  return (
    <UserProvider>
      <ProveedorJuego>
        <ProveedorCarrito>
          <Router>
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/juegos" element={<Juegos />} />
                <Route path="/sobre-nosotros" element={<SobreNosotros />} />
                <Route path="/categorias/:category" element={<CategoryPage />} />
                <Route path="/juego/:slug" element={<DetalleJuego />} />
                <Route path="/login" element={<PaginaLogin />} />
                <Route path="/registro" element={<PaginaRegistro />} />
                <Route path="/acceso-requerido" element={<AccesoRequerido />} />
                <Route path="/perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} />
                <Route path="/carrito" element={<RutaProtegida><Carrito /></RutaProtegida>} />
                <Route path="/checkout" element={<RutaProtegida><Checkout /></RutaProtegida>} />
                <Route path="/admin" element={
                  <RutaProtegida rolRequerido="admin">
                    <Admin />
                  </RutaProtegida>
                } />
              </Routes>
            </main>
          </Router>
        </ProveedorCarrito>
      </ProveedorJuego>
    </UserProvider>
  );
}

export default App;