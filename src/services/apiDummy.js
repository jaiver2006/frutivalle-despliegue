// Cliente Axios centralizado para consumir DummyJSON y filtrar por categoría.
import axios from "axios";
const apiDummy = axios.create({ baseURL: "https://dummyjson.com" });
export const obtenerCategorias = async () => {
  const respuesta = await apiDummy.get("/products/category-list");
  return respuesta.data;
};
export const obtenerProductosDummy = async (categoria) => {
  const ruta =
    categoria === "todos"
      ? "/products?limit=30"
      : `/products/category/${encodeURIComponent(categoria)}`;
  const respuesta = await apiDummy.get(ruta);
  return respuesta.data.products;
};
