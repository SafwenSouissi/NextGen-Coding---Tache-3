import React, { createContext, useContext, useReducer, useCallback, useMemo } from 'react';

const BookContext = createContext();

const initialState = {
  books: [
    {
      id: '1',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      genre: 'Classic',
      isbn: '978-0743273565',
      publishedYear: 1925,
      pages: 180,
      rating: 4.5,
      status: 'read',
      dateAdded: '2024-01-15',
      notes: 'A masterpiece of American literature'
    },
    {
      id: '2',
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      genre: 'Classic',
      isbn: '978-0446310789',
      publishedYear: 1960,
      pages: 281,
      rating: 4.8,
      status: 'read',
      dateAdded: '2024-02-20',
      notes: 'Powerful story about justice and racism'
    },
    {
      id: '3',
      title: '1984',
      author: 'George Orwell',
      genre: 'Dystopian',
      isbn: '978-0451524935',
      publishedYear: 1949,
      pages: 328,
      rating: 4.6,
      status: 'reading',
      dateAdded: '2024-03-10',
      notes: 'Currently reading - fascinating dystopian world'
    },
    {
      id: '4',
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      genre: 'Fantasy',
      isbn: '978-0547928241',
      publishedYear: 1937,
      pages: 366,
      rating: 4.7,
      status: 'to-read',
      dateAdded: '2024-03-25',
      notes: 'Looking forward to this classic fantasy'
    },
    {
      id: '5',
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      genre: 'Romance',
      isbn: '978-0141439518',
      publishedYear: 1813,
      pages: 432,
      rating: 4.4,
      status: 'read',
      dateAdded: '2024-01-30',
      notes: 'Timeless romance with witty social commentary'
    }
  ],
  selectedBook: null,
  isLoading: false,
  error: null
};

const bookReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_BOOK':
      return {
        ...state,
        books: [...state.books, { ...action.payload, id: Date.now().toString() }],
        error: null
      };
    
    case 'UPDATE_BOOK':
      return {
        ...state,
        books: state.books.map(book => 
          book.id === action.payload.id ? { ...book, ...action.payload } : book
        ),
        error: null
      };
    
    case 'DELETE_BOOK':
      return {
        ...state,
        books: state.books.filter(book => book.id !== action.payload),
        selectedBook: state.selectedBook?.id === action.payload ? null : state.selectedBook,
        error: null
      };
    
    case 'SELECT_BOOK':
      return {
        ...state,
        selectedBook: action.payload
      };
    
    case 'CLEAR_SELECTION':
      return {
        ...state,
        selectedBook: null
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
};

export const BookProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookReducer, initialState);

  const addBook = useCallback((bookData) => {
    dispatch({ type: 'ADD_BOOK', payload: bookData });
  }, []);

  const updateBook = useCallback((bookData) => {
    dispatch({ type: 'UPDATE_BOOK', payload: bookData });
  }, []);

  const deleteBook = useCallback((bookId) => {
    dispatch({ type: 'DELETE_BOOK', payload: bookId });
  }, []);

  const selectBook = useCallback((book) => {
    dispatch({ type: 'SELECT_BOOK', payload: book });
  }, []);

  const clearSelection = useCallback(() => {
    dispatch({ type: 'CLEAR_SELECTION' });
  }, []);

  const setLoading = useCallback((loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  // Memoized computed values
  const bookStats = useMemo(() => {
    const total = state.books.length;
    const read = state.books.filter(book => book.status === 'read').length;
    const reading = state.books.filter(book => book.status === 'reading').length;
    const toRead = state.books.filter(book => book.status === 'to-read').length;
    const averageRating = state.books.length > 0 
      ? (state.books.reduce((sum, book) => sum + book.rating, 0) / state.books.length).toFixed(1)
      : 0;
    const totalPages = state.books.reduce((sum, book) => sum + book.pages, 0);

    return {
      total,
      read,
      reading,
      toRead,
      averageRating: parseFloat(averageRating),
      totalPages
    };
  }, [state.books]);

  const genres = useMemo(() => {
    const genreSet = new Set(state.books.map(book => book.genre));
    return Array.from(genreSet).sort();
  }, [state.books]);

  const value = {
    ...state,
    addBook,
    updateBook,
    deleteBook,
    selectBook,
    clearSelection,
    setLoading,
    setError,
    clearError,
    bookStats,
    genres
  };

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
};

export const useBookContext = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBookContext must be used within a BookProvider');
  }
  return context;
}; 