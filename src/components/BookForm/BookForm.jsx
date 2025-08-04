import React, { useState, useEffect, useCallback } from 'react';
import { useBookContext } from '../../context/BookContext';
import './BookForm.css';

function getUniqueId() {
  if (window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return Date.now().toString() + Math.random().toString(36).slice(2);
}

const BookForm = () => {
  const { selectedBook, addBook, updateBook, clearSelection, genres } = useBookContext();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    customGenre: '',
    isbn: '',
    publishedYear: '',
    pages: '',
    rating: '',
    status: 'to-read',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCustomGenre, setShowCustomGenre] = useState(false);

  // Merge hardcoded genres and genres from context
  const allGenres = Array.from(new Set([
    ...genres,
    'Classic', 'Fantasy', 'Science Fiction', 'Romance', 'Mystery', 'Thriller', 'Dystopian', 'Biography', 'History', 'Self-Help', 'Other'
  ])).sort();

  useEffect(() => {
    if (selectedBook) {
      setFormData({
        title: selectedBook.title || '',
        author: selectedBook.author || '',
        genre: selectedBook.genre || '',
        customGenre: '',
        isbn: selectedBook.isbn || '',
        publishedYear: selectedBook.publishedYear || '',
        pages: selectedBook.pages || '',
        rating: selectedBook.rating || '',
        status: selectedBook.status || 'to-read',
        notes: selectedBook.notes || ''
      });
      setShowCustomGenre(false);
      setErrors({});
    } else {
      setFormData({
        title: '',
        author: '',
        genre: '',
        customGenre: '',
        isbn: '',
        publishedYear: '',
        pages: '',
        rating: '',
        status: 'to-read',
        notes: ''
      });
      setShowCustomGenre(false);
      setErrors({});
    }
  }, [selectedBook]);

  const validateForm = useCallback(() => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (!formData.genre && !formData.customGenre.trim()) newErrors.genre = 'Genre is required';
    if (formData.publishedYear && (formData.publishedYear < 1000 || formData.publishedYear > new Date().getFullYear())) newErrors.publishedYear = 'Published year must be between 1000 and current year';
    if (formData.pages && (formData.pages < 1 || formData.pages > 10000)) newErrors.pages = 'Pages must be between 1 and 10000';
    if (formData.rating && (formData.rating < 0 || formData.rating > 5)) newErrors.rating = 'Rating must be between 0 and 5';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (name === 'genre') setShowCustomGenre(value === '__custom');
  }, [errors]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const genreValue = showCustomGenre ? formData.customGenre.trim() : formData.genre;
      const bookData = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        genre: genreValue,
        isbn: formData.isbn.trim() || undefined,
        publishedYear: formData.publishedYear ? parseInt(formData.publishedYear) : undefined,
        pages: formData.pages ? parseInt(formData.pages) : undefined,
        rating: formData.rating ? parseFloat(formData.rating) : undefined,
        status: formData.status,
        notes: formData.notes.trim() || undefined,
        dateAdded: selectedBook ? selectedBook.dateAdded : new Date().toISOString().split('T')[0],
      };
      if (selectedBook) {
        updateBook({ ...bookData, id: selectedBook.id });
      } else {
        addBook({ ...bookData, id: getUniqueId() });
      }
      setFormData({
        title: '',
        author: '',
        genre: '',
        customGenre: '',
        isbn: '',
        publishedYear: '',
        pages: '',
        rating: '',
        status: 'to-read',
        notes: ''
      });
      setShowCustomGenre(false);
      clearSelection();
    } catch (error) {
      console.error('Error saving book:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, selectedBook, validateForm, addBook, updateBook, clearSelection, showCustomGenre]);

  const handleCancel = useCallback(() => {
    clearSelection();
    setFormData({
      title: '',
      author: '',
      genre: '',
      customGenre: '',
      isbn: '',
      publishedYear: '',
      pages: '',
      rating: '',
      status: 'to-read',
      notes: ''
    });
    setShowCustomGenre(false);
    setErrors({});
  }, [clearSelection]);

  return (
    <div className="book-form-container">
      <h2 className="form-title">
        {selectedBook ? 'Edit Book' : 'Add New Book'}
      </h2>
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={errors.title ? 'error' : ''}
              placeholder="Enter book title"
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              className={errors.author ? 'error' : ''}
              placeholder="Enter author name"
            />
            {errors.author && <span className="error-message">{errors.author}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="genre">Genre *</label>
            <select
              id="genre"
              name="genre"
              value={showCustomGenre ? '__custom' : formData.genre}
              onChange={handleInputChange}
              className={errors.genre ? 'error' : ''}
            >
              <option value="">Select genre</option>
              {allGenres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
              <option value="__custom">Other (type your own)</option>
            </select>
            {showCustomGenre && (
              <input
                type="text"
                name="customGenre"
                value={formData.customGenre}
                onChange={handleInputChange}
                className={errors.genre ? 'error' : ''}
                placeholder="Enter custom genre"
                style={{ marginTop: '0.5rem' }}
              />
            )}
            {errors.genre && <span className="error-message">{errors.genre}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="to-read">To Read</option>
              <option value="reading">Currently Reading</option>
              <option value="read">Read</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="isbn">ISBN</label>
            <input
              type="text"
              id="isbn"
              name="isbn"
              value={formData.isbn}
              onChange={handleInputChange}
              placeholder="Enter ISBN"
            />
          </div>
          <div className="form-group">
            <label htmlFor="publishedYear">Published Year</label>
            <input
              type="number"
              id="publishedYear"
              name="publishedYear"
              value={formData.publishedYear}
              onChange={handleInputChange}
              className={errors.publishedYear ? 'error' : ''}
              placeholder="YYYY"
              min="1000"
              max={new Date().getFullYear()}
            />
            {errors.publishedYear && <span className="error-message">{errors.publishedYear}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="pages">Pages</label>
            <input
              type="number"
              id="pages"
              name="pages"
              value={formData.pages}
              onChange={handleInputChange}
              className={errors.pages ? 'error' : ''}
              placeholder="Number of pages"
              min="1"
              max="10000"
            />
            {errors.pages && <span className="error-message">{errors.pages}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="rating">Rating</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              className={errors.rating ? 'error' : ''}
              placeholder="0-5"
              min="0"
              max="5"
              step="0.1"
            />
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="Add your thoughts about this book..."
            rows="3"
          />
        </div>
        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : (selectedBook ? 'Update Book' : 'Add Book')}
          </button>
          {selectedBook && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BookForm; 