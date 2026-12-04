function Tarjeta({ titulo, descripcion, imagen }) {
  return (
    <div className="tarjeta">
      <img src={imagen} alt={`${titulo}: ${descripcion}`} />
      <div className="tarjeta__texto">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </div>
  );
}

export default Tarjeta;
