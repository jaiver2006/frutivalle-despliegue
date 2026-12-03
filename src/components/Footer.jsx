// Pie de página con los datos del aprendiz solicitados en la ficha del examen.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer__interior">
        <div>
          <strong>FrutValle</strong>
          <p>Productos frescos para tu hogar.</p>
        </div>
        <p>
          <b>Aprendiz:</b> [jaiver enel teran quintero] · <b>Ficha:</b> 3223899
          · <b>Año:</b> 2026
        </p>
        <small>Catálogos de demostración: FakeStoreAPI y DummyJSON.</small>
      </div>
    </footer>
  );
}
