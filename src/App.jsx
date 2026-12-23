
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskmateTasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [deadline, setDeadline] = useState('')
  const [category, setCategory] = useState('Assignments')
  const [priority, setPriority] = useState('Medium')
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('earliest')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    localStorage.setItem('taskmateTasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('Please enter a task title')
      return
    }

    const newTask = {
  id: Date.now(),
  title,
  description,
  deadline,
  category,
  priority,
  completed: false
}

    setTasks([...tasks, newTask])
    setTitle('')
    setDescription('')
    setDeadline('')
    setCategory('Assignments')
    setPriority('Medium')
  }

  const completeTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }
const editTask = (task) => {
  setEditingTaskId(task.id)
  setTitle(task.title)
  setDescription(task.description)
  setDeadline(task.deadline)
  setCategory(task.category || 'Assignments')
  setPriority(task.priority || 'Medium')
}
const updateTask = (e) => {
  e.preventDefault()

  if (!title.trim()) {
    alert('Please enter a task title')
    return
  }

  setTasks(tasks.map(task =>
    task.id === editingTaskId
      ? { ...task, title, description, deadline, category, priority }
      : task
  ))

  setEditingTaskId(null)
  setTitle('')
  setDescription('')
  setDeadline('')
  setCategory('Assignments')
  setPriority('Medium')
}
  const filteredTasks = tasks
  .filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      categoryFilter === 'All' || task.category === categoryFilter

    return matchesSearch && matchesCategory
  })
  .sort((a, b) => {
    if (!a.deadline) return 1
    if (!b.deadline) return -1

    return sortOrder === 'earliest'
      ? new Date(a.deadline) - new Date(b.deadline)
      : new Date(b.deadline) - new Date(a.deadline)
  })

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(task => task.completed).length
  const pendingTasks = totalTasks - completedTasks
  const progressPercentage = totalTasks === 0
  ? 0
  : Math.round((completedTasks / totalTasks) * 100)
const isOverdue = (task) => {
  if (!task.deadline || task.completed) {
    return false
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const deadlineDate = new Date(task.deadline + 'T00:00:00')

  return deadlineDate < today
}
  return (
    <div className="app">

      <aside className="sidebar">
        <h2>TaskMate<span>.</span></h2>

        <p className="menu-title">MENU</p>

        <nav>
          <a className="active" href="#">Dashboard</a>
          <a href="#my-tasks">My Tasks</a>
          <a href="#completed">Completed</a>
        </nav>

        <div className="sidebar-bottom">
          <p>Stay organised.</p>
          <small>Make every day count!</small>
        </div>
      </aside>

      <main className="main">

        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your study overview.</p>
          </div>

          <div className="profile">S</div>
        </header>

        <section className="welcome">
          <h2>Welcome to TaskMate 👋</h2>
          <p>Plan your work. Manage your time. Achieve your goals.</p>
        </section>

        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search tasks by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
<div className="category-filters">
  <div className="sort-box">
  <label>Sort by Deadline:</label>

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="earliest">Earliest First</option>
    <option value="latest">Latest First</option>
  </select>
</div>
  {['All', 'Assignments', 'Studying', 'Projects', 'Personal'].map(item => (
    <button
      key={item}
      className={categoryFilter === item ? 'filter-btn active-filter' : 'filter-btn'}
      onClick={() => setCategoryFilter(item)}
    >
      {item}
    </button>
  ))}
</div>
        <section className="stats">
<section className="progress-section">
  <h2>Task Completion Progress</h2>

  <div className="progress-info">
    <span>Overall Progress</span>
    <strong>{progressPercentage}%</strong>
  </div>

  <div className="progress-track">
    <div
      className="progress-fill"
      style={{ width: `${progressPercentage}%` }}
    ></div>
  </div>

  <p>{completedTasks} of {totalTasks} tasks completed</p>
</section>
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
          </div>

          <div className="stat-card">
            <p>Pending Tasks</p>
            <h2>{pendingTasks}</h2>
          </div>

          <div className="stat-card">
            <p>Completed Tasks</p>
            <h2>{completedTasks}</h2>
          </div>

        </section>

        <section className="add-task">
          <h2>Add New Task</h2>

          <form onSubmit={editingTaskId ? updateTask : addTask}>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
<label>Task Category</label>

<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="Assignments">Assignments</option>
  <option value="Studying">Studying</option>
  <option value="Projects">Projects</option>
  <option value="Personal">Personal</option>
</select>
<label>Task Priority</label>

<select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
>
  <option value="High">High</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
</select>
            <label>Task Deadline</label>

            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />

            <button type="submit">
  {editingTaskId ? 'Update Task' : '+ Add Task'}
</button>
          </form>
        </section>

        <section className="tasks" id="my-tasks">
          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <div className="empty">
              <h3>No tasks yet!</h3>
              <p>Your tasks will appear here when you add them.</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty">
              <h3>No matching tasks found!</h3>
              <p>Try searching with another task title.</p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map(task => (
                <div className="task-item" key={task.id}>

                  <div className="task-details">
                    <h3 className={task.completed ? 'finished' : ''}>
                      {task.title}
                    </h3>

                    <p>{task.description}</p>
<p className="task-category">
  Category: {task.category}
</p>
<p className={`task-priority priority-${(task.priority || 'Medium').toLowerCase()}`}>
  Priority: {task.priority || 'Medium'}
</p>
                    {task.deadline && (
                      <small>Deadline: {task.deadline}</small>
                    )}

                    <p className={task.completed ? 'completed-label' : 'pending-label'}>
                      {task.completed ? 'Completed' : 'Pending'}
                    </p>
                    {isOverdue(task) && (
  <p className="overdue-label">
    Overdue!
  </p>
)}
                  </div>

                  <div className="task-actions">
                    <button
  className="edit-btn"
  onClick={() => editTask(task)}
>
  Edit
</button>
                    <button
                      className="complete-btn"
                      onClick={() => completeTask(task.id)}
                    >
                      {task.completed ? 'Undo' : 'Complete'}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </section>

        <section id="completed">
          <h2></h2>
        </section>

      </main>
    </div>
  )
}

export default App
