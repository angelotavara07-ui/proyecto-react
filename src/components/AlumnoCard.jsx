import { useState } from 'react';
import defaultUser from '../assets/default-user.png';
// src/components/AlumnoCard.jsx 
const AlumnoCard = ({ nombre, carrera, estadoInicial, foto }) => {

  const [estado, setEstado] = useState(estadoInicial);

  // Lógica simple para cambiar el color del badge según el estado 
  const badgeColor = estado === 'matriculado' ? 'bg-success' : 'bg-secondary';
  // if (estado) === 'Natriculado'){
  // bg-success:   (V)
  //} else {
  // bg-secondary  (F)
  //}


  const cambiarEstado = () => {
    if (estado === 'matriculado') {
      setEstado('inactivo');

    } else {
      setEstado('matriculado');
    }
  }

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

            alt="Alumno"

            className="rounded-circle shadow"

            style={{
              width: '120px',
              height: '120px',
              objectFit: 'cover',
              border: '4px solid white'
            }}
          />

        </div>

        {/* BODY */}
        <div className="card-body text-center">

          <h5 className="card-title text-primary fw-bold">

            {nombre}

          </h5>

          <p className="text-muted mb-3">

            {carrera}

          </p>

          <span className={`badge ${badgeColor} px-3 py-2`}>

            {estado}

          </span>

        </div>

        {/* FOOTER */}
        <div className="card-footer border-0 text-center pb-4">

          <button
            className="btn btn-outline-primary btn-sm me-2"
            onClick={cambiarEstado}
          >
            Cambiar Estado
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
export default AlumnoCard;