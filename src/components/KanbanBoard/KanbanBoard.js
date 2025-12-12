import React, { useState, useEffect } from 'react';
import Column from '../Column/Column';
import { initialData } from '../../data/mockData';
import { saveToLocalStorage, loadFromLocalStorage } from '../../utils/localStorage';
import './KanbanBoard.css';

const KanbanBoard = ({ onTasksChange }) => { // Добавляем пропс
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData) {
      setColumns(savedData);
    } else {
      setColumns(initialData);
    }
  }, []);

  useEffect(() => {
    if (columns.length > 0) {
      saveToLocalStorage(columns);
      
      // Вызываем callback при изменении задач
      if (onTasksChange) {
        const activeTasks = columns.find(col => col.id === 'backlog')?.issues.length || 0;
        const finishedTasks = columns.find(col => col.id === 'finished')?.issues.length || 0;
        onTasksChange({ activeTasks, finishedTasks });
      }
    }
  }, [columns, onTasksChange]);

  const handleAddTask = (columnId, taskName) => {
    if (columnId === 'backlog') {
      const newTask = {
        id: Date.now().toString(),
        name: taskName,
        description: ''
      };
      
      setColumns(prev => prev.map(column => {
        if (column.id === 'backlog') {
          return {
            ...column,
            issues: [...column.issues, newTask]
          };
        }
        return column;
      }));
    }
  };

  const handleMoveTask = (sourceColumnId, targetColumnId, taskId) => {
    setColumns(prev => {
      let taskToMove = null;
      
      const newColumns = prev.map(column => {
        if (column.id === sourceColumnId) {
          const updatedIssues = column.issues.filter(task => {
            if (task.id === taskId) {
              taskToMove = task;
              return false;
            }
            return true;
          });
          return { ...column, issues: updatedIssues };
        }
        return column;
      });

      return newColumns.map(column => {
        if (column.id === targetColumnId && taskToMove) {
          return {
            ...column,
            issues: [...column.issues, taskToMove]
          };
        }
        return column;
      });
    });
  };

  const getSourceTasks = (targetColumnId) => {
    switch(targetColumnId) {
      case 'ready':
        return columns.find(col => col.id === 'backlog')?.issues || [];
      case 'in-progress':
        return columns.find(col => col.id === 'ready')?.issues || [];
      case 'finished':
        return columns.find(col => col.id === 'in-progress')?.issues || [];
      default:
        return [];
    }
  };

  const getSourceColumnId = (targetColumnId) => {
    switch(targetColumnId) {
      case 'ready': return 'backlog';
      case 'in-progress': return 'ready';
      case 'finished': return 'in-progress';
      default: return null;
    }
  };

  return (
    <div className="kanban-board">
      <div className="columns-container">
        {columns.map(column => {
          const sourceColumnId = getSourceColumnId(column.id);
          const sourceTasks = getSourceTasks(column.id);
          
          return (
            <Column
              key={column.id}
              column={column}
              onAddTask={handleAddTask}
              onMoveTask={column.id === 'backlog' ? null : {
                sourceColumn: { id: sourceColumnId, issues: sourceTasks },
                handleMove: (taskId) => handleMoveTask(sourceColumnId, column.id, taskId)
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;