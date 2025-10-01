import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <div className="page-title">
        <h1>Dashboard</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="project-card">
          <h3 style={{ marginBottom: '16px', color: '#0ea5e9' }}>Recent Projects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Science Project</div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Last updated 2 hours ago</div>
            </div>
            <div style={{ padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Mathematics Research</div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Last updated 1 day ago</div>
            </div>
            <div style={{ padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Physics Lab</div>
              <div style={{ fontSize: '14px', color: '#6c757d' }}>Last updated 3 days ago</div>
            </div>
          </div>
        </div>

        <div className="project-card">
          <h3 style={{ marginBottom: '16px', color: '#0ea5e9' }}>Quick Stats</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Total Projects</span>
              <span style={{ fontWeight: '600', color: '#0ea5e9' }}>6</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Active Collaborations</span>
              <span style={{ fontWeight: '600', color: '#0ea5e9' }}>3</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Completed Topics</span>
              <span style={{ fontWeight: '600', color: '#0ea5e9' }}>24</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Pending Reviews</span>
              <span style={{ fontWeight: '600', color: '#ef4444' }}>5</span>
            </div>
          </div>
        </div>

        <div className="project-card">
          <h3 style={{ marginBottom: '16px', color: '#1976d2' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontSize: '14px', marginBottom: '4px' }}>📝 Completed "Advanced Calculus" topic</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>2 hours ago</div>
            </div>
            <div style={{ padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontSize: '14px', marginBottom: '4px' }}>👥 Joined "Physics Lab" collaboration</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>1 day ago</div>
            </div>
            <div style={{ padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', border: '1px solid #e9ecef' }}>
              <div style={{ fontSize: '14px', marginBottom: '4px' }}>⭐ Earned "Research Scholar" badge</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>3 days ago</div>
            </div>
          </div>
        </div>
      </div>

      <div className="project-card">
        <h3 style={{ marginBottom: '16px', color: '#1976d2' }}>Upcoming Deadlines</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', backgroundColor: '#fff3cd', borderRadius: '6px', border: '1px solid #ffeaa7' }}>
            <div>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Science Project - Final Review</div>
              <div style={{ fontSize: '14px', color: '#856404' }}>Due in 2 days</div>
            </div>
            <span style={{ color: '#856404', fontWeight: '600' }}>High Priority</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', backgroundColor: '#d1ecf1', borderRadius: '6px', border: '1px solid #bee5eb' }}>
            <div>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>Mathematics - Quiz Submission</div>
              <div style={{ fontSize: '14px', color: '#0c5460' }}>Due in 5 days</div>
            </div>
            <span style={{ color: '#0c5460', fontWeight: '600' }}>Medium Priority</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
