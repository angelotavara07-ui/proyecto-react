const Especializaciones = () => {
    return (
        <section
            id="especializaciones"
            className="bg-light py-5"
        >
            <div className="container">

                <h2 className="text-center mb-5">
                    Especializaciones
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100 p-3">
                            <h4>Desarrollo Web</h4>

                            <p>
                                Aprende React, Laravel y tecnologías modernas.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100 p-3">
                            <h4>Base de Datos</h4>

                            <p>
                                Domina MySQL, SQL Server y modelado de datos.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100 p-3">
                            <h4>Diseño UI/UX</h4>

                            <p>
                                Diseña interfaces modernas y responsivas.
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Especializaciones;