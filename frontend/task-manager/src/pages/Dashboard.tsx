import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getProjects, createProject, deleteProject, Project, editProject } from '../services/projectService';
import  ConfirmModal  from '../components/ConfirmModal';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [searching, setSearching] = useState('');


  const [showModal, setShowModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<number | null>(null);

  const filteredProjects = projects.filter(p => 
      p.name.toLowerCase().includes(searching.toLowerCase())
  );

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch {
      console.error('Error loading projects');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const project = await createProject({ name, description });
      setProjects([...projects, project]);
      setName('');
      setDescription('');
      setShowForm(false);
    } catch {
      console.error('Error creating project');
    }
  };

  /*
  const handleDeleteProject = async (id: number) => {
    try {
      await deleteProject(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch {
      console.error('Error deleting project');
    }
  };
  */

  const handleDeleteProject = async (id: number) => {
    setProjectToDelete(id);
    setShowModal(true);
  }

  
  const handleOnConfirm = async () => {
    if (projectToDelete === null) return;
   
    console.log('Usuario en confirm:', user)
    try {
      setShowModal(false);
        await deleteProject(projectToDelete);
        setProjects(projects.filter(p => p.id !== projectToDelete));
        setProjectToDelete(null);
      } catch {
        console.error('Error deleting project');
    }
  }

  const handleOnCancel = async () => {
    setProjectToDelete(null);
    setShowModal(false);
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <nav className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">TaskManager</h1>
        <div className="flex items-center gap-4">
          <span className="text-slate-400 text-sm">Hello, <span className="text-white font-medium">{user?.firstName}</span></span>
          <button
            onClick={handleLogout}
            className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Sign Out
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">My Projects</h2>
            <p className="text-slate-400 text-sm mt-1">{projects.length} projects</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {showForm ? 'Cancel' : '+ New Project'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreateProject} className="bg-slate-800 border border-slate-700 p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">New Project</h3>
            <div className="mb-4">
              <label className="block text-slate-300 text-sm font-medium mb-2">Project Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                placeholder="My awesome project"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-slate-300 text-sm font-medium mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                placeholder="What is this project about?"
                rows={3}
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Create Project
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-400">Loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 bg-slate-800 rounded-xl border border-slate-700">
            <p className="text-slate-400 text-lg mb-2">No projects yet</p>
            <p className="text-slate-500 text-sm">Create your first project to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
          <input
            onChange={(e) => setSearching(e.target.value)}
            type="text"
            placeholder="Search projects..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map(project => (
              <div key={project.id} className="bg-slate-800 border border-slate-700 p-6 rounded-xl hover:border-slate-500 transition-colors">
                <h3 className="text-white font-semibold text-lg mb-2">{project.name}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                <div className="flex justify-between items-center pt-4 border-t border-slate-700">
                  <span className="text-slate-500 text-xs">{project.taskCount} tasks</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/projects/${project.id}`)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-xs font-medium transition-colors"
                    >
                      Open
                    </button>
                    <button
                    onClick={() => navigate(`/projectEdit/${project.id}`)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-xs font-medium transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="bg-slate-700 hover:bg-red-600 text-slate-300 hover:text-white px-3 py-1 rounded-lg text-xs font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
        )}

        {showModal ? (
          <ConfirmModal message='Delete project' onConfirm={handleOnConfirm} onCancel={handleOnCancel}></ConfirmModal>
        ) : null}

      </div>
    </div>
  );
}