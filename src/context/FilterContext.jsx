import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const FilterContext = createContext();

const initialState = {
  searchTerm: '',
  statusFilter: 'all',
  genreFilter: 'all',
  ratingFilter: 'all',
  sortBy: 'dateAdded',
  sortOrder: 'desc',
  showAdvancedFilters: false
};

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState(initialState);

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialState);
  }, []);

  const toggleAdvancedFilters = useCallback(() => {
    setFilters(prev => ({ ...prev, showAdvancedFilters: !prev.showAdvancedFilters }));
  }, []);

  const applyFilters = useCallback((books) => {
    return books.filter(book => {
      // Search term filter
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        const matchesSearch = 
          book.title.toLowerCase().includes(searchLower) ||
          book.author.toLowerCase().includes(searchLower) ||
          book.genre.toLowerCase().includes(searchLower) ||
          book.isbn.includes(searchLower);
        
        if (!matchesSearch) return false;
      }

      // Status filter
      if (filters.statusFilter !== 'all' && book.status !== filters.statusFilter) {
        return false;
      }

      // Genre filter
      if (filters.genreFilter !== 'all' && book.genre !== filters.genreFilter) {
        return false;
      }

      // Rating filter
      if (filters.ratingFilter !== 'all') {
        const rating = parseFloat(filters.ratingFilter);
        if (book.rating < rating) return false;
      }

      return true;
    });
  }, [filters]);

  const sortBooks = useCallback((books) => {
    return [...books].sort((a, b) => {
      let aValue, bValue;

      switch (filters.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'author':
          aValue = a.author.toLowerCase();
          bValue = b.author.toLowerCase();
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'publishedYear':
          aValue = a.publishedYear;
          bValue = b.publishedYear;
          break;
        case 'pages':
          aValue = a.pages;
          bValue = b.pages;
          break;
        case 'dateAdded':
        default:
          aValue = new Date(a.dateAdded);
          bValue = new Date(b.dateAdded);
          break;
      }

      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [filters.sortBy, filters.sortOrder]);

  const getFilteredAndSortedBooks = useCallback((books) => {
    const filteredBooks = applyFilters(books);
    return sortBooks(filteredBooks);
  }, [applyFilters, sortBooks]);

  const getAvailableGenres = useCallback((books) => {
    const genres = new Set(books.map(book => book.genre));
    return Array.from(genres).sort();
  }, []);

  const getStatusCounts = useCallback((books) => {
    return books.reduce((acc, book) => {
      acc[book.status] = (acc[book.status] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const value = {
    filters,
    updateFilter,
    resetFilters,
    toggleAdvancedFilters,
    applyFilters,
    sortBooks,
    getFilteredAndSortedBooks,
    getAvailableGenres,
    getStatusCounts
  };

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}; 