import React, { useState } from 'react';

function TareaForm({ onAgregar }) {
  const [texto, setTexto] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault();
    if (texto.trim() === '') return;

    onAgregar({
      id: Date.now(),
      texto: texto,
      completada: false,
      fecha: fecha,
      hora: hora,
    });
    setTexto('');
    setFecha('');
    setHora('');
  };

return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="d-flex mb-2">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Escribe una nueva tarea..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit" className="btn btn-dark">
          Agregar
        </button>
      </div>

      <div className="d-flex">
        <input
          type="date"
          className="form-control me-2"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />
        <input
          type="time"
          className="form-control"
          value={hora}
          onChange={(e) => setHora(e.target.value)}
        />
      </div>
    </form>
  );
}

export default TareaForm;