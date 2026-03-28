import { useState, useEffect, useRef } from 'react';
import { Search, Bell, Sun, Moon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { searchCourses } from '../data/courseData';
import UserAvatar from './UserAvatar';
import { motion, AnimatePresence } from 'framer-motion';

const TopBar = () => {
   const { theme, setTheme, isDark } = useTheme();
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(/** @type {any[]} */ ([]));
  const [showResults, setShowResults] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const searchRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const profileRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const navigate = useNavigate();

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const results = searchCourses(searchQuery);
      setSearchResults(results.slice(0, 5));
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  }, [searchQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    /** @param {MouseEvent} e */
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(/** @type {Node} */ (e.target))) {
        setShowResults(false);
      }
      if (profileRef.current && !profileRef.current.contains(/** @type {Node} */ (e.target))) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const cycleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const ThemeIcon = isDark ? Sun : Moon;

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <img src="/coursify-logo.svg" alt="myCourses Logo" className="w-8 h-8 md:w-10 md:h-10 transform hover:scale-105 transition-transform" />
        <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-brand-black dark:text-white hidden min-[400px]:block">
          myCourses
        </h1>
      </div>

      <div className="flex items-center gap-3 md:gap-6 order-2 sm:order-3 shrink-0">
        {/* Theme Toggle */}
        <button
          onClick={cycleTheme}
          title={`Theme: ${theme}`}
          className="p-2 text-gray-500 dark:text-gray-400 hover:text-brand-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
        >
          <ThemeIcon size={20} />
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-brand-black dark:hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-orange rounded-full border-2 border-brand-surface dark:border-gray-950"></span>
        </button>

        {/* Auth Button/Profile */}
        <div className="flex items-center ml-1 sm:ml-2 border-l border-gray-200 dark:border-gray-700 pl-3 md:pl-6">
          {user ? (
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <UserAvatar 
                  name={user.user_metadata?.full_name} 
                  email={user.email} 
                  size="md" 
                />
              </button>

              <AnimatePresence>
                {showProfileDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-64 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-50 dark:border-gray-700">
                      <p className="text-sm font-black text-brand-black dark:text-white truncate">
                        {user.user_metadata?.full_name || 'Student'}
                      </p>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{user.email}</p>
                    </div>
                    <div className="p-2">
                      <Link 
                        to="/settings" 
                        onClick={() => setShowProfileDropdown(false)}
                        className="flex items-center gap-3 px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors"
                      >
                         My Account
                      </Link>
                      <button 
                        onClick={() => {
                          signOut();
                          setShowProfileDropdown(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link 
              to="/signin"
              className="group relative inline-flex items-center justify-center px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-sm font-bold text-white transition-all duration-200 bg-brand-orange dark:bg-brand-orange font-satoshi rounded-xl hover:bg-brand-blue dark:hover:bg-brand-orange/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-orange"
            >
              <span className="relative z-10">Sign In</span>
            </Link>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full order-3 sm:order-2 sm:w-64 lg:w-80 sm:mx-auto" ref={searchRef}>
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 bg-white dark:bg-gray-800 rounded-full pl-5 pr-12 text-sm text-gray-700 dark:text-gray-200 outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all border border-gray-100 dark:border-gray-700 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          />
          <button className="absolute right-1 top-1 bottom-1 w-8 bg-brand-orange text-white rounded-full flex items-center justify-center hover:bg-brand-orange/90 transition-colors">
            <Search size={14} strokeWidth={3} />
          </button>

          {/* Search Results Dropdown */}
          {showResults && searchResults.length > 0 && (
            <div className="absolute top-12 left-0 right-0 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-50 overflow-hidden">
              {searchResults.map((course) => (
                <button
                  key={course.id}
                  onClick={() => {
                    navigate(`/course/${course.id}`);
                    setShowResults(false);
                    setSearchQuery('');
                  }}
                  className="w-full p-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-lg shrink-0" style={{ backgroundColor: course.color }} />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-brand-black dark:text-white truncate">{course.title}</p>
                    <p className="text-xs text-gray-400">{course.category}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
          {showResults && searchQuery.trim().length > 0 && searchResults.length === 0 && (
            <div className="absolute top-12 left-0 right-0 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-50 p-4 text-center text-sm text-gray-400">
              No courses found for "{searchQuery}"
            </div>
          )}
        </div>

    </header>
  );
};

export default TopBar;
