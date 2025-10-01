import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import TopicCard from '../components/TopicCard';

const ProjectDetail = () => {
  const { id } = useParams();
  const [expandedTopics, setExpandedTopics] = useState(new Set(['topic1']));

  // Sample project data based on the project ID
  const getProjectData = (projectId) => {
    const projects = {
      science: {
        title: 'Science',
        category: 'POST GRADUATE',
        links: 5,
        topics: 10,
        introduction: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.`,
        topicsList: [
          {
            id: 'topic1',
            title: 'Topic 1',
            subtopics: [
              'Object-based discrete moderator',
              'Focused mission-critical benchmark',
              'Compatible local installation'
            ]
          },
          {
            id: 'topic2',
            title: 'Case Study - RCA: Uber Drops',
            subtopics: [
              'Root cause analysis methodology',
              'Data collection and analysis',
              'Implementation of solutions'
            ]
          },
          {
            id: 'topic3',
            title: 'Advanced Research Methods',
            subtopics: [
              'Quantitative research techniques',
              'Qualitative research approaches',
              'Mixed methods research design'
            ]
          },
          {
            id: 'topic4',
            title: 'Statistical Analysis',
            subtopics: [
              'Descriptive statistics',
              'Inferential statistics',
              'Regression analysis'
            ]
          },
          {
            id: 'topic5',
            title: 'Data Visualization',
            subtopics: [
              'Chart types and selection',
              'Interactive dashboards',
              'Data storytelling techniques'
            ]
          }
        ]
      },
      mathematics: {
        title: 'Mathematics',
        category: 'POST GRADUATE',
        links: 8,
        topics: 15,
        introduction: `Advanced mathematical concepts and their applications in various fields. This project covers advanced calculus, linear algebra, and statistical methods.

The curriculum includes both theoretical foundations and practical applications, ensuring students develop both mathematical intuition and computational skills.`,
        topicsList: [
          {
            id: 'topic1',
            title: 'Advanced Calculus',
            subtopics: [
              'Multivariable calculus',
              'Vector calculus',
              'Differential equations'
            ]
          },
          {
            id: 'topic2',
            title: 'Linear Algebra',
            subtopics: [
              'Matrix theory',
              'Eigenvalues and eigenvectors',
              'Linear transformations'
            ]
          }
        ]
      }
    };

    return projects[projectId] || projects.science;
  };

  const project = getProjectData(id);

  const toggleTopic = (topicId) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topicId)) {
      newExpanded.delete(topicId);
    } else {
      newExpanded.add(topicId);
    }
    setExpandedTopics(newExpanded);
  };

  return (
    <div className="project-detail">
      <div className="project-detail-header">
        <h1 className="project-detail-title">{project.title}</h1>
        <span className={`category-tag ${project.category.toLowerCase().replace(' ', '-')}`}>
          {project.category}
        </span>
      </div>
      
      <div className="project-detail-stats">
        <div className="stat-item">
          <span>⊡</span>
          <span>Links: <span className="stat-number">{project.links.toString().padStart(2, '0')}</span></span>
        </div>
        <div className="stat-item">
          <span>⊞</span>
          <span>Topics: <span className="stat-number">{project.topics}</span></span>
        </div>
      </div>

      <div className="introduction-section">
        <h2>Introduction</h2>
        {project.introduction.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="topics-section">
        <h2>Topics</h2>
        {project.topicsList.map((topic, index) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            topicNumber={index + 1}
            isExpanded={expandedTopics.has(topic.id)}
            onToggle={() => toggleTopic(topic.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectDetail;
