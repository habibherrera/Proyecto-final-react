import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskForm from './TaskForm';
import { TaskProvider } from '../../context/TaskContext';
import { BrowserRouter } from 'react-router-dom';

test('crea una tarea nueva desde el form', () => {
  render(
    <BrowserRouter>
      <TaskProvider>
        <TaskForm />
      </TaskProvider>
    </BrowserRouter>
  );

  const input = screen.getByPlaceholderText(/Título de la tarea/i);
  const btn = screen.getByRole('button', { name: /Agregar tarea/i });

  fireEvent.change(input, { target: { value: 'Prueba tarea' } });
  fireEvent.click(btn);

  // tras crear, el input debe quedar vacío
  expect(input.value).toBe('');
});