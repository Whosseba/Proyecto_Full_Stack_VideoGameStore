import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Juegos from "./pages/Juegos";
import DetalleJuego from "./pages/DetalleJuego";
import Perfil from "./pages/Perfil";
import Carrito from "./pages/Carrito";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/juegos" element={<Juegos />} />
        <Route path="/juego/:id" element={<DetalleJuego />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/carrito" element={<Carrito />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
