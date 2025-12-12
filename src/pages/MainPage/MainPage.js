import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import KanbanBoard from '../../components/KanbanBoard/KanbanBoard';
import Footer from '../../components/Footer/Footer';
import { loadFromLocalStorage } from '../../utils/localStorage';
import { initialData } from '../../data/mockData';
import './MainPage.css';

const MainPage = () => {
  const [columns, setColumns] = useState([]);
  const [activeTasks, setActiveTasks] = useState(0);
  const [finishedTasks, setFinishedTasks] = useState(0);

  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData) {
      setColumns(savedData);
      // Инициализируем счетчики из сохраненных данных
      const active = savedData.find(col => col.id === 'backlog')?.issues.length || 0;
      const finished = savedData.find(col => col.id === 'finished')?.issues.length || 0;
      setActiveTasks(active);
      setFinishedTasks(finished);
    } else {
      setColumns(initialData);
      // Начальные значения
      setActiveTasks(0);
      setFinishedTasks(0);
    }
  }, []);

  // Callback для обновления счетчиков
  const handleTasksChange = ({ activeTasks, finishedTasks }) => {
    setActiveTasks(activeTasks);
    setFinishedTasks(finishedTasks);
  };

  return (
    <>
      <Header />
      <main className="main-content">
        <KanbanBoard onTasksChange={handleTasksChange} />
      </main>
      <Footer 
        activeTasks={activeTasks}
        finishedTasks={finishedTasks}
      />
    </>
  );
};

export default MainPage;