import React from 'react';
import { renderHook, act } from '@testing-library/react-hooks';
import { TaskProvider } from './TaskContext';
import TaskContext from './TaskContext';
import { render } from '@testing-library/react';

test('TaskProvider permite agregar y eliminar tareas', () => {
  // render a consuming component
  let contextValue;
  function Consumer() {
    contextValue = React.useContext(TaskContext);
    return null;
  }
  render(
    <TaskProvider>
      <Consumer />
    </TaskProvider>
  );

  act(() => contextValue.addTask({ title: 't1' }));
  expect(contextValue.tasks.length).toBe(1);

  const id = contextValue.tasks[0].id;
  act(() => contextValue.deleteTask(id));
  expect(contextValue.tasks.length).toBe(0);
});