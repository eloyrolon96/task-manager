import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTasks, createTask, updateTaskStatus, deleteTask, Task, TaskItemStatus } from '../services/taskService';

export default function Projects() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks(Number(id));
      setTasks(data);
    } catch {
      console.error('Error loading tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const task = await createTask({
        title,
        description,
        status: TaskItemStatus.Pending,
        dueDate: dueDate || null,
        projectId: Number(id)
      });
      setTasks([...tasks, task]);
      setTitle('');
      setDescription('');
      setDueDate('');
      setShowForm(false);
    } catch {
      console.error('Error creating task');
    }
  };

  const handleUpdateStatus = async (taskId: number, status: TaskItemStatus) => {
    try {
      const updated = await updateTaskStatus(taskId, status);
      setTasks(tasks.map(t => t.id === taskId ? updated : t));
    } catch {
      console.error('Error updating task');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await deleteTask(taskId);
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch {
      console.error('Error deleting task');
    }
  };

  const handleEditTask = async (taskId: number) => {
    
  }

  const getStatusLabel = (status: TaskItemStatus) => {
    switch (status) {
      case TaskItemStatus.Pending: return 'Pending';
      case TaskItemStatus.InProgress: return 'In Progress';
      case TaskItemStatus.Completed: return 'Completed';
    }
  };

  const getStatusColor = (status: TaskItemStatus) => {
    switch (status) {
      case TaskItemStatus.Pending: return 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20';
      case TaskItemStatus.InProgress: return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case TaskItemStatus.Completed: return 'bg-green-500/10 text-green-400 border border-green-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <nav className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">TaskManager</h1>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-4 py-2 rounded-lg text-sm transition-colors"
        >
          ← Back to Projects
        </button>
      </nav>

      <div className="max-w-4xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Tasks</h2>
            <p className="text-slate-400 text-sm mt-1">{tasks.length} tasks</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {showForm ? 'Cancel' : '+ New Task'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreateTask} className="bg-slate-800 border border-slate-700 p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">New Task</h3>
            <div className="mb-4">
              <label className="block text-slate-300 text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                placeholder="Task title"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-slate-300 text-sm font-medium mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                placeholder="Task description"
                rows={3}
              />
            </div>
            <div className="mb-4">
              <label className="block text-slate-300 text-sm font-medium mb-2">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Create Task
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-400">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 bg-slate-800 rounded-xl border border-slate-700">
            <p className="text-slate-400 text-lg mb-2">No tasks yet</p>
            <p className="text-slate-500 text-sm">Create your first task to get started</p>
          </div>
        ) : ( 
          <div className="flex flex-col gap-3">
            {tasks.map(task => {

              const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== TaskItemStatus.Completed;

              return(
                <div key={task.id} className="bg-slate-800 border border-slate-700 p-5 rounded-xl hover:border-slate-500 transition-colors">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-white font-semibold">{task.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                          {getStatusLabel(task.status)}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm">{task.description}</p>
                      {task.dueDate && (
                        <p className={`text-xs mt-2 ${isOverdue ? 'text-red-400' : 'text-slate-500'}`}>
                            Due: {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <select
                        value={task.status}
                        onChange={(e) => handleUpdateStatus(task.id, Number(e.target.value))}
                        className="bg-slate-700 border border-slate-600 text-slate-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-blue-500"
                      >
                        <option value={TaskItemStatus.Pending}>Pending</option>
                        <option value={TaskItemStatus.InProgress}>In Progress</option>
                        <option value={TaskItemStatus.Completed}>Completed</option>
                      </select>
                      <button
                        onClick={() => navigate(`/taskEdit/${task.id}`)}
                        className="bg-slate-700 hover:bg-blue-600 text-slate-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="bg-slate-700 hover:bg-red-600 text-slate-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  );
}