import { useState } from 'react';

const CursoForm = ({ recargarCursos }) => {

    const [formulario, setFormulario] = useState({

        nombre_curso: '',
        creditos: '',
        descripcion: '',
        foto: null
    });

    const manejarCambio = (e) => {

        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    const manejarEnvio = async (e) => {

        e.preventDefault();

        try {

            const formData = new FormData();

            Object.keys(formulario).forEach((key) => {

                if (formulario[key] !== null) {

                    formData.append(
                        key,
                        formulario[key]
                    );
                }
            });

            const respuesta = await fetch(
                'http://127.0.0.1:8000/api/cursos',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const datos = await respuesta.json();

            if (respuesta.ok) {

                alert('Curso registrado');

                setFormulario({

                    nombre_curso: '',
                    creditos: '',
                    descripcion: '',
                    foto: null
                });

                recargarCursos();

            } else {

                console.log(datos);

                alert('Error al registrar');
            }

        } catch (error) {

            console.error(error);

            alert('Error de conexión');
        }
    };

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-header bg-dark text-white">

                <h5 className="mb-0">
                    Registrar Curso
                </h5>

            </div>

            <div className="card-body">

                <form onSubmit={manejarEnvio}>

                    <div className="row g-3">

                        {/* Nombre */}
                        <div className="col-md-6">

                            <label className="form-label">
                                Nombre Curso
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="nombre_curso"
                                value={formulario.nombre_curso}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* Créditos */}
                        <div className="col-md-6">

                            <label className="form-label">
                                Créditos
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                name="creditos"
                                value={formulario.creditos}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* Descripción */}
                        <div className="col-12">

                            <label className="form-label">
                                Descripción
                            </label>

                            <textarea
                                className="form-control"
                                rows="3"
                                name="descripcion"
                                value={formulario.descripcion}
                                onChange={manejarCambio}
                            />

                        </div>

                        {/* Foto */}
                        <div className="col-12">

                            <label className="form-label">
                                Imagen Curso
                            </label>

                            <input
                                type="file"
                                className="form-control"
                                accept="image/*"

                                onChange={(e) => {

                                    setFormulario({
                                        ...formulario,
                                        foto: e.target.files[0]
                                    });

                                }}
                            />

                        </div>

                        {/* Botón */}
                        <div className="col-12 text-end">

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Guardar Curso
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default CursoForm;