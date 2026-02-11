import { useState } from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "SEMLops",
    description: "End-to-end machine learning operations pipeline for semantic analysis models.",
    createdBy: "CT Jayanth",
    createdDate: "2023-10-15",
    category: "AI"
  },
  {
    id: 2,
    title: "SEMCAT",
    description: "Categorization engine leveraging advanced NLP for automated tagging.",
    createdBy: "Shreya B",
    createdDate: "2023-11-02",
    category: "AI"
  },
  {
    id: 3,
    title: "RAS",
    description: "Revenue Assurance System for ad-tech billing reconciliation.",
    createdBy: "Ruvaid",
    createdDate: "2023-12-10",
    category: "AD"
  },
  {
    id: 4,
    title: "Codev",
    description: "Internal developer platform for rapid ad-campaign deployment.",
    createdBy: "Abhinav",
    createdDate: "2024-01-05",
    category: "AD"
  },
  {
    id: 5,
    title: "ELM",
    description: "Enterprise Lead Management system for tracking ad conversions.",
    createdBy: "Varun N",
    createdDate: "2024-01-20",
    category: "AD"
  },
  {
    id: 6,
    title: "AAF",
    description: "Automated Acceptance Framework for quality control testing.",
    createdBy: "CT Jayanth",
    createdDate: "2024-02-01",
    category: "QC"
  }
];

const Projects = () => {
  const [projects] = useState(INITIAL_PROJECTS);

  return (
    <div className="projects-section">
      <div className="projects-header">
        <h2>My Projects</h2>
        <button className="btn-create">+ New Project</button>
      </div>
      <div className="projects-grid">
        {projects.map(project => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            createdBy={project.createdBy}
            createdDate={project.createdDate}
            category={project.category}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
