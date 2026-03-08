import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const TaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim() || !deadline) return;
    
    onAddTask({
      title: title.trim(),
      subject: subject.trim(),
      deadline
    });

    // Reset form
    setTitle('');
    setSubject('');
    setDeadline('');
  };

  return (
    <div className="task-form-container animate-slide-in" style={{ animationDelay: '0.2s' }}>
      <h2>Add New Task</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="title">Task Description</label>
          <input
            type="text"
            id="title"
            className="task-input"
            placeholder="E.g., Read chapter 4..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            className="task-input"
            placeholder="E.g., Math"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="deadline">Deadline</label>
          <input
            type="date"
            id="deadline"
            className="task-input"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
          />
        </div>
        
        <button 
          type="submit" 
          className="btn-add"
          disabled={!title.trim() || !subject.trim() || !deadline}
        >
          <Plus size={20} />
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
