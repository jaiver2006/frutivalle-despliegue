// Vista de error 404 para cualquier dirección que no esté declarada en las rutas.
import { Link } from "react-router-dom";
export default function NoEncontrado() {
  return (
    <div className="vacio">
      <strong className="codigo-404">404</strong>
      <h2>Página no encontrada</h2>
      <p>La dirección que buscas no existe.</p>
      <Link className="boton" to="/">
        Regresar al inicio
      </Link>
    </div>
  );
}
