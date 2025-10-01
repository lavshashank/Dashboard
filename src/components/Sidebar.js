import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '⊞', path: '/dashboard' },
    {
      id: 'projects',
      label: 'Projects',
      icon: '⊡',
      path: '/projects',
      submenu: [
        { id: 'all-projects', label: 'All Projects', path: '/projects' },
        { id: 'collaborations', label: 'My Collaborations', path: '/collaborations' },
        { id: 'private-projects', label: 'Private Projects', path: '/private-projects' },
      ]
    },
    { id: 'profile', label: 'Profile', icon: '○', path: '/profile' },
    { id: 'rewards', label: 'Rewards', icon: '◇', path: '/rewards' },
    { id: 'trash', label: 'Trash', icon: '⊟', path: '/trash' },
  ];

  const isActive = (path) => {
    if (path === '/projects') {
      return location.pathname === '/projects' || location.pathname.startsWith('/projects/');
    }
    if (path === '/dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard';
    }
    return location.pathname === path;
  };

  const isSubmenuActive = (submenu) => {
    return submenu.some(item => location.pathname === item.path);
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="company-logo">
          <div className="logo-icon">⊞</div>
          {!isCollapsed && <span>Dashboard</span>}
        </div>
        <button 
          className="collapse-toggle"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? '◐' : '◐'}
        </button>
      </div>
      
      <nav className="nav-menu">
        {navItems.map((item) => (
          <div key={item.id}>
            <Link
              to={item.path}
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              title={isCollapsed ? item.label : ''}
            >
              <span className="icon">{item.icon}</span>
              {!isCollapsed && (
                <>
                  <span className="label">{item.label}</span>
                  {item.submenu && (
                    <span className="expand-icon">
                      {isSubmenuActive(item.submenu) ? '▲' : '▼'}
                    </span>
                  )}
                </>
              )}
            </Link>
            
            {!isCollapsed && item.submenu && isSubmenuActive(item.submenu) && (
              <div className="nav-submenu">
                {item.submenu.map((subItem) => (
                  <Link
                    key={subItem.id}
                    to={subItem.path}
                    className={`nav-item submenu-item ${location.pathname === subItem.path ? 'active' : ''}`}
                  >
                    <span className="submenu-indicator"></span>
                    {subItem.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      
      <div className="user-profile">
        <div className="user-avatar">{user?.avatar || 'DU'}</div>
        {!isCollapsed && (
          <div className="user-info">
            <h4>{user?.name || 'Demo User'}</h4>
            <p>{user?.email || 'demo@example.com'}</p>
            <div className="user-role">{user?.role || 'Research Scholar'}</div>
          </div>
        )}
        {!isCollapsed && (
          <button 
            className="logout-button"
            onClick={logout}
            title="Logout"
          >
            ⊟
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
