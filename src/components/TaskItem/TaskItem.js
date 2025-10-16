import React, { useContext } from 'react';
import TaskContext from '../../context/TaskContext';
import styles from './TaskItem.module.css';
import { Link } from 'react-router-dom';

export default function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <li className={styles.item}>
      <div className={styles.left}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <span className={task.completed ? styles.titleCompleted : styles.title}>{task.title}</span>
          <div className={styles.actions}>
            <Link to={`/edit/${task.id}`} className={styles.edit}>Editar</Link>
            <button className={styles.delete} onClick={() => {
              if (window.confirm('¿Eliminar tarea?')) deleteTask(task.id);
            }}>Eliminar</button>
          </div>
        </div>
        {task.description && <div className={styles.desc}>{task.description}</div>}
      </div>
    </li>
  );
}