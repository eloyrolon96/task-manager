import api from './api';

export interface Project {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  taskCount: number;
}

export interface CreateProjectData {
  name: string;
  description: string;
}

export const getProjects = async (): Promise<Project[]> => {
  const response = await api.get('/Project');
  return response.data;
};

export const getProject = async (id:number): Promise<Project> => {
  const response = await api.get(`/Project/${id}`);
  return response.data;
};

export const createProject = async (data: CreateProjectData): Promise<Project> => {
  const response = await api.post('/Project', data);
  return response.data;
};

export const deleteProject = async (id: number): Promise<void> => {
  await api.delete(`/Project/${id}`);
};

export const editProject = async (id: number, data: CreateProjectData): Promise<void> => {
  const response = await api.put(`/Project/${id}`, data);
  return response.data;
}