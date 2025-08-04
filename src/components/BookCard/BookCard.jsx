import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookContext } from '../../context/BookContext';
import './BookCard.css';

const BookCard = ({ book, statusIcon, statusText }) => {
  const { deleteBook, selectedBook } = useBookContext();
  const navigate = useNavigate();

  const handleEdit = useCallback(() => {
    navigate(`/modify/${book.id}`);
  }, [navigate, book.id]);

  const handleDelete = useCallback(() => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
      deleteBook(book.id);
    }
  }, [deleteBook, book]);

  const isSelected = selectedBook?.id === book.id;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderRating = (rating) => {
    if (!rating) return null;
    
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star">⭐</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star">⭐</span>);
    }
    
    return (
      <div className="rating">
        {stars}
        <span className="rating-value">({rating})</span>
      </div>
    );
  };

  return (
    <div className={`book-card ${isSelected ? 'selected' : ''}`}>
      <div className="card-header">
        <div className="book-status">
          <span className="status-icon">{statusIcon}</span>
          <span className="status-text">{statusText}</span>
        </div>
        
        <div className="card-actions">
          <button
            className="action-btn edit-btn"
            onClick={handleEdit}
            title="Edit book"
          >
            ✏️
          </button>
          <button
            className="action-btn delete-btn"
            onClick={handleDelete}
            title="Delete book"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="card-content">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        
        <div className="book-meta">
          <span className="genre-tag">{book.genre}</span>
          {book.publishedYear && (
            <span className="year-tag">{book.publishedYear}</span>
          )}
        </div>

        {book.pages && (
          <div className="book-details">
            <span className="detail-item">
              <span className="detail-icon">📄</span>
              {book.pages} pages
            </span>
          </div>
        )}

        {book.rating && renderRating(book.rating)}

        {book.isbn && (
          <div className="book-isbn">
            <span className="isbn-label">ISBN:</span>
            <span className="isbn-value">{book.isbn}</span>
          </div>
        )}

        {book.notes && (
          <div className="book-notes">
            <p className="notes-text">{book.notes}</p>
          </div>
        )}

        <div className="book-date">
          <span className="date-label">Added:</span>
          <span className="date-value">{formatDate(book.dateAdded)}</span>
        </div>
      </div>
    </div>
  );
};

export default BookCard; 