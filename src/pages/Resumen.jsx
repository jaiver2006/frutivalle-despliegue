// Resume unidades, subtotal, envío y total; confirma el pedido con una interacción local.
import { useState } from "react";
import { Link } from "react-router-dom";
import useCarritoStore from "../store/useCarritoStore.js";
import { formatoMoneda } from "../utils/formato.js";
export default function Resumen() {
  const { productos, vaciarCarrito } = useCarritoStore();
  const [confirmado, setConfirmado] = useState(false);
  const unidades = productos.reduce((s, p) => s + p.cantidad, 0);
  const subtotal = productos.reduce(
    (s, p) => s + p.precio * 4000 * p.cantidad,
    0,
  );
  const envio = productos.length ? 0 : 0;
  const confirmar = () => {
    setConfirmado(true);
    vaciarCarrito();
  };
  if (confirmado)
    return (
      <div className="vacio">
        <span>✓</span>
        <h2>¡Pedido confirmado!</h2>
        <p>
          Gracias por comprar en FrutValle. Tu pedido de demostración fue
          registrado.
        </p>
        <Link className="boton" to="/">
          Volver al inicio
        </Link>
      </div>
    );
  return (
    <div className="resumen">
      <div>
        <p className="sobretitulo">ÚLTIMO PASO</p>
        <h2>Resumen de tu pedido</h2>
        <p>Verifica las cantidades y el valor antes de confirmar.</p>
        {productos.length ? (
          productos.map((p) => (
            <div className="resumen__producto" key={p.id}>
              <span>
                {p.titulo} × {p.cantidad}
              </span>
              <b>{formatoMoneda(p.precio * 4000 * p.cantidad)}</b>
            </div>
          ))
        ) : (
          <p className="alerta">No hay productos en tu canasta.</p>
        )}
      </div>
      <aside className="panel-total">
        <div>
          <span>Unidades</span>
          <b>{unidades}</b>
        </div>
        <div>
          <span>Subtotal</span>
          <b>{formatoMoneda(subtotal)}</b>
        </div>
        <div>
          <span>Envío</span>
          <b>{formatoMoneda(envio)}</b>
        </div>
        <div className="panel-total__total">
          <span>Total</span>
          <strong>{formatoMoneda(subtotal + envio)}</strong>
        </div>
        <button
          className="boton boton--ancho"
          disabled={!productos.length}
          onClick={confirmar}
        >
          Confirmar pedido
        </button>
        <Link className="volver" to="/compras">
          ← Volver a la canasta
        </Link>
      </aside>
    </div>
  );
}
