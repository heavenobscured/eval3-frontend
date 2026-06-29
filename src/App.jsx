import React from 'react';
import TareaForm from './componentes/TareaForm';
import TareaList from './componentes/TareaList';
import useLocalStorage from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [tareas, setTareas] = useLocalStorage('tareas', []);

  const agregarTarea = (nuevaTarea) => {
    setTareas([...tareas, nuevaTarea]);
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  const toggleTarea = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((t) => (t.id === id ? { ...t, texto: nuevoTexto } : t))
    );
  };

  return (
    <div className="app-container">
      <h1 className="app-title"> mi lista de tareas</h1>
      <TareaForm onAgregar={agregarTarea} />
      <TareaList
        tareas={tareas}
        onEliminar={eliminarTarea}
        onToggle={toggleTarea}
        onEditar={editarTarea}
      />
    </div>
  );
}

export default App;