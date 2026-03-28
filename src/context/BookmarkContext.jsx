import { createContext, useContext, useState, useEffect } from 'react';

const BookmarkContext = createContext(null);

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
};

export const BookmarkProvider = ({ children }) => {
  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mycourses-bookmarks');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          // fallback
        }
      }
      // Initialize with IDs from courseData that had isBookmarked: true
      return [1, 3, 6];
    }
    return [1, 3, 6];
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mycourses-bookmarks', JSON.stringify(bookmarkedIds));
    }
  }, [bookmarkedIds]);

  const toggleBookmark = (id) => {
    setBookmarkedIds((prev) => 
      prev.includes(id) 
        ? prev.filter(bId => bId !== id) 
        : [...prev, id]
    );
  };

  const isBookmarked = (id) => bookmarkedIds.includes(id);

  return (
    <BookmarkContext.Provider value={{ bookmarkedIds, toggleBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
};
