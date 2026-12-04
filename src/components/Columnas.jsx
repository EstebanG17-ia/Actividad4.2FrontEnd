function Columnas() {
  return (
    <section className="columnas" id="nosotros">
      <article className="columnas__principal">
        <h2>Sobre este sitio</h2>
        <p>
          Esta página se adapta a teléfonos, tabletas y computadoras usando
          media queries con un enfoque mobile first.
        </p>
        <p>
          Los estilos base son los del teléfono, y las media queries solo
          agregan cambios para pantallas más grandes.
        </p>
      </article>
      <aside className="columnas__secundaria" id="contacto">
        <h3>Contacto</h3>
        <ul>
          <li>Correo: contacto@ejemplo.com</li>
          <li>Teléfono: 664 000 0000</li>
          <li>Horario: Lun a Vie, 9:00 a 18:00</li>
        </ul>
      </aside>
    </section>
  );
}

export default Columnas;
