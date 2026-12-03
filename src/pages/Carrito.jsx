// Muestra productos añadidos y permite aumentar, disminuir o quitar unidades.
import { Link } from "react-router-dom";
import useCarritoStore from "../store/useCarritoStore.js";
import { formatoMoneda } from "../utils/formato.js";
export default function Carrito() {
  const { productos, sumarCantidad, restarCantidad, eliminarProducto } =
    useCarritoStore();
  const subtotal = productos.reduce(
    (suma, p) => suma + p.precio * 4000 * p.cantidad,
    0,
  );
  if (!productos.length)
    return (
      <div className="vacio">
        <span>🧺</span>
        <h2>Tu canasta está vacía</h2>
        <p>Visita la vitrina y agrega los productos que quieras.</p>
        <Link className="boton" to="/catalogo">
          Ir a la vitrina
        </Link>
      </div>
    );
  return (
    <div className="compra-layout">
      <div className="lista-canasta">
        {productos.map((p) => (
          <article className="item-canasta" key={p.id}>
            <img src={p.imagen} alt={p.titulo} />
            <div className="item-canasta__datos">
              <h3>{p.titulo}</h3>
              <p>{formatoMoneda(p.precio * 4000)} unidad</p>
              <button
                className="texto-boton eliminar"
                onClick={() => eliminarProducto(p.id)}
              >
                Eliminar
              </button>
            </div>
            <div className="cantidad">
              <button
                onClick={() => restarCantidad(p.id)}
                aria-label="Restar una unidad"
              >
                −
              </button>
              <b>{p.cantidad}</b>
              <button
                onClick={() => sumarCantidad(p.id)}
                aria-label="Sumar una unidad"
              >
                ＋
              </button>
            </div>
            <strong>{formatoMoneda(p.precio * 4000 * p.cantidad)}</strong>
          </article>
        ))}
      </div>
      <aside className="panel-total">
        <h2>Tu canasta</h2>
        <div>
          <span>Unidades</span>
          <b>{productos.reduce((s, p) => s + p.cantidad, 0)}</b>
        </div>
        <div>
          <span>Subtotal</span>
          <b>{formatoMoneda(subtotal)}</b>
        </div>
        <div>
          <span>Envío</span>
          <b>{formatoMoneda(0)}</b>
        </div>
        <div className="panel-total__total">
          <span>Total</span>
          <strong>{formatoMoneda(subtotal)}</strong>
        </div>
        <Link className="boton boton--ancho" to="/compras/resumen">
          Continuar pedido →
        </Link>
      </aside>
    </div>
  );
}
