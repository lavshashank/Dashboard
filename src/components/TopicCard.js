import React from 'react';

const TopicCard = ({ topic, topicNumber, isExpanded, onToggle }) => {
  return (
    <div className="topic-card">
      <div className="topic-header" onClick={onToggle}>
        <div className="topic-title">
          {topicNumber.toString().padStart(2, '0')} {topic.title}
        </div>
        <div className="topic-toggle">
          {isExpanded ? 'Hide Subtopics' : 'Show Subtopics'}
          <span>{isExpanded ? '▲' : '▼'}</span>
        </div>
      </div>
      
      {isExpanded && (
        <div className="subtopics-section">
          <h3 className="subtopics-title">Subtopics</h3>
          <ul className="subtopics-list">
            {topic.subtopics.map((subtopic, index) => (
              <li key={index} className="subtopic-item">
                {subtopic}
              </li>
            ))}
          </ul>
          
          <div className="subtopic-actions">
            <button className="action-btn secondary">
              View My Quiz Scores
            </button>
            {topic.subtopics.map((subtopic, index) => (
              <button key={index} className="action-btn primary">
                {index === 0 ? 'Review Subtopic' : 'View Subtopic'}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TopicCard;
