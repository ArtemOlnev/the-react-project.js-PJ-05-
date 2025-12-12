import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadFromLocalStorage } from '../../utils/localStorage';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './TaskDetailPage.css';

const TaskDetailPage = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [description, setDescription] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [originalDescription, setOriginalDescription] = useState('');

  // Загружаем задачу по ID из localStorage
  useEffect(() => {
    const loadTask = () => {
      const savedData = loadFromLocalStorage();
      if (!savedData) {
        navigate('/');
        return;
      }

      // Ищем задачу во всех колонках
      let foundTask = null;
      savedData.forEach(column => {
        const taskInColumn = column.issues.find(t => t.id === taskId);
        if (taskInColumn) {
          foundTask = taskInColumn;
        }
      });

      if (!foundTask) {
        navigate('/');
        return;
      }

      setTask(foundTask);
      const taskDescription = foundTask.description || 'This task has no description';
      setDescription(taskDescription);
      setOriginalDescription(taskDescription);
    };

    loadTask();
  }, [taskId, navigate]);

  // Получаем количество задач для Footer
  const getTaskCounts = () => {
    const savedData = loadFromLocalStorage();
    if (!savedData) return { activeTasks: 0, finishedTasks: 0 };

    const activeTasks = savedData.find(col => col.id === 'backlog')?.issues.length || 0;
    const finishedTasks = savedData.find(col => col.id === 'finished')?.issues.length || 0;
    
    return { activeTasks, finishedTasks };
  };

  const { activeTasks, finishedTasks } = getTaskCounts();

  const handleCloseClick = () => {
    navigate('/');
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    if (!task) return;

    // Сохраняем изменения в localStorage
    const savedData = loadFromLocalStorage();
    if (savedData) {
      const updatedData = savedData.map(column => ({
        ...column,
        issues: column.issues.map(t => 
          t.id === taskId ? { 
            ...t, 
            description: description === 'This task has no description' ? '' : description 
          } : t
        )
      }));
      
      localStorage.setItem('kanbanData', JSON.stringify(updatedData));
      setIsEditing(false);
      setOriginalDescription(description);
      
      // Обновляем локальное состояние задачи
      setTask(prev => prev ? { ...prev, description } : null);
    }
  };

  const handleCancelClick = () => {
    setDescription(originalDescription);
    setIsEditing(false);
  };

  if (!task) {
    return (
      <>
        <Header />
        <main className="task-detail-main">
          <div className="task-detail-container">
            <p>Loading task...</p>
          </div>
        </main>
        <Footer activeTasks={activeTasks} finishedTasks={finishedTasks} />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="task-detail-main">
        <div className="task-detail-container">
          <button className="close-button" onClick={handleCloseClick}>×</button>
          
          <h1 className="task-name">{task.name}</h1>
          
          <div className="description-section">
            <label className="description-label">Description</label>
            
            {isEditing ? (
              <>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="description-edit"
                  rows="10"
                />
                <div className="buttons-container">
                  <button className="save-button" onClick={handleSaveClick}>
                    Save
                  </button>
                  <button className="cancel-button" onClick={handleCancelClick}>
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="description-view">
                  {description}
                </div>
                <div className="buttons-container">
                  <button className="edit-button" onClick={handleEditClick}>
                    Edit
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer activeTasks={activeTasks} finishedTasks={finishedTasks} />
    </>
  );
};

export default TaskDetailPage;