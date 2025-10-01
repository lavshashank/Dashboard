import React from 'react';

const ProjectCard = ({ project, onOpenProject }) => {
  const handleOpenProject = () => {
    onOpenProject(project.id);
  };

  return (
    <div className="project-card">
      <div className="project-header">
        <h2 className="project-title">{project.title}</h2>
        <span className={`category-tag ${project.category.toLowerCase().replace(' ', '-')}`}>
          {project.category}
        </span>
      </div>
      
      <div className="project-stats">
        <div className="stat-item">
          <span>⊡</span>
          <span>Links: <span className="stat-number">{project.links.toString().padStart(2, '0')}</span></span>
        </div>
        <div className="stat-item">
          <span>⊞</span>
          <span>Topics: <span className="stat-number">{project.topics}</span></span>
        </div>
      </div>
      
      <div className="topics-section">
        <h3>Topics</h3>
        <div className="topics-list">
          {project.topicsList.map((topic, index) => (
            <div key={index} className="topic-item">
              {index + 1}. {topic}
            </div>
          ))}
        </div>
        <div className="more-topics">More Topic Available...</div>
        <button className="open-project-btn" onClick={handleOpenProject}>
          + Open Project
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
