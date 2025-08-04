import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useBookContext } from '../context/BookContext';
import { useTheme } from '../context/ThemeContext';
import './ModifyPage.css';

const ModifyPage = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { books, updateBook, deleteBook, genres } = useBookContext();
  const { isDarkMode } = useTheme();
  
  const book = books.find(b => b.id === bookId);
  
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
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || '',
        customGenre: '',
        isbn: book.isbn || '',
        publishedYear: book.publishedYear ? book.publishedYear.toString() : '',
        pages: book.pages ? book.pages.toString() : '',
        rating: book.rating ? book.rating.toString() : '',
        status: book.status || 'to-read',
        notes: book.notes || ''
      });
    }
  }, [book]);

  if (!book) {
    return (
      <div className="modify-page">
        <div className="modify-container">
          <div className="not-found">
            <h1>Book Not Found</h1>
            <p>The book you're looking for doesn't exist.</p>
            <Link to="/dashboard" className="back-btn">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }
    
    if (!formData.genre && !formData.customGenre) {
      newErrors.genre = 'Genre is required';
    }
    
    if (formData.publishedYear && (isNaN(formData.publishedYear) || formData.publishedYear < 1000 || formData.publishedYear > new Date().getFullYear())) {
      newErrors.publishedYear = 'Please enter a valid year';
    }
    
    if (formData.pages && (isNaN(formData.pages) || formData.pages < 1)) {
      newErrors.pages = 'Pages must be a positive number';
    }
    
    if (formData.rating && (isNaN(formData.rating) || formData.rating < 0 || formData.rating > 5)) {
      newErrors.rating = 'Rating must be between 0 and 5';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const finalGenre = formData.customGenre || formData.genre;
      
      const updatedBook = {
        ...book,
        title: formData.title.trim(),
        author: formData.author.trim(),
        genre: finalGenre,
        isbn: formData.isbn.trim(),
        publishedYear: formData.publishedYear ? parseInt(formData.publishedYear) : null,
        pages: formData.pages ? parseInt(formData.pages) : null,
        rating: formData.rating ? parseFloat(formData.rating) : null,
        status: formData.status,
        notes: formData.notes.trim(),
        updatedAt: new Date().toISOString()
      };
      
      updateBook(updatedBook);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error updating book:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsSubmitting(true);
    
    try {
      deleteBook(book.id);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error deleting book:', error);
    } finally {
      setIsSubmitting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className="modify-page">
      <div className="modify-container">
        <div className="modify-header">
          <div className="header-content">
            <h1>Edit Book</h1>
            <p>Update the details for "{book.title}"</p>
          </div>
          <div className="header-actions">
            <Link to="/dashboard" className="cancel-btn">
              Cancel
            </Link>
            <button 
              onClick={() => setShowDeleteConfirm(true)}
              className="delete-btn"
              disabled={isSubmitting}
            >
              Delete Book
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="modify-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={errors.title ? 'error' : ''}
                placeholder="Enter book title"
                disabled={isSubmitting}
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
                onChange={handleChange}
                className={errors.author ? 'error' : ''}
                placeholder="Enter author name"
                disabled={isSubmitting}
              />
              {errors.author && <span className="error-message">{errors.author}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="genre">Genre *</label>
              <select
                id="genre"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                className={errors.genre ? 'error' : ''}
                disabled={isSubmitting}
              >
                <option value="">Select genre</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
                <option value="custom">Custom genre</option>
              </select>
              {errors.genre && <span className="error-message">{errors.genre}</span>}
            </div>
            
            {formData.genre === 'custom' && (
              <div className="form-group">
                <label htmlFor="customGenre">Custom Genre</label>
                <input
                  type="text"
                  id="customGenre"
                  name="customGenre"
                  value={formData.customGenre}
                  onChange={handleChange}
                  placeholder="Enter custom genre"
                  disabled={isSubmitting}
                />
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={isSubmitting}
              >
                <option value="to-read">To Read</option>
                <option value="reading">Reading</option>
                <option value="read">Read</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="isbn">ISBN</label>
              <input
                type="text"
                id="isbn"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                placeholder="Enter ISBN"
                disabled={isSubmitting}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="publishedYear">Published Year</label>
              <input
                type="number"
                id="publishedYear"
                name="publishedYear"
                value={formData.publishedYear}
                onChange={handleChange}
                className={errors.publishedYear ? 'error' : ''}
                placeholder="Enter year"
                min="1000"
                max={new Date().getFullYear()}
                disabled={isSubmitting}
              />
              {errors.publishedYear && <span className="error-message">{errors.publishedYear}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="pages">Pages</label>
              <input
                type="number"
                id="pages"
                name="pages"
                value={formData.pages}
                onChange={handleChange}
                className={errors.pages ? 'error' : ''}
                placeholder="Enter number of pages"
                min="1"
                disabled={isSubmitting}
              />
              {errors.pages && <span className="error-message">{errors.pages}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="rating">Rating (0-5)</label>
              <input
                type="number"
                id="rating"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className={errors.rating ? 'error' : ''}
                placeholder="Enter rating"
                min="0"
                max="5"
                step="0.1"
                disabled={isSubmitting}
              />
              {errors.rating && <span className="error-message">{errors.rating}</span>}
            </div>
          </div>
          
          <div className="form-group full-width">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Enter your notes about this book"
              rows="4"
              disabled={isSubmitting}
            />
          </div>
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="save-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
      
      {showDeleteConfirm && (
        <div className="delete-modal">
          <div className="modal-content">
            <h3>Delete Book</h3>
            <p>Are you sure you want to delete "{book.title}"? This action cannot be undone.</p>
            <div className="modal-actions">
              <button 
                onClick={() => setShowDeleteConfirm(false)}
                className="cancel-btn"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                className="confirm-delete-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Deleting...' : 'Delete Book'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModifyPage; 