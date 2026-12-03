// Sección padre de compras con pestañas para la canasta y el resumen del pedido.
import { NavLink, Outlet } from "react-router-dom";
export default function SectionCompras() {
  return (
    <section>
      <div className="encabezado-seccion">
        <p className="sobretitulo">TU COMPRA</p>
        <h1>Mis compras</h1>
        <p>Organiza tus productos y revisa el valor de tu pedido.</p>
      </div>
      <div className="pestanas">
        <NavLink to="/compras" end>
          Mi canasta
        </NavLink>
        <NavLink to="/compras/resumen">Resumen del pedido</NavLink>
      </div>
      <Outlet />
    </section>
  );
}
