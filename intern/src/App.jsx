import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { v4 as uuidv4 } from 'uuid'; // we need to install this

function App() {
  // Load tasks from local storage or use empty array
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('studyTasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [];
    }
  });

  // Save tasks to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('studyTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Calculate stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="app-container">
      <header className="header animate-slide-in">
        <h1>StudyPlanner</h1>
        <p>Organize your tasks, ace your classes.</p>
      </header>
      
      <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <Dashboard 
          total={totalTasks} 
          completed={completedTasks} 
          pending={pendingTasks} 
        />
        
        <TaskForm onAddTask={addTask} />
        
        <TaskList 
          tasks={tasks} 
          onToggle={toggleTaskStatus} 
          onDelete={deleteTask} 
        />
      </main>
    </div>
  );
}

export default App;
