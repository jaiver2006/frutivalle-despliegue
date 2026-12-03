// Consume DummyJSON mediante Axios y vuelve a consultar cuando cambia la categoría.
import { useEffect, useState } from "react";
import {
  obtenerCategorias,
  obtenerProductosDummy,
} from "../services/apiDummy.js";
import useCarritoStore from "../store/useCarritoStore.js";
import { formatoMoneda } from "../utils/formato.js";
export default function ProductosAxios() {
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState("todos");
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);
  useEffect(() => {
    obtenerCategorias()
      .then(setCategorias)
      .catch(() => setError("No se pudieron cargar las categorías."));
  }, []);
  useEffect(() => {
    const controlador = new AbortController();
    setCargando(true);
    setError("");
    obtenerProductosDummy(categoria)
      .then((datos) =>
        setProductos(
          datos.map((p) => ({
            id: `dj-${p.id}`,
            titulo: p.title,
            precio: p.price,
            imagen: p.thumbnail,
            categoria: p.category,
            descripcion: p.description,
          })),
        ),
      )
      .catch(() =>
        setError("No fue posible cargar los productos de esta categoría."),
      )
      .finally(() => setCargando(false));
    return () => controlador.abort();
  }, [categoria]);
  const filtrados = productos.filter((p) =>
    p.titulo.toLowerCase().includes(busqueda.toLowerCase()),
  );
  return (
    <>
      <div className="barra-filtros">
        <label htmlFor="categoria">Categoría</label>
        <select
          id="categoria"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="todos">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c.replaceAll("-", " ")}
            </option>
          ))}
        </select>
        <label htmlFor="buscar-axios">Buscar</label>
        <input
          id="buscar-axios"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Nombre del producto..."
        />
      </div>
      {cargando ? (
        <p className="estado">
          <span className="spinner" />
          Cargando productos...
        </p>
      ) : error ? (
        <p className="alerta">{error}</p>
      ) : (
        <div className="rejilla-productos">
          {filtrados.map((p) => (
            <article className="tarjeta-producto" key={p.id}>
              <div className="producto__imagen">
                <img src={p.imagen} alt={p.titulo} loading="lazy" />
              </div>
              <div className="producto__info">
                <small>{p.categoria}</small>
                <h3>{p.titulo}</h3>
                <strong>{formatoMoneda(p.precio * 4000)}</strong>
                <button
                  className="boton boton--producto"
                  onClick={() => agregarProducto(p)}
                >
                  ＋ Agregar a la canasta
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {!cargando && !error && filtrados.length === 0 && (
        <p className="estado">No se encontraron productos.</p>
      )}
    </>
  );
}
