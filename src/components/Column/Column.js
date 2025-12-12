import React, { useState, useEffect, useRef } from 'react';
import TaskCard from '../TaskCard/TaskCard';
import AddTaskForm from '../AddTaskForm/AddTaskForm';
import './Column.css';

const Column = ({ column, onAddTask, onMoveTask }) => {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [columnHeight, setColumnHeight] = useState(197); // Начальная высота 197px
  const [hasScroll, setHasScroll] = useState(false);
  const columnRef = useRef(null);
  const tasksContainerRef = useRef(null);
  
  // Статические заголовки для каждой колонки
  const getHeaderTask = () => {
    switch(column.id) {
      case 'backlog':
        return 'Login page – performance issues';
      case 'ready':
        return 'Shop page – performance issues';
      case 'in-progress':
        return 'User page – performance issues';
      case 'finished':
        return 'Main page – performance issues';
      default:
        return '';
    }
  };

  const headerTask = getHeaderTask();
  
  const handleAddClick = () => {
    setIsAddingTask(true);
  };

  const handleSubmitTask = (taskData) => {
    if (column.id === 'backlog') {
      onAddTask(column.id, taskData);
    } else if (onMoveTask) {
      onMoveTask.handleMove(taskData);
    }
    setIsAddingTask(false);
  };

  const handleCancelAdd = () => {
    setIsAddingTask(false);
  };

  useEffect(() => {
    const calculateHeight = () => {
      const tasksCount = column.issues.length;
      
      if (tasksCount === 0) {
        // Без добавленных задач: начальная высота 197px
        setColumnHeight(197);
        setHasScroll(false);
        if (columnRef.current) {
          columnRef.current.classList.remove('scrollable');
        }
        return;
      }
      
      // Базовая структура для расчета высоты:
      // 197px - начальная высота (уже включает: заголовок колонки, статическую задачу, кнопку)
      // Каждая добавленная задача: 35px + 15px отступ = 50px
      
      const addedTasksHeight = tasksCount * 50; // 35px задача + 15px отступ
      const totalHeight = 197 + addedTasksHeight;
      
      // Максимальная высота 538px
      const newHeight = Math.min(totalHeight, 538);
      
      // Скролл ТОЛЬКО при достижении 538px
      const needsScroll = newHeight >= 538;
      
      setColumnHeight(newHeight);
      setHasScroll(needsScroll);
      
      if (columnRef.current) {
        if (needsScroll) {
          columnRef.current.classList.add('scrollable');
        } else {
          columnRef.current.classList.remove('scrollable');
        }
      }
    };
    
    calculateHeight();
  }, [column.issues, column.id]);

  const isAddButtonActive = column.id === 'backlog' || 
    (onMoveTask && onMoveTask.sourceColumn.issues.length > 0);

  return (
    <div 
      ref={columnRef}
      className="kanban-column"
      data-column={column.id}
      style={{ 
        height: `${columnHeight}px`,
        maxHeight: '538px'
      }}
    >
      <div className="column-inner">
        <div className="column-header">
          <h3>{column.title}</h3>
        </div>
        
        <div className="tasks-container" ref={tasksContainerRef}>
          <div className="tasks-list">
            {/* Статический заголовок задачи */}
            <div className={`task-card header-task ${hasScroll ? 'scrollable' : ''}`}>
              <h4 className="task-title">{headerTask}</h4>
            </div>
            
            {/* Динамические задачи */}
            {column.issues.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
        
        {isAddingTask ? (
          <AddTaskForm
            columnId={column.id}
            onSubmit={handleSubmitTask}
            onCancel={handleCancelAdd}
            sourceTasks={onMoveTask?.sourceColumn?.issues || []}
          />
        ) : (
          <button 
            className={`add-card-btn ${isAddButtonActive ? 'active' : 'disabled'}`}
            onClick={handleAddClick}
            disabled={!isAddButtonActive}
          >
            <span className="add-card-icon"></span>
            Add card
          </button>
        )}
      </div>
    </div>
  );
};

export default Column;