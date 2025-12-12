import React, { useState } from 'react';
import './AddTaskForm.css';

const AddTaskForm = ({ columnId, onSubmit, onCancel, sourceTasks }) => {
  const [taskName, setTaskName] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (columnId === 'backlog' && taskName.trim()) {
      onSubmit(taskName);
    } else if (columnId !== 'backlog' && selectedTaskId) {
      onSubmit(selectedTaskId);
    }
  };

  if (columnId === 'backlog') {
    return (
      <form className="add-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="New task title..."
          autoFocus
        />
        <div className="form-buttons">
          <button type="submit" className="submit-btn">Submit</button>
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    );
  }

  // Для других колонок - dropdown
  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <select
        value={selectedTaskId}
        onChange={(e) => setSelectedTaskId(e.target.value)}
        className="task-select"
      >
        <option value="">Select a task...</option>
        {sourceTasks.map(task => (
          <option key={task.id} value={task.id}>
            {task.name}
          </option>
        ))}
      </select>
      <div className="form-buttons">
        <button 
          type="submit" 
          className="submit-btn"
          disabled={!selectedTaskId}
        >
          Submit
        </button>
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddTaskForm;