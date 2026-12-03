// Sección padre del catálogo; sus pestañas cambian el Outlet sin perder el Layout.
import { NavLink, Outlet } from "react-router-dom";
export default function SectionCatalogo() {
  return (
    <section>
      <div className="encabezado-seccion">
        <p className="sobretitulo">CONOCE NUESTRA SELECCIÓN</p>
        <h1>Vitrina de productos</h1>
        <p>Explora productos de proveedores de prueba.</p>
      </div>
      <div className="pestanas">
        <NavLink to="/catalogo" end>
          Productos con Fetch
        </NavLink>
        <NavLink to="/catalogo/axios">Productos con Axios</NavLink>
      </div>
      <Outlet />
    </section>
  );
}
