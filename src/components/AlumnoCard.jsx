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
      if(estado === 'matriculado') {
        setEstado('inactivo');
        
      } else {
        setEstado('matriculado');
      }
    }

    return ( 
                <div className="col-md-4 mb-3"> 
                  <div className="card shadow-sm h-100"> 
                      <div className="card-body"> 
                      <div className="text-center my-3">

                <img
                    src={
                        foto
                            ? `http://127.0.0.1:8000/storage/${foto}`
                            : defaultUser
                    }

                    alt="Alumno"

                    className="rounded-circle"

                    width="120"
                    height="120"

                    style={{
                        objectFit: 'cover'
                    }}
                />

                </div>
                <h5 className="card-title text-primary">{nombre}</h5> 
                <h6 className="card-subtitle mb-2 text-muted">{carrera}</h6> 
                <div className="d-flex justify-content-between align-items-center"> 
                    <span className={`badge ${badgeColor}`}>{estado}</span> 
                <div> 
                    <button className="btn btn-sm btn-outline-success me-2" onClick={cambiarEstado}>Cambiar Estado</button> 
                    <button className="btn btn-sm btn-outline-warning me-2">Editar</button> 
                    <button className="btn btn-sm btn-outline-danger">Eliminar</button> 
                </div> 
            </div> 
        </div> 
    </div> 
  </div> 
    ); 
  }; 
  export default AlumnoCard;