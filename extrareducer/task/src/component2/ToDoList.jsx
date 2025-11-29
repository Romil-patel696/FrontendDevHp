/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react';
import Task from './Task';

const ToDoList = ({ tasks, toggleComplete, updateCompletion }) => {
  return (
    <div>
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          updateCompletion={updateCompletion}
        />
      ))}
    </div>
  );
};

export default ToDoList;
