import { BrowserRouter as Router, Routes, Route} //importar componentes necesarios de react-router para manjejar las rutas de la aplicacion

  from "react-router"// Importar los componentes de las paginas y la barra de navegacion

  import Home from "./pages/Home" //importar el componente Home para la pagina de inicio
  import Nav from "./components/Nav" //Importar el componente Nv para la barra de navegacion
  import DragonBall from "./pages/DragonBall" //importar al componente dragonBall para la pagina
  import RickAndmorty from "./pages/RickAndMorty"

function App() { //definir el componente principal de la aplicacion

  return ( //renderizar la aplicacion con el enrutamiento configurado
    <>
        <Router>
          <Nav/>
            <Routes>
              <Route path="/" element={<Home/>} />
              <Route path="/dragon" element={<DragonBall/>} />
              <Route path="/rickAndMorty" element={<RickAndmorty/>}/>
            </Routes>
        </Router>
    </>
  )
}

export default App //Exportar el componente principal para su uso en otras partes de la aplicacion
