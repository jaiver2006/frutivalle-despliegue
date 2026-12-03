// Página de bienvenida con accesos directos a las dos secciones de la tienda.
import { Link } from "react-router-dom";
export default function Inicio() {
  return (
    <div className="inicio">
      <section className="hero">
        <div className="hero__texto">
          <span className="etiqueta">DEL CAMPO A TU MESA</span>
          <h1>
            Lo mejor del Valle, <em>fresco para ti.</em>
          </h1>
          <p>
            Descubre productos para tu día a día y arma tu canasta de forma
            fácil.
          </p>
          <Link className="boton boton--claro" to="/catalogo">
            Explorar productos <span>→</span>
          </Link>
        </div>
        <div
          className="hero__foto"
          role="img"
          aria-label="Canasta con frutas y verduras frescas"
        />
      </section>
      <section className="opciones">
        <article className="opcion opcion--frutas">
          <div>
            <span>01 / VITRINA</span>
            <h2>Encuentra tus favoritos</h2>
            <p>Consulta productos desde nuestro catálogo.</p>
            <Link to="/catalogo">Ver productos →</Link>
          </div>
        </article>
        <article className="opcion opcion--canasta">
          <div>
            <span>02 / TU COMPRA</span>
            <h2>Arma tu canasta</h2>
            <p>Añade productos y ajusta las cantidades.</p>
            <Link to="/compras">Ir a mi canasta →</Link>
          </div>
        </article>
      </section>
      <div className="franja">
        <span>✳ Productos de demostración</span>
        <span>✳ Compra sencilla</span>
        <span>✳ Frescura todos los días</span>
      </div>
    </div>
  );
}
