import React, { useContext, useMemo } from 'react';
import TaskContext from '../../context/TaskContext';
import TaskItem from '../TaskItem/TaskItem';
import styles from './TaskList.module.css';

export default function TaskList() {
  const { tasks, filter, search } = useContext(TaskContext);

  const filtered = useMemo(() => {
    let list = tasks || [];
    if (filter === 'pending') list = list.filter(t => !t.completed);
    if (filter === 'completed') list = list.filter(t => t.completed);
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q));
    }
    return list.sort((a,b)=> b.createdAt - a.createdAt);
  }, [tasks, filter, search]);

  if (!filtered.length) return <div className={styles.empty}>No hay tareas</div>;

  return (
    <ul className={styles.list}>
      {filtered.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}