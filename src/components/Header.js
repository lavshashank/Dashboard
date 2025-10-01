import React from 'react';
import { useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const getBreadcrumb = () => {
    if (location.pathname === '/' || location.pathname === '/dashboard') {
      return 'Dashboard';
    } else if (location.pathname === '/projects') {
      return 'Projects / All Projects';
    } else if (location.pathname.startsWith('/projects/')) {
      const projectId = location.pathname.split('/')[2];
      return `All Projects / ${projectId.charAt(0).toUpperCase() + projectId.slice(1)}`;
    } else if (location.pathname === '/collaborations') {
      return 'Projects / My Collaborations';
    } else if (location.pathname === '/private-projects') {
      return 'Projects / Private Projects';
    } else if (location.pathname === '/profile') {
      return 'Profile';
    } else if (location.pathname === '/rewards') {
      return 'Rewards';
    } else if (location.pathname === '/trash') {
      return 'Trash';
    }
    return 'Dashboard';
  };

  return (
    <div className="header">
      <div className="breadcrumb">
        {getBreadcrumb()}
      </div>
      
      <div className="header-right">
        <div className="search-bar">
          <span className="search-icon">⊡</span>
          <input type="text" placeholder="Search" />
        </div>
        
        <div className="header-icons">
          <span className="header-icon" title="Keyboard shortcuts">⌘/</span>
          <span className="header-icon" title="Theme toggle">◐</span>
          <span className="header-icon" title="History">◐</span>
          <span className="header-icon" title="Notifications">◐</span>
          <span className="header-icon" title="Layout options">⊞</span>
        </div>
      </div>
    </div>
  );
};

export default Header;
