import React, { useState } from 'react';
import { Trash2, Calendar, BookOpen } from 'lucide-react';

const TaskList = ({ tasks, onToggle, onDelete }) => {
  const [filter, setFilter] = useState('all'); // all, pending, completed

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const isOverdue = (dateString, completed) => {
    if (completed) return false;
    const taskDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Ignore time part for today
    return taskDate < today;
  };

  return (
    <div className="task-list-container animate-slide-in" style={{ animationDelay: '0.3s' }}>
      <div className="task-list-header">
        <h2>Your Tasks</h2>
        <div className="filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks found. Time to relax or add some new goals!</p>
        </div>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => {
            const overdue = isOverdue(task.deadline, task.completed);
            
            return (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-checkbox-container">
                  <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    id={`task-${task.id}`}
                  />
                </div>
                
                <div className="task-content">
                  <label htmlFor={`task-${task.id}`} className="task-title" style={{cursor: 'pointer'}}>
                    {task.title}
                  </label>
                  
                  <div className="task-meta">
                    <span className="task-subject">
                      <BookOpen size={12} className="mr-1" style={{marginRight: '4px'}}/>
                      {task.subject}
                    </span>
                    <span className={`task-deadline ${overdue ? 'overdue' : ''}`}>
                      <Calendar size={14} />
                      {new Date(task.deadline).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                      {overdue && <span style={{marginLeft: '4px', fontSize: '0.7rem', fontWeight: 'bold'}}>(Overdue)</span>}
                    </span>
                  </div>
                </div>
                
                <div className="task-actions">
                  <button 
                    className="btn-delete"
                    onClick={() => onDelete(task.id)}
                    aria-label="Delete task"
                    title="Delete task"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
