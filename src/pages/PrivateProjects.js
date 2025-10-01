import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import Pagination from '../components/Pagination';

const PrivateProjects = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('list');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  // Sample private project data
  const privateProjects = [
    {
      id: 'personal-research',
      title: 'Personal Research Notes',
      category: 'PRIVATE',
      links: 3,
      topics: 5,
      topicsList: [
        'Personal study materials',
        'Research ideas and notes',
        'Private observations'
      ],
      privacy: 'Private',
      lastModified: '2 hours ago'
    },
    {
      id: 'draft-project',
      title: 'Draft Project Alpha',
      category: 'PRIVATE',
      links: 1,
      topics: 3,
      topicsList: [
        'Initial concepts',
        'Draft documentation',
        'Experimental ideas'
      ],
      privacy: 'Private',
      lastModified: '1 day ago'
    },
    {
      id: 'personal-notes',
      title: 'Personal Study Notes',
      category: 'PRIVATE',
      links: 8,
      topics: 12,
      topicsList: [
        'Study summaries',
        'Personal insights',
        'Learning progress'
      ],
      privacy: 'Private',
      lastModified: '3 days ago'
    },
    {
      id: 'experimental',
      title: 'Experimental Ideas',
      category: 'PRIVATE',
      links: 2,
      topics: 4,
      topicsList: [
        'Hypothesis testing',
        'Experimental design',
        'Data collection methods'
      ],
      privacy: 'Private',
      lastModified: '1 week ago'
    }
  ];

  const totalPages = Math.ceil(privateProjects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProjects = privateProjects.slice(startIndex, endIndex);

  const handleOpenProject = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="page-title">
        <h1>Private Projects</h1>
        <div className="view-toggles">
          <button
            className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
          <button
            className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid
          </button>
        </div>
      </div>

      <div className="projects-grid">
        {currentProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <h2 className="project-title">{project.title}</h2>
              <span className="category-tag" style={{ backgroundColor: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb' }}>
                {project.category}
              </span>
            </div>
            
            <div style={{ marginBottom: '16px', padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px', color: '#495057' }}>
                🔒 {project.privacy} • Last modified: {project.lastModified}
              </div>
            </div>
            
            <div className="project-stats">
              <div className="stat-item">
                <span>🔗</span>
                <span>Links: <span className="stat-number">{project.links.toString().padStart(2, '0')}</span></span>
              </div>
              <div className="stat-item">
                <span>📋</span>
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
              <button className="open-project-btn" onClick={() => handleOpenProject(project.id)}>
                + Open Project
              </button>
            </div>
          </div>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={privateProjects.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default PrivateProjects;
