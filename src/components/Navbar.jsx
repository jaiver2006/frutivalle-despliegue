// Los NavLink detectan la ruta activa para resaltar el botón correspondiente.
import { NavLink } from "react-router-dom";
const claseActiva = ({ isActive }) =>
  isActive ? "nav__link nav__link--activo" : "nav__link";
export default function Navbar() {
  return (
    <nav className="nav">
      <div className="contenedor nav__interior">
        <NavLink to="/" end className={claseActiva}>
          Inicio
        </NavLink>
        <NavLink to="/catalogo" className={claseActiva}>
          Vitrina
        </NavLink>
        <NavLink to="/compras" end className={claseActiva}>
          Mi canasta
        </NavLink>
        <NavLink to="/compras/resumen" className={claseActiva}>
          Mi pedido
        </NavLink>
      </div>
    </nav>
  );
}
