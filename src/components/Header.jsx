// Encabezado fijo con la marca y el número de unidades que hay en la canasta.
import { Link } from "react-router-dom";
import useCarritoStore from "../store/useCarritoStore.js";

export default function Header() {
  const productos = useCarritoStore((state) => state.productos);
  const unidades = productos.reduce(
    (total, producto) => total + producto.cantidad,
    0,
  );
  return (
    <header className="header">
      <div className="contenedor header__interior">
        <Link to="/" className="marca">
          <span className="marca__icono">✿</span>
          <span>
            Frut<span>Valle</span>
            <small>frutivalle</small>
          </span>
        </Link>
        <Link
          to="/compras"
          className="indicador-canasta"
          aria-label={`Canasta con ${unidades} unidades`}
        >
          🛒 <span>Mi canasta</span>
          <b>{unidades}</b>
        </Link>
      </div>
    </header>
  );
}
