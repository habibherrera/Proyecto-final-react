import React, { useState, useEffect, useContext } from 'react';
import TaskContext from '../../context/TaskContext';
import styles from './TaskForm.module.css';
import { useNavigate, useParams } from 'react-router-dom';

export default function TaskForm({ existing }) {
  const { addTask, editTask, tasks } = useContext(TaskContext);
  const navigate = useNavigate();
  const params = useParams();

  const editingId = existing?.id || params?.id;
  const taskToEdit = tasks?.find(t => t.id === editingId);

  const [title, setTitle] = useState(taskToEdit?.title || '');
  const [description, setDescription] = useState(taskToEdit?.description || '');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert('Añade un título');

    if (editingId && taskToEdit) {
      editTask(editingId, { title: title.trim(), description: description.trim() });
      navigate('/');
    } else {
      addTask({ title: title.trim(), description: description.trim() });
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input 
        className={styles.input}
        placeholder="Título de la tarea"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        className={styles.textarea}
        placeholder="Descripción (opcional)"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <div className={styles.controls}>
        <button className={styles.btn} type="submit">{editingId ? 'Guardar' : 'Agregar tarea'}</button>
      </div>
    </form>
  );
}