import React, { useContext } from 'react';
import TaskForm from '../components/TaskForm/TaskForm';
import TaskList from '../components/TaskList/TaskList';
import TaskContext from '../context/TaskContext';

export default function TaskListPage() {
  const { setFilter, filter, setSearch } = useContext(TaskContext);

  return (
    <div>
      <TaskForm />
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <div>
          <button onClick={() => setFilter('all')} disabled={filter === 'all'}>Todas</button>
          <button onClick={() => setFilter('pending')} disabled={filter === 'pending'}>Pendientes</button>
          <button onClick={() => setFilter('completed')} disabled={filter === 'completed'}>Completadas</button>
        </div>
        <div style={{marginLeft:'auto'}}>
          <input placeholder="Buscar..." onChange={(e)=> setSearch(e.target.value)} />
        </div>
      </div>
      <TaskList />
    </div>
  );
}