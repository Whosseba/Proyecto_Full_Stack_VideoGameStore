import { UserProvider } from "../gamestore-frontend/src/contexts/UserContext"
import Navbar from "../gamestore-frontend/src/components/Navbar"
import "../gamestore-frontend/src/index.css"

function MyApp({ Component, pageProps }) {
  return (
    <UserProvider>
      <Navbar />
      <Component {...pageProps} />
    </UserProvider>
  )
}

export default MyApp
