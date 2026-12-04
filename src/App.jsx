import "./App.css";
import Header from "./components/Header";
import Columnas from "./components/Columnas";
import Galeria from "./components/Galeria";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main id="inicio" className="contenedor">
        <Columnas />
        <Galeria />
      </main>
      <Footer />
    </>
  );
}

export default App;
