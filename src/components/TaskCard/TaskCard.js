import React from 'react';
import { useNavigate } from 'react-router-dom';
// import './TaskCard.css'; // CSS в Column.css

const TaskCard = ({ task }) => {
  const navigate = useNavigate();

  const handleTaskClick = () => {
    navigate(`/tasks/${task.id}`);
  };

  return (
    <div className="task-card" onClick={handleTaskClick}>
      <h4 className="task-title">{task.name}</h4>
      
    </div>
  );
};

export default TaskCard;