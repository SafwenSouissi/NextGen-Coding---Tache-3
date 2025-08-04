import React, { useCallback, useMemo } from 'react';
import { useFilter } from '../../context/FilterContext';
import { useBookContext } from '../../context/BookContext';
import './FilterPanel.css';

const FilterPanel = () => {
  const { filters, updateFilter, resetFilters, toggleAdvancedFilters } = useFilter();
  const { books, genres } = useBookContext();

  const availableGenres = useMemo(() => {
    return ['all', ...genres];
  }, [genres]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'read', label: 'Read' },
    { value: 'reading', label: 'Currently Reading' },
    { value: 'to-read', label: 'To Read' }
  ];

  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '4.5', label: '4.5+ Stars' },
    { value: '4.0', label: '4.0+ Stars' },
    { value: '3.5', label: '3.5+ Stars' },
    { value: '3.0', label: '3.0+ Stars' }
  ];

  const sortOptions = [
    { value: 'dateAdded', label: 'Date Added' },
    { value: 'title', label: 'Title' },
    { value: 'author', label: 'Author' },
    { value: 'rating', label: 'Rating' },
    { value: 'publishedYear', label: 'Published Year' },
    { value: 'pages', label: 'Pages' }
  ];

  const handleSearchChange = useCallback((e) => {
    updateFilter('searchTerm', e.target.value);
  }, [updateFilter]);

  const handleStatusChange = useCallback((e) => {
    updateFilter('statusFilter', e.target.value);
  }, [updateFilter]);

  const handleGenreChange = useCallback((e) => {
    updateFilter('genreFilter', e.target.value);
  }, [updateFilter]);

  const handleRatingChange = useCallback((e) => {
    updateFilter('ratingFilter', e.target.value);
  }, [updateFilter]);

  const handleSortByChange = useCallback((e) => {
    updateFilter('sortBy', e.target.value);
  }, [updateFilter]);

  const handleSortOrderChange = useCallback((e) => {
    updateFilter('sortOrder', e.target.value);
  }, [updateFilter]);

  const handleReset = useCallback(() => {
    resetFilters();
  }, [resetFilters]);

  const hasActiveFilters = useMemo(() => {
    return filters.searchTerm || 
           filters.statusFilter !== 'all' || 
           filters.genreFilter !== 'all' || 
           filters.ratingFilter !== 'all';
  }, [filters]);

  const getFilterCount = useCallback(() => {
    let count = 0;
    if (filters.searchTerm) count++;
    if (filters.statusFilter !== 'all') count++;
    if (filters.genreFilter !== 'all') count++;
    if (filters.ratingFilter !== 'all') count++;
    return count;
  }, [filters]);

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3 className="filter-title">🔍 Filters & Search</h3>
        {hasActiveFilters && (
          <span className="filter-count">{getFilterCount()} active</span>
        )}
      </div>

      <div className="filter-section">
        <label htmlFor="search" className="filter-label">Search</label>
        <input
          type="text"
          id="search"
          placeholder="Search by title, author, genre, or ISBN..."
          value={filters.searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>

      <div className="filter-section">
        <label htmlFor="status" className="filter-label">Status</label>
        <select
          id="status"
          value={filters.statusFilter}
          onChange={handleStatusChange}
          className="filter-select"
        >
          {statusOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label htmlFor="genre" className="filter-label">Genre</label>
        <select
          id="genre"
          value={filters.genreFilter}
          onChange={handleGenreChange}
          className="filter-select"
        >
          {availableGenres.map(genre => (
            <option key={genre} value={genre}>
              {genre === 'all' ? 'All Genres' : genre}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label htmlFor="rating" className="filter-label">Minimum Rating</label>
        <select
          id="rating"
          value={filters.ratingFilter}
          onChange={handleRatingChange}
          className="filter-select"
        >
          {ratingOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="advanced-filters">
        <button
          className="advanced-toggle"
          onClick={toggleAdvancedFilters}
        >
          <span className="toggle-icon">
            {filters.showAdvancedFilters ? '▼' : '▶'}
          </span>
          Advanced Options
        </button>

        {filters.showAdvancedFilters && (
          <div className="advanced-content">
            <div className="filter-row">
              <div className="filter-section">
                <label htmlFor="sortBy" className="filter-label">Sort By</label>
                <select
                  id="sortBy"
                  value={filters.sortBy}
                  onChange={handleSortByChange}
                  className="filter-select"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-section">
                <label htmlFor="sortOrder" className="filter-label">Order</label>
                <select
                  id="sortOrder"
                  value={filters.sortOrder}
                  onChange={handleSortOrderChange}
                  className="filter-select"
                >
                  <option value="desc">Descending</option>
                  <option value="asc">Ascending</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {hasActiveFilters && (
        <div className="filter-actions">
          <button
            className="btn btn-secondary reset-btn"
            onClick={handleReset}
          >
            Clear All Filters
          </button>
        </div>
      )}

      <div className="filter-info">
        <p className="info-text">
          Showing {books.length} books in your collection
        </p>
      </div>
    </div>
  );
};

export default FilterPanel; 