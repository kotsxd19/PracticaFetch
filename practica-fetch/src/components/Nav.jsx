import { Link } from "react-router"; //importar el componente Link para la navegacion entre paginas

function Nav(){ //definir el componente Nan para la barra de navegacion
    return(
        <nav className="flex items-center justify-betweeb border-b border-b border-salte-200 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-900 text-white">
            <h2 className="m-0 text-lg font-semibold text-while">React Fetching</h2>
            <div className="flex items-center gap-4 text-sm">
                <Link to="/" className="hover:underline">Home</Link>
                <Link to="/dragon" className="hover:underline">DragonBall</Link>
            </div>
          </nav>
    );
}

export default Nav; //exportar el componente para su uso entre otras partes de la aplicacion