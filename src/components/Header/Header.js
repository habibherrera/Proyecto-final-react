import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>Task Manager</Link>
        <nav>
          <Link to="/" className={styles.link}>Inicio</Link>
        </nav>
      </div>
    </header>
  );
}