
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import Header from './component2/Header';
import ToDoInput from './component2/ToDoInput';
import ToDoList from './component2/ToDoList';
import ProgressBar from './component2/ProgressBar';
import './App.css';

const getTodayDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [date, setDate] = useState(getTodayDate());

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("data")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskName) => {
    const newTask = {
      id: Date.now(),
      name: taskName,
      completed: false,
      completion: 0,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleComplete = (taskId) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task));
  };

  const updateCompletion = (taskId, completion) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, completion:100 } : task));
  };

  const calculateCompletionPercentage = () => {
    if (tasks.length === 0) return 0;
    const totalCompletion = tasks.reduce((acc, task) => acc + Number(task.completion), 0);
    return totalCompletion / tasks.length;
  };

  return (
    <div className="App">
      <Header />
      <ToDoInput addTask={addTask} />
      <ToDoList tasks={tasks} toggleComplete={toggleComplete} updateCompletion={updateCompletion} />
      <ProgressBar completionPercentage={calculateCompletionPercentage()} />
    </div>
  );
};

export default App;
