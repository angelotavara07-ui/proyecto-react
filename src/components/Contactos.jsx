const Contactos = () => {
    return (
        <section id="contactos" className="container py-5">

            <h2 className="text-center mb-4">
                Contáctanos
            </h2>

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <form className="card shadow-sm p-4">

                        <div className="mb-3">
                            <label className="form-label">
                                Nombre
                            </label>

                            <input
                                type="text"
                                className="form-control"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Correo
                            </label>

                            <input
                                type="email"
                                className="form-control"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Mensaje
                            </label>

                            <textarea
                                rows="4"
                                className="form-control"
                            ></textarea>
                        </div>

                        <button className="btn btn-primary">
                            Enviar
                        </button>

                    </form>

                </div>

            </div>

        </section>
    );
};

export default Contactos;