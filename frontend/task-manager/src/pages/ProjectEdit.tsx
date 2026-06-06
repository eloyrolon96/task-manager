import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { editProject, getProject, Project } from '../services/projectService';

export default function ProjectEdit() {

    const { id } = useParams();
    const [description, setDescription] = useState('');
    const [project, setProject] = useState<Project>();
    const [name, setName] = useState('');

    useEffect(() => {
    if (!id) return;

        const fetchProject = async () => {
            const data = await getProject(Number(id));

            setName(data.name);
            setDescription(data.description);

            setProject(data);
        };

        fetchProject();
    }, [id]);

    const navigate = useNavigate();
    const handleEditProject = async (e: React.FormEvent) => {
            e.preventDefault();
            try {
                if(project == null)
                    return;

                await editProject(Number(id), { name, description });
                navigate('/dashboard');
            }catch {
                console.error('Error editing project');
            }
    }

    return(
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

            <form
                onSubmit={handleEditProject}
                className="bg-slate-800 border border-slate-700 p-6 rounded-xl mb-6 max-w-md mx-auto mt-8"
            >
                <div className="mb-4">
                <label className="block text-slate-300 text-sm font-medium mb-2">Project Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                    required
                />
                </div>
                <div className="mb-4">
                <label className="block text-slate-300 text-sm font-medium mb-2">Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                    rows={3}
                />
                </div>
                <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                Edit Project
                </button>
            </form>
        </div>
    );
}