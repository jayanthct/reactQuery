import api from './axios';

export interface Project {
    id: string;
    title: string;
    description: string;
    createdBy: string;
    createdDate: string;
    category: string;
}

export const fetchProjects = async (): Promise<Project[]> => {
    // Artificial delay of 1000ms
    await new Promise(resolve => setTimeout(resolve, 1000));
    const response = await api.get('/projects');
    return response.data;
};

export const fetchProjectById = async (id: string): Promise<Project> => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
};

export const deleteProject = async (id: string): Promise<void> => {
    // Artificial delay of 1000ms
    await new Promise(resolve => setTimeout(resolve, 1000));
    await api.delete(`/projects/${id}`);
};

export const resetProjects = async (): Promise<Project[]> => {
    // Artificial delay of 1000ms
    await new Promise(resolve => setTimeout(resolve, 1000));
    const response = await api.post('/projects/reset');
    return response.data;
};
