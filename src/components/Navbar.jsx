import {Link, NavLink} from "react-router";

export default function Navbar(){
    return (<>

        <nav className="navbar navbar-expand-lg navbar-light bg-white custom-navbar">
            <div className="container">

                <a className="navbar-brand" href="#">
                    MyShop<span>.</span>
                </a>

                <button className="navbar-toggler" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarMenu"
                        aria-controls="navbarMenu"
                        aria-expanded="false"
                        aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarMenu">
                    <ul className="navbar-nav ms-auto gap-2">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>
                                Products
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/addProduct">
                                Add Product
                            </NavLink>
                        </li>
                    </ul>
                </div>

            </div>
        </nav>
    </>)
}