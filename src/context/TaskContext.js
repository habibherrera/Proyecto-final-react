import React, { createContext, useReducer, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';

const TaskContext = createContext();

const initialState = { tasks: [], filter: 'all', search: '' };

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD': return { ...state, tasks: action.payload || [] };
    case 'ADD': return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'TOGGLE':
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t) };
    case 'EDIT':
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, ...action.payload.updates } : t) };
    case 'DELETE': return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case 'SET_FILTER': return { ...state, filter: action.payload };
    case 'SET_SEARCH': return { ...state, search: action.payload };
    default: return state;
  }
}

export function TaskProvider({ children }) {
  const [persisted, setPersisted] = useLocalStorage('tasks_v1', initialState.tasks);
  const [state, dispatch] = useReducer(reducer, { ...initialState, tasks: persisted || [] });

  useEffect(() => { setPersisted(state.tasks); }, [state.tasks, setPersisted]);

  const addTask = ({ title, description }) => {
    const newTask = { id: uuidv4(), title, description: description || '', completed: false, createdAt: Date.now() };
    dispatch({ type: 'ADD', payload: newTask });
  };

  const toggleTask = (id) => dispatch({ type: 'TOGGLE', payload: id });
  const editTask = (id, updates) => dispatch({ type: 'EDIT', payload: { id, updates } });
  const deleteTask = (id) => dispatch({ type: 'DELETE', payload: id });
  const setFilter = (f) => dispatch({ type: 'SET_FILTER', payload: f });
  const setSearch = (q) => dispatch({ type: 'SET_SEARCH', payload: q });

  return (
    <TaskContext.Provider value={{ ...state, addTask, toggleTask, editTask, deleteTask, setFilter, setSearch }}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskContext;