import { createContext, useState, useContext, useEffect } from "react"

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])

  // Cargar perfil guardado desde localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("userProfile")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  // Guardar perfil
  const updateProfile = (userData) => {
    const newUser = {
      ...user,
      ...userData,
    }
    setUser(newUser)
    localStorage.setItem("userProfile", JSON.stringify(newUser))
  }

  // Agregar al carrito
  const addToCart = (game) => {
    setCart(prev => [...prev, game])
  }

  return <UserContext.Provider value={{ user, setUser: updateProfile, loading, cart, addToCart }}>{children}</UserContext.Provider>
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useUser debe usarse dentro de UserProvider")
  }
  return context
}
