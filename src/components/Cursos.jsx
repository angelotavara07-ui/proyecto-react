const Cursos = () => {
    return (
        <section id="cursos" className="container py-5">

            <h2 className="mb-4">
                Cursos
            </h2>

            <div className="row">

                <div className="col-md-4">
                    <div className="card p-3 shadow-sm">
                        <h4>React</h4>
                        <p>Desarrollo frontend moderno.</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card p-3 shadow-sm">
                        <h4>Laravel</h4>
                        <p>Backend profesional con PHP.</p>
                    </div>
                </div>

            </div>

        </section>
    );
};

export default Cursos;