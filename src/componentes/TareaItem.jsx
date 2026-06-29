import React, { useState } from 'react';

function TareaItem({ tarea, onEliminar, onToggle, onEditar }) {
  const [editando, setEditando] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarea.texto);

  const guardarEdicion = () => {
    if (textoEditado.trim() === '') return;
    onEditar(tarea.id, textoEditado);
    setEditando(false);
  };

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center flex-grow-1">
        <input
          type="checkbox"
          className="form-check-input me-2"
          checked={tarea.completada}
          onChange={() => onToggle(tarea.id)}
        />

        {editando ? (
          <input
            type="text"
            className="form-control"
            value={textoEditado}
            onChange={(e) => setTextoEditado(e.target.value)}
          />
        ) : (
          <div>
            <span
              style={{
                textDecoration: tarea.completada ? 'line-through' : 'none',
                color: tarea.completada ? '#888' : '#000',
              }}
            >
              {tarea.texto}
            </span>
            {(tarea.fecha || tarea.hora) && (
              <small className="d-block text-muted">
                {tarea.fecha} {tarea.hora}
              </small>
            )}
          </div>
        )}
      </div>

      <div>
        {editando ? (
          <button className="btn btn-dark btn-sm me-2" onClick={guardarEdicion}>
            Guardar
          </button>
        ) : (
          <button
            className="btn btn-outline-secondary btn-sm me-2"
            onClick={() => setEditando(true)}
          >
            Editar
          </button>
        )}
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={() => onEliminar(tarea.id)}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default TareaItem;