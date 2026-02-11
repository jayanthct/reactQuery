import './ProjectCard.css';

interface ProjectCardProps {
    title: string;
    description: string;
    createdBy: string;
    createdDate: string;
    category: string;
    onDelete: () => void;
}

const ProjectCard = ({ title, description, createdBy, createdDate, category, onDelete }: ProjectCardProps) => {
    return (
        <div className="project-card">
            <div className="card-header">
                <h3 className="project-title">{title}</h3>
                <span className={`category-tag tag-${category.toLowerCase()}`}>{category}</span>
            </div>
            <p className="project-description">{description}</p>

            <div className="project-meta">
                <div className="meta-item">
                    <span className="label">Created By</span>
                    <span className="value">{createdBy}</span>
                </div>
                <div className="meta-item">
                    <span className="label">Date</span>
                    <span className="value">{createdDate}</span>
                </div>
            </div>

            <div className="project-actions">
                <button className="btn-open">Open</button>
                <button className="btn-edit" onClick={onDelete}>Delete</button>
            </div>
        </div>
    );
};

export default ProjectCard;
