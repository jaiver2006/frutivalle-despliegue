// Estructura compartida: encabezado y navegación arriba, contenido al centro y pie abajo.
import { Outlet } from "react-router-dom";
import Header from "../components/Header.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

export default function Layout() {
  return (
    <>
      <Header />
      <Navbar />
      <main className="contenedor principal">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
