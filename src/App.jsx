import Navbar from './components/Navbar';
import AlumnoCard from './components/AlumnoCard';

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row">
        <h2 className="mb-4"> Listado de alumnos </h2>
        <div className="row">
          <AlumnoCard
            nombre="Angelo Tavara"
            carrera="Ingeniería de Sistemas"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Alonso Saavedra"
            carrera="Administración"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Fabio Luzquiños"
            carrera="Contabilidad"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Juan Guerrero"
            carrera="Diseño Gráfico"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Miguel Lopez"
            carrera="Informática"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Josue Rios"
            carrera="Diseño Gráfico"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Mateo Salvador"
            carrera="Ingenieria Ambiental"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Mario Rabelo"
            carrera="Ingenieria con Inteligencia Artificial"
            estado="Inactivo"
          />
        </div>
        </div>
      </div>
      
    </>
  );
}

export default App;