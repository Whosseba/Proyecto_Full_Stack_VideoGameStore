import React, { 
  createContext, 
  useState, 
  useContext, 
  useCallback,
  useMemo
} from 'react';


const ContextoCarrito = createContext();



export const useCarrito = () => {
  const context = useContext(ContextoCarrito);
  if (context === undefined) {
    throw new Error('useCarrito debe ser usado dentro de un ProveedorCarrito');
  }
  return context;
};


export const ProveedorCarrito = ({ children }) => {
  

  const [itemsCarrito, setItemsCarrito] = useState([]);

  const agregarAlCarrito = useCallback((item) => {
    setItemsCarrito((prevItems) => {
      const itemExistente = prevItems.find((i) => i.id === item.id);
      if (itemExistente) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, cantidad: i.cantidad + (item.cantidad || 1) } : i
        );
      }
      return [...prevItems, { ...item, cantidad: item.cantidad || 1 }];
    });
  }, []);


  const eliminarDelCarrito = useCallback((id) => {
    setItemsCarrito((prevItems) => prevItems.filter((item) => item.id !== id));
  }, []);


  const actualizarCantidad = useCallback((id, cantidad) => {
    if (cantidad <= 0) {
      eliminarDelCarrito(id);
    } else {
      setItemsCarrito((prevItems) =>
        prevItems.map((item) =>
          item.id === id ? { ...item, cantidad } : item
        )
      );
    }
  }, [eliminarDelCarrito]);


  const limpiarCarrito = useCallback(() => {
    setItemsCarrito([]);
  }, []);

  const obtenerTotal = useCallback(() => {
    return itemsCarrito.reduce(
      (total, item) => total + item.precio * item.cantidad,
      0
    );
  }, [itemsCarrito]);


  const valor = useMemo(() => ({
 
    itemsCarrito,
    carrito: itemsCarrito, 

  
    agregarAlCarrito,
    eliminarDelCarrito,
    actualizarCantidad,
    limpiarCarrito,
    vaciarCarrito: limpiarCarrito, 
    obtenerTotal,
  }), [itemsCarrito, agregarAlCarrito, eliminarDelCarrito, actualizarCantidad, limpiarCarrito, obtenerTotal]);

  // ---------------------------------------------------------------------------
  // RENDERIZADO DEL PROVEEDOR
  // ---------------------------------------------------------------------------
  return (
    <ContextoCarrito.Provider value={valor}>
      {children}
    </ContextoCarrito.Provider>
  );
};