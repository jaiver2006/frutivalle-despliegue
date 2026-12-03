// Define las rutas principales y coloca todas las páginas dentro del Layout.
import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout.jsx";
import Inicio from "./pages/Inicio.jsx";
import ProductosFetch from "./pages/ProductosFetch.jsx";
import ProductosAxios from "./pages/ProductosAxios.jsx";
import Carrito from "./pages/Carrito.jsx";
import Resumen from "./pages/Resumen.jsx";
import NoEncontrado from "./pages/NoEncontrado.jsx";
import SectionCatalogo from "./sections/SectionCatalogo.jsx";
import SectionCompras from "./sections/SectionCompras.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>
        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
