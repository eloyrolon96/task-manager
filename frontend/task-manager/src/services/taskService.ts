import api from './api';

export enum TaskItemStatus {
  Pending = 0,
  InProgress = 1,
  Completed = 2
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskItemStatus;
  createdAt: string;
  dueDate: string | null;
  projectId: number;
  userId: string;
}

export interface CreateTaskData {
  title: string;
  description: string;
  status: TaskItemStatus;
  dueDate: string | null;
  projectId: number;
}

export interface EditTaskData {
  title: string;
  description: string;
}

export const getTasks = async (projectId: number): Promise<Task[]> => {
  const response = await api.get(`/Task/${projectId}`);
  return response.data;
};

export const getTask = async (taskId: number): Promise<EditTaskData> => {
  const response = await api.get(`Task/detail/${taskId}`);
  return response.data;
};

export const createTask = async (data: CreateTaskData): Promise<Task> => {
  const response = await api.post('/Task', data);
  return response.data;
};

export const updateTaskStatus = async (id: number, status: TaskItemStatus): Promise<Task> => {
  const response = await api.put(`/Task/${id}/status`, status, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
  return response.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await api.delete(`/Task/${id}`);
};

export const editTask = async (id: number, data: EditTaskData ): Promise<void> => {
  const response = await api.put(`/Task/${id}`, data);
  return response.data;
};