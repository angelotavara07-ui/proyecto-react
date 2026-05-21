import { useState } from 'react';

const ProfesorForm = ({ recargarProfesores }) => {

    const [formulario, setFormulario] = useState({

        nombre: '',
        apellidos: '',
        fecha_nacimiento: '',
        dni: '',
        email: '',
        especialidad: '',
        foto: null
    });

    // Leer inputs
    const manejarCambio = (e) => {

        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    // Guardar profesor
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
                'http://localhost:8000/api/profesores',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const datos = await respuesta.json();

            if (respuesta.ok) {

                alert('Profesor registrado');

                setFormulario({

                    nombre: '',
                    apellidos: '',
                    fecha_nacimiento: '',
                    dni: '',
                    email: '',
                    especialidad: '',
                    foto: null
                });

                recargarProfesores();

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
                    Registrar Profesor
                </h5>

            </div>

            <div className="card-body">

                <form onSubmit={manejarEnvio}>

                    <div className="row g-3">

                        {/* Nombre */}
                        <div className="col-md-6">

                            <label className="form-label">
                                Nombre
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="nombre"
                                value={formulario.nombre}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* Apellidos */}
                        <div className="col-md-6">

                            <label className="form-label">
                                Apellidos
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="apellidos"
                                value={formulario.apellidos}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* Fecha */}
                        <div className="col-md-4">

                            <label className="form-label">
                                Fecha Nacimiento
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                name="fecha_nacimiento"
                                value={formulario.fecha_nacimiento}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* DNI */}
                        <div className="col-md-4">

                            <label className="form-label">
                                DNI
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="dni"
                                value={formulario.dni}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* Email */}
                        <div className="col-md-4">

                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={formulario.email}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* Especialidad */}
                        <div className="col-md-6">

                            <label className="form-label">
                                Especialidad
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="especialidad"
                                value={formulario.especialidad}
                                onChange={manejarCambio}
                                required
                            />

                        </div>

                        {/* Foto */}
                        <div className="col-md-6">

                            <label className="form-label">
                                Foto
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
                                Guardar Profesor
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default ProfesorForm;