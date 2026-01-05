import React, { useState } from 'react';
import { Plus, Trash2, Check, Circle } from 'lucide-react';

// Main App Component
export default function TaskManager() {
  // State: Core React concept - stores data that can change
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React basics', completed: false, priority: 'high' },
    { id: 2, text: 'Build a project', completed: false, priority: 'medium' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [priority, setPriority] = useState('medium');

  // Event Handler: Handle form submission
  const handleAddTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      priority: priority
    };

    // Updating state using spread operator
    setTasks([...tasks, newTask]);
    setInputValue('');
    setPriority('medium');
  };

  // Event Handler: Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Event Handler: Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Conditional Rendering: Filter tasks based on status
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  // Computed values
  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #2a1f3a 100%)',
      padding: '40px 20px',
      fontFamily: '"Bricolage Grotesque", system-ui, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        {/* Header Section */}
        <header style={{
          marginBottom: '48px',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 50%, #ffa600 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '12px',
            letterSpacing: '-0.03em'
          }}>
            Task Flow
          </h1>
          <p style={{
            color: '#a0a0c0',
            fontSize: '1.1rem',
            fontWeight: '300'
          }}>
            Organize your day, one task at a time
          </p>
        </header>

        {/* Stats Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '16px',
          marginBottom: '32px'
        }}>
          <StatCard label="Total Tasks" value={tasks.length} color="#ff6b9d" />
          <StatCard label="Active" value={activeCount} color="#ffa600" />
          <StatCard label="Completed" value={completedCount} color="#00d4aa" />
        </div>

        {/* Add Task Form - Props & Event Handling */}
        <TaskForm
          inputValue={inputValue}
          setInputValue={setInputValue}
          priority={priority}
          setPriority={setPriority}
          handleAddTask={handleAddTask}
        />

        {/* Filter Buttons - Conditional Styling */}
        <FilterButtons filter={filter} setFilter={setFilter} />

        {/* Task List - Lists & Keys, Conditional Rendering */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
        }}>
          {filteredTasks.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  toggleTask={toggleTask}
                  deleteTask={deleteTask}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// Child Component: Task Form (demonstrates Props)
function TaskForm({ inputValue, setInputValue, priority, setPriority, handleAddTask }) {
  return (
    <form onSubmit={handleAddTask} style={{
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '24px',
      marginBottom: '32px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
    }}>
      <div style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap'
      }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          style={{
            flex: '1',
            minWidth: '200px',
            padding: '14px 20px',
            fontSize: '1rem',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            outline: 'none',
            transition: 'all 0.3s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#ff6b9d';
            e.target.style.background = 'rgba(255, 255, 255, 0.08)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            e.target.style.background = 'rgba(255, 255, 255, 0.05)';
          }}
        />
        
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{
            padding: '14px 20px',
            fontSize: '1rem',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          <option value="low" style={{ background: '#1a1f3a' }}>Low Priority</option>
          <option value="medium" style={{ background: '#1a1f3a' }}>Medium Priority</option>
          <option value="high" style={{ background: '#1a1f3a' }}>High Priority</option>
        </select>

        <button
          type="submit"
          style={{
            padding: '14px 28px',
            fontSize: '1rem',
            fontWeight: '600',
            border: 'none',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #ff6b9d, #c44569)',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            boxShadow: '0 4px 15px rgba(255, 107, 157, 0.4)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 157, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 157, 0.4)';
          }}
        >
          <Plus size={20} />
          Add Task
        </button>
      </div>
    </form>
  );
}

// Child Component: Filter Buttons (demonstrates Props & Conditional Styling)
function FilterButtons({ filter, setFilter }) {
  const filters = [
    { value: 'all', label: 'All Tasks' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' }
  ];

  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      marginBottom: '24px',
      justifyContent: 'center',
      flexWrap: 'wrap'
    }}>
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          style={{
            padding: '10px 24px',
            fontSize: '0.95rem',
            fontWeight: '500',
            border: filter === f.value ? '2px solid #ff6b9d' : '2px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            background: filter === f.value ? 'rgba(255, 107, 157, 0.2)' : 'rgba(255, 255, 255, 0.03)',
            color: filter === f.value ? '#ff6b9d' : '#a0a0c0',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            if (filter !== f.value) {
              e.target.style.background = 'rgba(255, 255, 255, 0.08)';
              e.target.style.color = '#fff';
            }
          }}
          onMouseLeave={(e) => {
            if (filter !== f.value) {
              e.target.style.background = 'rgba(255, 255, 255, 0.03)';
              e.target.style.color = '#a0a0c0';
            }
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

// Child Component: Individual Task Item (demonstrates Props, Events)
function TaskItem({ task, toggleTask, deleteTask }) {
  const priorityColors = {
    high: '#ff6b9d',
    medium: '#ffa600',
    low: '#00d4aa'
  };

  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px',
      marginBottom: '12px',
      borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.03)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
      e.currentTarget.style.transform = 'translateX(4px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
      e.currentTarget.style.transform = 'translateX(0)';
    }}
    >
      <button
        onClick={() => toggleTask(task.id)}
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          border: `2px solid ${priorityColors[task.priority]}`,
          background: task.completed ? priorityColors[task.priority] : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          flexShrink: 0
        }}
      >
        {task.completed ? <Check size={16} color="#fff" /> : <Circle size={14} color={priorityColors[task.priority]} />}
      </button>

      <span style={{
        flex: 1,
        color: task.completed ? '#606080' : '#fff',
        fontSize: '1rem',
        textDecoration: task.completed ? 'line-through' : 'none',
        transition: 'all 0.3s ease'
      }}>
        {task.text}
      </span>

      <span style={{
        padding: '4px 12px',
        borderRadius: '6px',
        fontSize: '0.75rem',
        fontWeight: '600',
        background: `${priorityColors[task.priority]}20`,
        color: priorityColors[task.priority],
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {task.priority}
      </span>

      <button
        onClick={() => deleteTask(task.id)}
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          border: 'none',
          background: 'rgba(255, 107, 157, 0.1)',
          color: '#ff6b9d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          flexShrink: 0
        }}
        onMouseEnter={(e) => {
          e.target.style.background = 'rgba(255, 107, 157, 0.2)';
          e.target.style.transform = 'scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'rgba(255, 107, 157, 0.1)';
          e.target.style.transform = 'scale(1)';
        }}
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
}

// Child Component: Empty State (Conditional Rendering)
function EmptyState({ filter }) {
  const messages = {
    all: "No tasks yet. Add your first task above!",
    active: "All tasks completed! Great job! 🎉",
    completed: "No completed tasks yet. Keep going!"
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '60px 20px',
      color: '#a0a0c0'
    }}>
      <div style={{
        fontSize: '4rem',
        marginBottom: '16px',
        opacity: 0.3
      }}>
        📝
      </div>
      <p style={{
        fontSize: '1.1rem',
        margin: 0
      }}>
        {messages[filter]}
      </p>
    </div>
  );
}

// Child Component: Stat Card (demonstrates Reusable Components with Props)
function StatCard({ label, value, color }) {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '20px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      textAlign: 'center',
      transition: 'transform 0.3s ease'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{
        fontSize: '2rem',
        fontWeight: '700',
        color: color,
        marginBottom: '4px'
      }}>
        {value}
      </div>
      <div style={{
        fontSize: '0.85rem',
        color: '#a0a0c0',
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </div>
    </div>
  );
}