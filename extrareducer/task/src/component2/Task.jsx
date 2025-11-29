/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react';

const Task = ({ task, toggleComplete, updateCompletion }) => {
  return (
    <div>
      <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} />
      <span>{task.name}</span>
      <input
        type="range"
        min="0"
        max="100"
        value={task.completion}
        onChange={(e) => updateCompletion(task.id, e.target.value)}
      />
      <span>{task.completion}%</span>
    </div>
  );
};

export default Task;
