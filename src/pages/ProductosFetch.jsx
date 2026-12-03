// Obtiene productos de FakeStoreAPI con fetch, controla carga/errores y permite buscar.
import { useEffect, useMemo, useState } from "react";
import useCarritoStore from "../store/useCarritoStore.js";
import { formatoMoneda } from "../utils/formato.js";

export default function ProductosFetch() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);
  useEffect(() => {
    const controlador = new AbortController();
    const consultar = async () => {
      try {
        setCargando(true);
        setError("");
        const respuesta = await fetch("https://fakestoreapi.com/products", {
          signal: controlador.signal,
        });
        if (!respuesta.ok)
          throw new Error("No fue posible consultar el catálogo.");
        const datos = await respuesta.json();
        setProductos(
          datos.map((p) => ({
            id: `fs-${p.id}`,
            titulo: p.title,
            precio: p.price,
            imagen: p.image,
            categoria: p.category,
            descripcion: p.description,
          })),
        );
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message);
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };
    consultar();
    return () => controlador.abort();
  }, []);
  const filtrados = useMemo(
    () =>
      productos.filter((p) =>
        p.titulo.toLowerCase().includes(busqueda.toLowerCase()),
      ),
    [productos, busqueda],
  );
  if (cargando)
    return (
      <p className="estado">
        <span className="spinner" />
        Cargando productos...
      </p>
    );
  if (error)
    return (
      <div className="alerta">
        <p>{error}</p>
        <button className="boton" onClick={() => window.location.reload()}>
          Reintentar
        </button>
      </div>
    );
  return (
    <>
      <div className="barra-filtros">
        <label htmlFor="buscar-fetch">Buscar producto</label>
        <input
          id="buscar-fetch"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Escribe un nombre..."
        />
      </div>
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
      {filtrados.length === 0 && (
        <p className="estado">
          No hay productos que coincidan con la búsqueda.
        </p>
      )}
    </>
  );
}
