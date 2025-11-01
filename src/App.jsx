import './App.css'
import { useEffect } from "react";

function App() {
  useEffect(() => {
    document.title = "Escuela De Artes y Oficios Donorione - No Oficial";
  }, []);

  return (
    <>
    <header>
      <h1>Escuela De Artes y Oficios Donorione</h1>
    </header>
     <main>
      <section className='section_informacion_principal'>
        <h3>Bienvenido a El Sitio No Oficial De la escuela Donorione</h3>
        <p>Este sitio solo fue creado para un portafolio personal</p>
      </section>
      <section>
        <h1>Niveles</h1>
        <div className="Niveles">
          <div id="Card">
            <h3>Jardin</h3>
          </div>
          <div id="Card">
            <h3>Primario</h3>
          </div>
          <div id="Card">
            <h3>Secundaria</h3>
          </div>
        </div>
      </section>
      <section>
        <h1></h1>
      </section>
     </main>
     <footer>
        <p>CONTACTO</p>
        <p>Teléfono 1234-56789</p>
        <p>Email: administracion@gmail.com</p>
        <p>Direcion: Avenida 222</p>
     </footer>
    </>
  )
}

export default App
