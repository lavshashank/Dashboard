import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import Pagination from '../components/Pagination';

const AllProjects = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('list');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  // Sample project data
  const projects = [
    {
      id: 'science',
      title: 'Science',
      category: 'UNDERGRAD',
      links: 5,
      topics: 10,
      topicsList: [
        'Lorem ipsum dolor sit amet consectetur. Urna maecenas ullamcorper mi nulla ut.',
        'Lorem ipsum dolor sit amet consectetur. Euismod amet ultricies pulvinar lorem venenatis tristique malesuada tortor facilisis. Accumsan faucibus nisi id nisl leo sed tempus.'
      ]
    },
    {
      id: 'mathematics',
      title: 'Mathematics',
      category: 'POST GRADUATE',
      links: 8,
      topics: 15,
      topicsList: [
        'Advanced calculus and differential equations',
        'Linear algebra and matrix theory',
        'Probability and statistics applications'
      ]
    },
    {
      id: 'physics',
      title: 'Physics',
      category: 'UNDERGRAD',
      links: 3,
      topics: 7,
      topicsList: [
        'Quantum mechanics fundamentals',
        'Thermodynamics and statistical mechanics'
      ]
    },
    {
      id: 'chemistry',
      title: 'Chemistry',
      category: 'POST GRADUATE',
      links: 12,
      topics: 20,
      topicsList: [
        'Organic chemistry synthesis',
        'Inorganic chemistry principles',
        'Physical chemistry applications'
      ]
    },
    {
      id: 'biology',
      title: 'Biology',
      category: 'UNDERGRAD',
      links: 6,
      topics: 12,
      topicsList: [
        'Cell biology and molecular genetics',
        'Ecology and environmental science'
      ]
    },
    {
      id: 'computer-science',
      title: 'Computer Science',
      category: 'POST GRADUATE',
      links: 15,
      topics: 25,
      topicsList: [
        'Data structures and algorithms',
        'Machine learning and artificial intelligence',
        'Software engineering principles'
      ]
    }
  ];

  const totalPages = Math.ceil(projects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProjects = projects.slice(startIndex, endIndex);

  const handleOpenProject = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="page-title">
        <h1>All Projects</h1>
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
          <ProjectCard
            key={project.id}
            project={project}
            onOpenProject={handleOpenProject}
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={projects.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default AllProjects;
