import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/Header/Header';
import BookList from '../components/BookList/BookList';
import BookForm from '../components/BookForm/BookForm';
import BookStats from '../components/BookStats/BookStats';
import FilterPanel from '../components/FilterPanel/FilterPanel';
import './DashboardPage.css';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="user-info">
          <img 
            src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} 
            alt="User avatar" 
            className="user-avatar"
          />
          <div className="user-details">
            <h3>Welcome back, {user?.name || 'User'}!</h3>
            <p>Manage your reading journey</p>
          </div>
        </div>
        <div className="header-actions">
          <button 
            onClick={toggleTheme} 
            className="theme-toggle"
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        <div className="sidebar">
          <BookForm />
          <BookStats />
          <FilterPanel />
        </div>
        <div className="content">
          <BookList />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage; 