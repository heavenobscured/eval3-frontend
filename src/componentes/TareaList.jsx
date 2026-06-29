import React from 'react';
import TareaItem from './TareaItem';

function TareaList({ tareas, onEliminar, onToggle, onEditar }) {
  if (tareas.length === 0) {
    return <p className="text-muted">No hay tareas todavía.</p>;
  }

  return (
    <ul className="list-group">
      {tareas.map((tarea) => (
        <TareaItem
          key={tarea.id}
          tarea={tarea}
          onEliminar={onEliminar}
          onToggle={onToggle}
          onEditar={onEditar}
        />
      ))}
    </ul>
  );
}

export default TareaList;