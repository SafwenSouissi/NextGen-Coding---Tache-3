import React, { useMemo, useCallback } from 'react';
import { useBookContext } from '../../context/BookContext';
import { useFilter } from '../../context/FilterContext';
import BookCard from '../BookCard/BookCard';
import './BookList.css';

const BookList = () => {
  const { books, bookStats } = useBookContext();
  const { filters, getFilteredAndSortedBooks } = useFilter();

  const filteredBooks = useMemo(() => {
    return getFilteredAndSortedBooks(books);
  }, [books, getFilteredAndSortedBooks]);

  const getStatusIcon = useCallback((status) => {
    switch (status) {
      case 'read':
        return '✅';
      case 'reading':
        return '📖';
      case 'to-read':
        return '📚';
      default:
        return '📖';
    }
  }, []);

  const getStatusText = useCallback((status) => {
    switch (status) {
      case 'read':
        return 'Read';
      case 'reading':
        return 'Reading';
      case 'to-read':
        return 'To Read';
      default:
        return status;
    }
  }, []);

  const renderEmptyState = () => (
    <div className="empty-state">
      <div className="empty-icon">📚</div>
      <h3>No books found</h3>
      <p>
        {filters.searchTerm || filters.statusFilter !== 'all' || filters.genreFilter !== 'all'
          ? 'Try adjusting your filters to see more books.'
          : 'Start by adding your first book to your collection!'}
      </p>
    </div>
  );

  const renderBookGrid = () => (
    <div className="book-grid">
      {filteredBooks.map(book => (
        <BookCard
          key={book.id}
          book={book}
          statusIcon={getStatusIcon(book.status)}
          statusText={getStatusText(book.status)}
        />
      ))}
    </div>
  );

  return (
    <div className="book-list-container">
      <div className="list-header">
        <div className="list-title">
          <h2>Your Books</h2>
          <span className="book-count">
            {filteredBooks.length} of {books.length} books
          </span>
        </div>
        
        {filteredBooks.length > 0 && (
          <div className="list-stats">
            <div className="stat-item">
              <span className="stat-icon">📖</span>
              <span className="stat-value">{bookStats.read}</span>
              <span className="stat-label">Read</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">📚</span>
              <span className="stat-value">{bookStats.reading}</span>
              <span className="stat-label">Reading</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">⭐</span>
              <span className="stat-value">{bookStats.averageRating}</span>
              <span className="stat-label">Avg Rating</span>
            </div>
          </div>
        )}
      </div>

      {filteredBooks.length === 0 ? renderEmptyState() : renderBookGrid()}
    </div>
  );
};

export default BookList; 