const Login = () => {
    return (
        <section
            id="login"
            className="bg-dark text-white py-5"
        >
            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-md-5">

                        <div className="card shadow p-4">

                            <h2 className="text-center mb-4 text-dark">
                                Iniciar Sesión
                            </h2>

                            <form>

                                <div className="mb-3">
                                    <label className="form-label text-dark">
                                        Correo
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label text-dark">
                                        Contraseña
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                    />
                                </div>

                                <button className="btn btn-primary w-100">
                                    Ingresar
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Login;