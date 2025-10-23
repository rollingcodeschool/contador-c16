import Conceptos from "./components/Conceptos";
import Contador from "./components/Contador";
import Teoria from "./components/Teoria";

function App() {
  // aqui iria la logica del componente
  const codComision = "web16 2025 módulo 2";

  return (
    // aqui tambien puedo agregar logica
    <>
      <header className="py-3 text-center">
        <h1 className="display-4">Primera app con react</h1>
      </header>
      <main className="container">
        <Teoria></Teoria>
        {/* <Teoria   /> */}
        <Conceptos
          codComision={codComision}
          tema="React"
          version={19}
        ></Conceptos>
        <Contador></Contador>
      </main>
    </>
  );
}

export default App;
