import React, { useMemo } from 'react';
import { useBookContext } from '../../context/BookContext';
import './BookStats.css';

const BookStats = () => {
  const { bookStats, books } = useBookContext();

  const genreStats = useMemo(() => {
    const genreCount = books.reduce((acc, book) => {
      acc[book.genre] = (acc[book.genre] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(genreCount)
      .map(([genre, count]) => ({ genre, count }))
      .sort((a, b) => b.count - a.count);
  }, [books]);

  const readingProgress = useMemo(() => {
    if (bookStats.total === 0) return 0;
    return Math.round((bookStats.read / bookStats.total) * 100);
  }, [bookStats]);

  const averagePagesPerBook = useMemo(() => {
    if (bookStats.total === 0) return 0;
    return Math.round(bookStats.totalPages / bookStats.total);
  }, [bookStats]);

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'var(--success-color)';
    if (percentage >= 60) return 'var(--warning-color)';
    return 'var(--error-color)';
  };

  const renderProgressBar = (percentage, color) => (
    <div className="progress-container">
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ 
            width: `${percentage}%`,
            backgroundColor: color
          }}
        />
      </div>
      <span className="progress-text">{percentage}%</span>
    </div>
  );

  const renderGenreChart = () => (
    <div className="genre-chart">
      {genreStats.slice(0, 5).map(({ genre, count }, index) => {
        const percentage = Math.round((count / bookStats.total) * 100);
        return (
          <div key={genre} className="genre-item">
            <div className="genre-info">
              <span className="genre-name">{genre}</span>
              <span className="genre-count">{count}</span>
            </div>
            <div className="genre-bar">
              <div 
                className="genre-fill"
                style={{ 
                  width: `${percentage}%`,
                  backgroundColor: `hsl(${index * 60}, 70%, 60%)`
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="stats-container">
      <h2 className="stats-title">📊 Reading Statistics</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-icon">📚</span>
            <span className="stat-label">Total Books</span>
          </div>
          <div className="stat-value">{bookStats.total}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-icon">✅</span>
            <span className="stat-label">Books Read</span>
          </div>
          <div className="stat-value">{bookStats.read}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-icon">📖</span>
            <span className="stat-label">Currently Reading</span>
          </div>
          <div className="stat-value">{bookStats.reading}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-icon">📋</span>
            <span className="stat-label">To Read</span>
          </div>
          <div className="stat-value">{bookStats.toRead}</div>
        </div>
      </div>

      <div className="progress-section">
        <h3 className="section-title">Reading Progress</h3>
        {renderProgressBar(readingProgress, getProgressColor(readingProgress))}
      </div>

      <div className="metrics-section">
        <div className="metric-item">
          <span className="metric-label">Average Rating</span>
          <span className="metric-value">⭐ {bookStats.averageRating}</span>
        </div>
        
        <div className="metric-item">
          <span className="metric-label">Total Pages</span>
          <span className="metric-value">📄 {bookStats.totalPages.toLocaleString()}</span>
        </div>
        
        <div className="metric-item">
          <span className="metric-label">Avg Pages/Book</span>
          <span className="metric-value">📖 {averagePagesPerBook}</span>
        </div>
      </div>

      {genreStats.length > 0 && (
        <div className="genre-section">
          <h3 className="section-title">Top Genres</h3>
          {renderGenreChart()}
        </div>
      )}

      <div className="insights-section">
        <h3 className="section-title">💡 Insights</h3>
        <div className="insights-list">
          {bookStats.read > 0 && (
            <div className="insight-item">
              <span className="insight-icon">🎯</span>
              <span className="insight-text">
                You've completed {readingProgress}% of your reading goals
              </span>
            </div>
          )}
          
          {bookStats.averageRating > 0 && (
            <div className="insight-item">
              <span className="insight-icon">⭐</span>
              <span className="insight-text">
                Your average rating is {bookStats.averageRating} stars
              </span>
            </div>
          )}
          
          {averagePagesPerBook > 0 && (
            <div className="insight-item">
              <span className="insight-icon">📊</span>
              <span className="insight-text">
                Average book length: {averagePagesPerBook} pages
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookStats; 