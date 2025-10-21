import Teoria from "./components/Teoria";

function App() {
// aqui iria la logica del componente

  return (
    // aqui tambien puedo agregar logica
    <>
      <header className="py-3 text-center">
        <h1 className="display-4">Primera app con react</h1>
      </header>
      <main className="container">
        <Teoria></Teoria>
        {/* <Teoria/> */}
      </main>
    </>
  );
}

export default App;
