import logo from '../assets/logo.png';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3 fixed-top">
            <div className="container">

                {/* LOGO + TITULO */}
                <a
                    className="navbar-brand d-flex align-items-center fw-bold"
                    href="#inicio"
                >
                    <img
                        src={logo}
                        alt="Logo"
                        width="45"
                        className="me-2"
                    />

                    Matrículas
                </a>

                {/* BOTON RESPONSIVE */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContenido"
                    aria-controls="navbarContenido"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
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
                            <a className="nav-link active" href="#inicio">
                                Inicio
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#cursos">
                                Cursos
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#especializaciones">
                                Especializaciones
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#contactos">
                                Contactos
                            </a>
                        </li>

                        <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                            <a
                                className="btn btn-primary px-4"
                                href="#login"
                            >
                                Login
                            </a>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;