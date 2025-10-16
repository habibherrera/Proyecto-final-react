import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import TaskListPage from './pages/TaskListPage';
import EditTaskPage from './pages/EditTaskPage';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.container}>
        <Routes>
          <Route path="/" element={<TaskListPage />} />
          <Route path="/edit/:id" element={<EditTaskPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}