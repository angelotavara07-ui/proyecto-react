import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import AlumnoCard from './components/AlumnoCard';
import Contador from './components/Contador';
import AlumnoForm from './components/AlumnoForm';

function App() {

    // Estado de alumnos
    const [alumnos, setAlumnos] = useState([]);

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

    // Ejecutar una vez al cargar
    useEffect(() => {

        obtenerAlumnos();

    }, []);

    return (
        <>

            <Navbar />

            <div className="container mt-5 pt-5">

                <h2 className="mb-4">
                    Directorio de Alumnos
                </h2>

                {/* Formulario */}
                <AlumnoForm
                    recargarAlumnos={obtenerAlumnos}
                />

                

                {/* Tarjetas */}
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

            </div>

        </>
    );
}

export default App;