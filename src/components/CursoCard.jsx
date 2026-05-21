import defaultCourse from '../assets/default-course.png';

const CursoCard = ({
    nombre_curso,
    creditos,
    descripcion,
    foto
}) => {

    return (

        <div className="col-md-4 mb-4">

            <div className="card h-100 shadow border-0">

                {/* IMAGEN */}
                <img
                    src={
                        foto
                            ? `http://127.0.0.1:8000/storage/${foto}`
                            : defaultCourse
                    }

                    alt="Curso"

                    className="card-img-top"

                    style={{
                        height: '220px',
                        objectFit: 'cover'
                    }}
                />

                <div className="card-body">

                    <h5 className="text-primary fw-bold">

                        {nombre_curso}

                    </h5>

                    <p>

                        <strong>
                            Créditos:
                        </strong> {creditos}

                    </p>

                    <p className="text-muted">

                        {descripcion}

                    </p>

                </div>

                <div className="card-footer border-0 pb-4">

                    <button
                        className="btn btn-outline-primary btn-sm me-2"
                    >
                        Editar
                    </button>

                    <button
                        className="btn btn-outline-danger btn-sm"
                    >
                        Eliminar
                    </button>

                </div>

            </div>

        </div>
    );
};

export default CursoCard;