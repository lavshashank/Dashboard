import React, { useState } from 'react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Barun Sethi',
    email: 'barun@force.com',
    role: 'Research Scholar',
    department: 'Computer Science',
    university: 'University of Technology',
    bio: 'Passionate researcher with expertise in data science and machine learning. Currently pursuing advanced studies in artificial intelligence and its applications.',
    skills: ['Machine Learning', 'Data Science', 'Python', 'Research', 'Statistics'],
    interests: ['Artificial Intelligence', 'Quantum Computing', 'Neural Networks', 'Data Visualization']
  });

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
    console.log('Profile saved:', profileData);
  };

  return (
    <div>
      <div className="page-title">
        <h1>Profile</h1>
        <button
          className="open-project-btn"
          onClick={() => setIsEditing(!isEditing)}
          style={{ marginLeft: 'auto' }}
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '30px' }}>
        {/* Profile Picture and Basic Info */}
        <div className="project-card">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div className="user-avatar" style={{ width: '120px', height: '120px', fontSize: '48px', margin: '0 auto 16px' }}>
              BS
            </div>
            <h2 style={{ marginBottom: '8px' }}>{profileData.name}</h2>
            <p style={{ color: '#6c757d', marginBottom: '16px' }}>{profileData.role}</p>
            <div style={{ padding: '8px 16px', backgroundColor: '#e3f2fd', borderRadius: '20px', display: 'inline-block', color: '#1976d2', fontWeight: '600' }}>
              {profileData.department}
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div>
          <div className="project-card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1976d2' }}>Personal Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#495057' }}>Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '6px', fontSize: '14px' }}
                  />
                ) : (
                  <p style={{ margin: 0, padding: '8px 0', color: '#495057' }}>{profileData.name}</p>
                )}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#495057' }}>Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '6px', fontSize: '14px' }}
                  />
                ) : (
                  <p style={{ margin: 0, padding: '8px 0', color: '#495057' }}>{profileData.email}</p>
                )}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#495057' }}>University</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.university}
                    onChange={(e) => handleInputChange('university', e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '6px', fontSize: '14px' }}
                  />
                ) : (
                  <p style={{ margin: 0, padding: '8px 0', color: '#495057' }}>{profileData.university}</p>
                )}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#495057' }}>Department</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid #e9ecef', borderRadius: '6px', fontSize: '14px' }}
                  />
                ) : (
                  <p style={{ margin: 0, padding: '8px 0', color: '#495057' }}>{profileData.department}</p>
                )}
              </div>
            </div>
          </div>

          <div className="project-card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1976d2' }}>Bio</h3>
            {isEditing ? (
              <textarea
                value={profileData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                rows="4"
                style={{ width: '100%', padding: '12px', border: '1px solid #e9ecef', borderRadius: '6px', fontSize: '14px', resize: 'vertical' }}
              />
            ) : (
              <p style={{ margin: 0, lineHeight: '1.6', color: '#495057' }}>{profileData.bio}</p>
            )}
          </div>

          <div className="project-card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', color: '#1976d2' }}>Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {profileData.skills.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#e3f2fd',
                    color: '#1976d2',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '500',
                    border: '1px solid #bbdefb'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="project-card">
            <h3 style={{ marginBottom: '20px', color: '#1976d2' }}>Research Interests</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {profileData.interests.map((interest, index) => (
                <span
                  key={index}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#f3e5f5',
                    color: '#7b1fa2',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '500',
                    border: '1px solid #e1bee7'
                  }}
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {isEditing && (
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button
                className="open-project-btn"
                onClick={handleSave}
                style={{ marginRight: '12px' }}
              >
                Save Changes
              </button>
              <button
                className="action-btn secondary"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
