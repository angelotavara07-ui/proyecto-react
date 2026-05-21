import logo from '../assets/logo.png';

const Navbar = () => {

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-lg py-3 fixed-top">

            <div className="container">

                {/* LOGO */}
                <a
                    className="navbar-brand d-flex align-items-center fw-bold"
                    href="#"
                >

                    <img
                        src={logo}
                        alt="Logo"
                        width="50"
                        className="me-3"
                    />

                    Sistema Académico

                </a>

                {/* BOTON RESPONSIVE */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContenido"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* OPCIONES */}
                <div
                    className="collapse navbar-collapse"
                    id="navbarContenido"
                >

                    <ul className="navbar-nav ms-auto text-center">

                        <li className="nav-item">

                            <a
                                className="nav-link fw-semibold"
                                href="#alumnos"
                            >
                                Alumnos
                            </a>

                        </li>

                        <li className="nav-item">

                            <a
                                className="nav-link fw-semibold"
                                href="#profesores"
                            >
                                Profesores
                            </a>

                        </li>

                        <li className="nav-item">

                            <a
                                className="nav-link fw-semibold"
                                href="#cursos"
                            >
                                Cursos
                            </a>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    );
};

export default Navbar;