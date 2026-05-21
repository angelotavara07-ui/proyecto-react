import { useState, useEffect } from 'react';
import ProfesorForm from './components/ProfesorForm';
import ProfesorCard from './components/ProfesorCard';
import Navbar from './components/Navbar';
import AlumnoCard from './components/AlumnoCard';
import Contador from './components/Contador';
import AlumnoForm from './components/AlumnoForm';
import CursoForm from './components/CursoForm';
import CursoCard from './components/CursoCard';

function App() {

    // Estado de alumnos
    const [alumnos, setAlumnos] = useState([]);
    const [profesores, setProfesores] = useState([]);
    const [cursos, setCursos] = useState([]);
    // Obtener alumnos desde Laravel
    const obtenerAlumnos = async () => {

        try {

            const respuesta = await fetch(
                'http://127.0.0.1:8000/api/alumnos'
            );

            const datos = await respuesta.json();

            // Laravel puede devolver:
            // { data: [...] }
            // o directamente [...]
            setAlumnos(datos.data || datos);

        } catch (error) {

            console.error(
                'Error al obtener los alumnos:',
                error
            );
        }
    };
    const obtenerProfesores = async () => {

        try {

            const respuesta = await fetch(
                'http://127.0.0.1:8000/api/profesores'
            );

            const datos = await respuesta.json();

            setProfesores(datos.data || datos);

        } catch (error) {

            console.error(
                'Error al obtener profesores:',
                error
            );
        }
    };
    const obtenerCursos = async () => {

        try {

            const respuesta = await fetch(
                'http://127.0.0.1:8000/api/cursos'
            );

            const datos = await respuesta.json();

            setCursos(datos.data || datos);

        } catch (error) {

            console.error(
                'Error al obtener cursos:',
                error
            );
        }
    };
    // Ejecutar una vez al cargar
    useEffect(() => {

        obtenerAlumnos();

        obtenerProfesores();

        obtenerCursos();
    }, []);

    return (
        <>

            <Navbar />

            <div className="container py-5 mt-5">

                {/* ALUMNOS */}
                <section
                    id="alumnos"
                    className="mb-5 py-5 px-4 bg-white rounded-4 shadow-sm"
                >
                    <h2 className="mb-4">
                        Directorio de Alumnos
                    </h2>

                    <AlumnoForm
                        recargarAlumnos={obtenerAlumnos}
                    />

                    <div className="row mt-4">

                        {alumnos.map((alumno) => (

                            <AlumnoCard
                                key={alumno.id_alumno}

                                nombre={`${alumno.nombre} ${alumno.apellidos}`}

                                carrera={alumno.email}

                                estadoInicial={
                                    alumno.estado_matricula
                                }

                                foto={alumno.foto}
                            />

                        ))}

                    </div>

                </section>

                {/* PROFESORES */}
                <section
                    id="profesores"
                    className="mb-5 py-5 px-4 bg-white rounded-4 shadow-sm"
                >
                    <h2 className="mb-4">
                        Directorio de Profesores
                    </h2>

                    <ProfesorForm
                        recargarProfesores={obtenerProfesores}
                    />

                    <div className="row mt-4">

                        {profesores.map((profesor) => (

                            <ProfesorCard
                                key={profesor.id_profesor}

                                nombre={`${profesor.nombre} ${profesor.apellidos}`}

                                email={profesor.email}

                                especialidad={profesor.especialidad}

                                foto={profesor.foto}
                            />

                        ))}

                    </div>

                </section>

                {/* CURSOS */}
                <section
                    id="cursos"
                    className="mb-5 py-5 px-4 bg-white rounded-4 shadow-sm"
                >

                    <h2 className="mb-4">
                        Directorio de Cursos
                    </h2>

                    <CursoForm
                        recargarCursos={obtenerCursos}
                    />

                    <div className="row mt-4">

                        {cursos.map((curso) => (

                            <CursoCard

                                key={curso.id_curso}

                                nombre_curso={
                                    curso.nombre_curso
                                }

                                creditos={curso.creditos}

                                descripcion={
                                    curso.descripcion
                                }

                                foto={curso.foto}
                            />

                        ))}

                    </div>

                </section>

            </div>

        </>
    );
}

export default App;