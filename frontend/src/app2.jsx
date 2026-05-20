import { useState, useEffect } from 'react';
import './app2.css';

function App() {
  const [tasks, setTasks] = useState([]); // Tracks the list of tasks
  const [newTitle, setNewTitle] = useState(''); // Tracks what the user types in the input
  const [filter, setFilter] = useState('all');

  const normalizeTask = (task) => ({
    ...task,
    completed: Boolean(task.completed),
  });

  // Run automatically when the application opens in the browser
  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then((res) => res.json())
      .then((data) => setTasks(data.map(normalizeTask)))
      .catch((err) => console.error("Error fetching data:", err));
  } , []);

  // Sends the user's typed task to the backend API
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    fetch('http://localhost:5000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle }),
    })
      .then((res) => res.json())
      .then((savedTask) => {
        setTasks([...tasks, normalizeTask(savedTask)]); // Appends the new server task to the UI list
        setNewTitle(''); // Clears out the text box
      });
  };

  const handleToggleComplete = (taskId) => {
    const previousTasks = tasks;
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task,
    );

    setTasks(updatedTasks);

    const toggledTask = updatedTasks.find((task) => task.id === taskId);
    fetch(`http://localhost:5000/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: toggledTask.completed }),
    }).catch((err) => {
      console.error('Error updating task:', err);
      setTasks(previousTasks);
    });
  };

  const handleDeleteTask = (taskId) => {
    const previousTasks = tasks;
    setTasks(tasks.filter((task) => task.id !== taskId));

    fetch(`http://localhost:5000/tasks/${taskId}`, {
      method: 'DELETE',
    }).catch((err) => {
      console.error('Error deleting task:', err);
      setTasks(previousTasks);
    });
  };

  const handleClearCompleted = () => {
    const completedIds = tasks.filter((task) => task.completed).map((task) => task.id);
    if (completedIds.length === 0) return;

    const previousTasks = tasks;
    setTasks(tasks.filter((task) => !task.completed));

    Promise.all(
      completedIds.map((taskId) =>
        fetch(`http://localhost:5000/tasks/${taskId}`, {
          method: 'DELETE',
        }),
      ),
    ).catch((err) => {
      console.error('Error clearing completed tasks:', err);
      setTasks(previousTasks);
    });
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const pendingCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - pendingCount;

  return (
    <div className="todo-shell">
      <div className="bg-orb bg-orb-left" aria-hidden="true"></div>
      <div className="bg-orb bg-orb-right" aria-hidden="true"></div>

      <main className="todo-app">
        <header className="todo-header">
          <p className="eyebrow">Planner</p>
          <h1>Classroom To-Do</h1>
          <p className="subtitle">Keep assignments focused and on track.</p>
        </header>

        <section className="todo-panel">
          {/* Form to submit a new item */}
          <form onSubmit={handleAddTask} className="task-form">
            <label htmlFor="task-title" className="visually-hidden">
              New task title
            </label>
            <input
              id="task-title"
              type="text"
              placeholder="Type a new assignment..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <button type="submit">Add Task</button>
          </form>

          <div className="task-meta">
            <span>{filteredTasks.length} shown • {tasks.length} total</span>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter tasks">
            <button
              type="button"
              className={`filter-chip ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({tasks.length})
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending ({pendingCount})
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({completedCount})
            </button>
            <button
              type="button"
              className="filter-chip danger-chip"
              onClick={handleClearCompleted}
              disabled={completedCount === 0}
            >
              Clear Completed
            </button>
          </div>

          {/* Renders the list items dynamically */}
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              {tasks.length === 0
                ? 'No tasks yet. Add your first assignment above.'
                : `No ${filter} tasks right now.`}
            </div>
          ) : (
            <ul className="task-list">
              {filteredTasks.map((task, index) => (
                <li
                  key={task.id}
                  className={`task-item ${task.completed ? 'is-complete' : ''}`}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <span className="task-dot" aria-hidden="true"></span>
                  <span className="task-title">{task.title}</span>
                  <div className="task-actions">
                    <button
                      type="button"
                      className="ghost-btn complete-btn"
                      onClick={() => handleToggleComplete(task.id)}
                    >
                      {task.completed ? 'Undo' : 'Done'}
                    </button>
                    <button
                      type="button"
                      className="ghost-btn delete-btn"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
