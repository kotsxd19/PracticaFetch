import {Link} from "react-router";

function Nav(){
    return(
        <nav className="flex items-center justify-between border-b border-slate-200 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-900 text-while">
            <h2 className="m-0 text-lg font-semilbold text-while">React Fetching</h2>
            <div className="flex items-center gap-4 text-sm "></div>
                <Link to="/" className="hover:underline text-red-100">
                    Home
                </Link>

                <Link to="/dragon" className="hover:underline text-red-100">
                    DragonBall
                </Link>
                <Link to="/rickAndMorty" className="hover:underline text-red-100">
          Rick And Morty
        </Link>
        </nav>
    )
}
export default Nav;