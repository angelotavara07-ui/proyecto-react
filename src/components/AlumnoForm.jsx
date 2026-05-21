import { useState } from 'react';

const AlumnoForm = ({ recargarAlumnos }) => {

    // Estado del formulario
    const [formulario, setFormulario] = useState({
        nombre: '',
        apellidos: '',
        dni: '',
        fecha_nacimiento: '',
        email: '',
        estado_matricula: 'matriculado',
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

    // Enviar datos a Laravel
    const manejarEnvio = async (e) => {

        e.preventDefault();

        try {

            const formData = new FormData();

            Object.keys(formulario).forEach((key) => {

                // Evitar enviar foto si es null
                if (formulario[key] !== null) {

                    formData.append(key, formulario[key]);

                }

            });

            const respuesta = await fetch(
                'http://127.0.0.1:8000/api/alumnos',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const datos = await respuesta.json();

            if (respuesta.ok) {

                alert('Alumno guardado exitosamente');

                // Limpiar formulario
                setFormulario({
                    nombre: '',
                    apellidos: '',
                    dni: '',
                    fecha_nacimiento: '',
                    email: '',
                    estado_matricula: 'matriculado'
                });

                // Recargar alumnos
                recargarAlumnos();

            } else {

                console.log('Errores de validación:', datos.errors);

                alert(
                    'Error al guardar. Revisa la consola.'
                );
            }

        } catch (error) {

            console.error('Error de conexión:', error);

            alert(
                'No se pudo conectar con el servidor Laravel.'
            );
        }
    };

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-header bg-dark text-white">

                <h5 className="mb-0">
                    Registrar Nuevo Alumno
                </h5>

            </div>

            <div className="card-body">

                <form onSubmit={manejarEnvio}>

                    <div className="row g-3">

                        {/* Nombres */}
                        <div className="col-md-6">

                            <label className="form-label">
                                Nombres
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

                        {/* Fecha */}
                        <div className="col-md-4">

                            <label className="form-label">
                                Fecha de Nacimiento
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

                        {/* Estado */}
                        <div className="col-md-4">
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

                            <label className="form-label">
                                Estado
                            </label>

                            <select
                                className="form-select"
                                name="estado_matricula"
                                value={formulario.estado_matricula}
                                onChange={manejarCambio}
                            >
                                <option value="matriculado">
                                    Matriculado
                                </option>

                                <option value="inactivo">
                                    Inactivo
                                </option>

                            </select>

                        </div>

                        {/* Botón */}
                        <div className="col-12 text-end mt-3">

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Guardar en MySQL
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default AlumnoForm;