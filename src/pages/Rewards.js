import React, { useState } from 'react';

const Rewards = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const badges = [
    {
      id: 1,
      name: 'Research Scholar',
      description: 'Completed 10 research projects',
      icon: '◇',
      category: 'achievement',
      earned: true,
      earnedDate: '2024-01-15',
      points: 100
    },
    {
      id: 2,
      name: 'Collaboration Master',
      description: 'Successfully collaborated on 5 projects',
      icon: '⊞',
      category: 'collaboration',
      earned: true,
      earnedDate: '2024-02-03',
      points: 75
    },
    {
      id: 3,
      name: 'Topic Explorer',
      description: 'Completed 50 topics across all projects',
      icon: '⊡',
      category: 'learning',
      earned: true,
      earnedDate: '2024-02-20',
      points: 150
    },
    {
      id: 4,
      name: 'Quiz Champion',
      description: 'Achieved 90%+ average on all quizzes',
      icon: '◐',
      category: 'achievement',
      earned: false,
      points: 200
    },
    {
      id: 5,
      name: 'Early Bird',
      description: 'Submitted 10 assignments before deadline',
      icon: '○',
      category: 'productivity',
      earned: false,
      points: 50
    },
    {
      id: 6,
      name: 'Mentor',
      description: 'Helped 3 other students with their projects',
      icon: '⊟',
      category: 'collaboration',
      earned: false,
      points: 125
    }
  ];

  const categories = [
    { id: 'all', name: 'All Badges', count: badges.length },
    { id: 'achievement', name: 'Achievements', count: badges.filter(b => b.category === 'achievement').length },
    { id: 'collaboration', name: 'Collaboration', count: badges.filter(b => b.category === 'collaboration').length },
    { id: 'learning', name: 'Learning', count: badges.filter(b => b.category === 'learning').length },
    { id: 'productivity', name: 'Productivity', count: badges.filter(b => b.category === 'productivity').length }
  ];

  const filteredBadges = selectedCategory === 'all' 
    ? badges 
    : badges.filter(badge => badge.category === selectedCategory);

  const earnedBadges = badges.filter(badge => badge.earned);
  const totalPoints = earnedBadges.reduce((sum, badge) => sum + badge.points, 0);

  return (
    <div>
      <div className="page-title">
        <h1>Rewards</h1>
      </div>

      {/* Stats Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="project-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏆</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#1976d2', marginBottom: '4px' }}>
            {earnedBadges.length}
          </div>
          <div style={{ color: '#6c757d' }}>Badges Earned</div>
        </div>
        <div className="project-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>⭐</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#1976d2', marginBottom: '4px' }}>
            {totalPoints}
          </div>
          <div style={{ color: '#6c757d' }}>Total Points</div>
        </div>
        <div className="project-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📈</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#1976d2', marginBottom: '4px' }}>
            {Math.round((earnedBadges.length / badges.length) * 100)}%
          </div>
          <div style={{ color: '#6c757d' }}>Completion Rate</div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="project-card" style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '16px', color: '#1976d2' }}>Filter by Category</h3>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`view-toggle ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Badges Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {filteredBadges.map((badge) => (
          <div
            key={badge.id}
            className="project-card"
            style={{
              opacity: badge.earned ? 1 : 0.6,
              border: badge.earned ? '2px solid #28a745' : '1px solid #e9ecef',
              position: 'relative'
            }}
          >
            {badge.earned && (
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                backgroundColor: '#28a745',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                EARNED
              </div>
            )}
            
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>{badge.icon}</div>
              <h3 style={{ marginBottom: '8px', color: '#212529' }}>{badge.name}</h3>
              <p style={{ color: '#6c757d', marginBottom: '12px' }}>{badge.description}</p>
              <div style={{
                display: 'inline-block',
                padding: '6px 12px',
                backgroundColor: badge.earned ? '#d4edda' : '#f8d7da',
                color: badge.earned ? '#155724' : '#721c24',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600',
                border: `1px solid ${badge.earned ? '#c3e6cb' : '#f5c6cb'}`
              }}>
                {badge.points} points
              </div>
            </div>

            {badge.earned && (
              <div style={{
                padding: '12px',
                backgroundColor: '#f8f9fa',
                borderRadius: '6px',
                border: '1px solid #e9ecef',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>
                  Earned on {new Date(badge.earnedDate).toLocaleDateString()}
                </div>
              </div>
            )}

            {!badge.earned && (
              <div style={{
                padding: '12px',
                backgroundColor: '#fff3cd',
                borderRadius: '6px',
                border: '1px solid #ffeaa7',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '14px', color: '#856404' }}>
                  Keep working to earn this badge!
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="project-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px', color: '#1976d2' }}>Recent Achievements</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {earnedBadges.slice(0, 3).map((badge) => (
            <div key={badge.id} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px',
              backgroundColor: '#f8f9fa',
              borderRadius: '6px',
              border: '1px solid #e9ecef'
            }}>
              <span style={{ fontSize: '24px', marginRight: '12px' }}>{badge.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{badge.name}</div>
                <div style={{ fontSize: '14px', color: '#6c757d' }}>
                  Earned on {new Date(badge.earnedDate).toLocaleDateString()}
                </div>
              </div>
              <div style={{
                padding: '4px 8px',
                backgroundColor: '#d4edda',
                color: '#155724',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                +{badge.points} pts
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rewards;
