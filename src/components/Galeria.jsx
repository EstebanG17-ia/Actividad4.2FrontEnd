import Tarjeta from "./Tarjeta";
import tarjetas from "../data/tarjetas";

function Galeria() {
  return (
    <section className="galeria" id="galeria">
      {tarjetas.map((t) => (
        <Tarjeta
          key={t.id}
          titulo={t.titulo}
          descripcion={t.descripcion}
          imagen={t.imagen}
        />
      ))}
    </section>
  );
}

export default Galeria;
