import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { UserProvider } from "./contexts/UserContext.jsx";
import { ProveedorCarrito } from "./contexts/ContextoCarrito.jsx";
import { ProveedorJuego } from "./contexts/ContextoJuego.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserProvider>
      <ProveedorJuego>
        <ProveedorCarrito>
          <App />
        </ProveedorCarrito>
      </ProveedorJuego>
    </UserProvider>
  </StrictMode>
);