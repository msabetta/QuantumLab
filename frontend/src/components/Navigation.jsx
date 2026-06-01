import React from 'react';
import '../styles/Navigation.css';

const Navigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'bloch', label: 'Bloch Sphere', icon: '🌐' },
    { id: 'algorithms', label: 'Algorithms', icon: '⚡' },
    { id: 'gates', label: 'Gates', icon: '🔧' },
    { id: 'docs', label: 'Documentation', icon: '📚' },
  ];

  return (
    <nav className="navigation">
      <ul className="nav-list">
        {tabs.map((tab) => (
          <li key={tab.id}>
            <button
              className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-label">{tab.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;