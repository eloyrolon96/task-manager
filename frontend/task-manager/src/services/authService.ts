import api from './api';

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
}

export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await api.post('/Auth/register', data);
  return response.data;
};

export const login = async (data: LoginData): Promise<AuthResponse> => {
  const response = await api.post('/Auth/login', data);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
};