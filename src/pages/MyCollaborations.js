import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import Pagination from '../components/Pagination';

const MyCollaborations = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('list');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  // Sample collaboration data
  const collaborations = [
    {
      id: 'physics-lab',
      title: 'Physics Lab Research',
      category: 'POST GRADUATE',
      links: 7,
      topics: 12,
      topicsList: [
        'Quantum mechanics experiments',
        'Thermodynamics analysis',
        'Statistical mechanics applications'
      ],
      collaborators: ['Dr. Sarah Johnson', 'Mike Chen', 'Alex Rodriguez'],
      role: 'Lead Researcher'
    },
    {
      id: 'ai-research',
      title: 'AI Research Project',
      category: 'POST GRADUATE',
      links: 15,
      topics: 20,
      topicsList: [
        'Machine learning algorithms',
        'Neural network optimization',
        'Deep learning applications'
      ],
      collaborators: ['Prof. David Kim', 'Lisa Wang', 'Tom Wilson'],
      role: 'Data Scientist'
    },
    {
      id: 'bio-study',
      title: 'Biology Study Group',
      category: 'UNDERGRAD',
      links: 4,
      topics: 8,
      topicsList: [
        'Cell biology fundamentals',
        'Genetics and heredity',
        'Ecology principles'
      ],
      collaborators: ['Dr. Maria Garcia', 'Emma Thompson', 'James Lee'],
      role: 'Research Assistant'
    },
    {
      id: 'math-collab',
      title: 'Mathematics Collaboration',
      category: 'POST GRADUATE',
      links: 10,
      topics: 15,
      topicsList: [
        'Advanced calculus',
        'Linear algebra applications',
        'Statistical analysis'
      ],
      collaborators: ['Dr. Robert Brown', 'Anna Smith', 'Carlos Mendez'],
      role: 'Co-author'
    }
  ];

  const totalPages = Math.ceil(collaborations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCollaborations = collaborations.slice(startIndex, endIndex);

  const handleOpenProject = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="page-title">
        <h1>My Collaborations</h1>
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
        {currentCollaborations.map((collaboration) => (
          <div key={collaboration.id} className="project-card">
            <div className="project-header">
              <h2 className="project-title">{collaboration.title}</h2>
              <span className={`category-tag ${collaboration.category.toLowerCase().replace(' ', '-')}`}>
                {collaboration.category}
              </span>
            </div>
            
            <div style={{ marginBottom: '16px', padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#495057' }}>Your Role: {collaboration.role}</div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>
                <strong>Collaborators:</strong> {collaboration.collaborators.join(', ')}
              </div>
            </div>
            
            <div className="project-stats">
              <div className="stat-item">
                <span>🔗</span>
                <span>Links: <span className="stat-number">{collaboration.links.toString().padStart(2, '0')}</span></span>
              </div>
              <div className="stat-item">
                <span>📋</span>
                <span>Topics: <span className="stat-number">{collaboration.topics}</span></span>
              </div>
            </div>
            
            <div className="topics-section">
              <h3>Topics</h3>
              <div className="topics-list">
                {collaboration.topicsList.map((topic, index) => (
                  <div key={index} className="topic-item">
                    {index + 1}. {topic}
                  </div>
                ))}
              </div>
              <div className="more-topics">More Topic Available...</div>
              <button className="open-project-btn" onClick={() => handleOpenProject(collaboration.id)}>
                + Open Project
              </button>
            </div>
          </div>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={collaborations.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default MyCollaborations;
