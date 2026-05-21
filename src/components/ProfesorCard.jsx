import defaultUser from '../assets/default-user.png';

const ProfesorCard = ({
    nombre,
    apellidos,
    email,
    especialidad,
    foto
}) => {

    return (

        <div className="col-md-4 mb-4">

            <div className="card h-100 shadow border-0">

                {/* IMAGEN */}
                <div className="text-center pt-4">

                    <img
                        src={
                            foto
                                ? `http://127.0.0.1:8000/storage/${foto}`
                                : defaultUser
                        }

                        alt="Profesor"

                        className="rounded-circle shadow"

                        style={{
                            width: '120px',
                            height: '120px',
                            objectFit: 'cover',
                            border: '4px solid white'
                        }}
                    />

                </div>

                <div className="card-body text-center">

                    <h5 className="text-primary fw-bold">

                        {nombre}

                    </h5>

                    <p className="text-muted">

                        {email}

                    </p>

                    <span className="badge bg-info px-3 py-2">

                        {especialidad}

                    </span>

                </div>

            </div>

        </div>
    );
};

export default ProfesorCard;