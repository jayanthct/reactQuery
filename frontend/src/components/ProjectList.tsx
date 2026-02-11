import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchProjects, deleteProject, resetProjects } from '../api/projects';
import ProjectCard from './ProjectCard';
import { HashLoader } from 'react-spinners';
import { Activity, Layers, RotateCcw } from 'lucide-react';
import './Projects.css'; // Re-use original styles

export const ProjectList = () => {
    const queryClient = useQueryClient();

    const { data: projects, isLoading, error } = useQuery({
        queryKey: ['projects'],
        queryFn: fetchProjects,
    });

    const deleteMutation = useMutation({
        mutationFn: deleteProject,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        },
    });

    const resetMutation = useMutation({
        mutationFn: resetProjects,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        },
    });

    if (isLoading) return (
        <div className="loading-container">
            <HashLoader color="#d3815c" size={50} />
        </div>
    );
    if (error) return <div>Error loading projects</div>;

    return (
        <div className="projects-section">
            <div className="projects-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Activity color="#d3815c" size={24} />
                    <h2>My Projects</h2>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        className="btn-create"
                        onClick={() => resetMutation.mutate()}
                        style={{ backgroundColor: 'var(--warm-secondary)', color: 'var(--warm-text)' }}
                    >
                        <RotateCcw size={16} style={{ marginRight: '5px' }} />
                        Reset
                    </button>
                    <button className="btn-create">+ New Project</button>
                </div>
            </div>
            <div className="projects-grid">
                {projects && projects.length === 0 ? (
                    <div className="empty-state">
                        <Layers size={48} color="#d3815c" />
                        <p style={{ color: '#d3815c' }}>No projects available</p>
                        <button
                            className="btn-create"
                            onClick={() => resetMutation.mutate()}
                            style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <RotateCcw size={18} />
                            Reset Projects
                        </button>
                    </div>
                ) : (
                    projects?.map((project) => (
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            createdBy={project.createdBy}
                            createdDate={project.createdDate}
                            category={project.category}
                            onDelete={() => deleteMutation.mutate(project.id)}
                        />
                    ))
                )}
            </div>
            {deleteMutation.isPending && (
                <div className="loading-overlay">
                    <HashLoader color="#d3815c" size={50} />
                </div>
            )}
            {resetMutation.isPending && (
                <div className="loading-overlay">
                    <HashLoader color="#d3815c" size={50} />
                </div>
            )}
        </div>
    );
};
